import { useState } from "react";
import { 
  Calendar, 
  Download, 
  FileText, 
  X,
  Clock,
  CheckCircle2,
  Info
} from "lucide-react";
import { 
  AddOnInventory, 
  getOverages, 
  calculateOverageCharges, 
  OverageItem 
} from "../data/licenseAddOnsConfig";

interface BillingPageProps {
  addOnInventory: AddOnInventory[];
  licenseStats: {
    stats: {
      [key: string]: {
        assigned: number;
        total: number;
        available: number;
      };
    };
    totalAssigned: number;
    totalLicenses: number;
  };
}

// Invoice detail modal
function InvoiceDetailModal({ 
  isOpen, 
  onClose, 
  invoice 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  invoice: Invoice | null;
}) {
  if (!isOpen || !invoice) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-[color:var(--color-foreground)]/75" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl w-full max-w-2xl relative max-h-[90vh] flex flex-col">
          
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-[color:var(--color-border)]">
            <div>
              <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)]">
                Invoice #{invoice.id}
              </h2>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mt-1">
                {invoice.date} &middot; {invoice.status === 'paid' ? 'Paid' : invoice.status === 'upcoming' ? 'Upcoming' : 'Pending'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[color:var(--color-accent)] rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
            </button>
          </div>

          {/* Content */}
          <div className="px-8 py-6 overflow-y-auto flex-1">
            {/* Bill To */}
            <div className="mb-6 pb-6 border-b border-[color:var(--color-border)]">
              <p className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mb-1">Bill to</p>
              <p className="font-[family:var(--font-family-medium)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">Acme Corporation</p>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">billing@acmecorp.com</p>
            </div>

            {/* Line Items */}
            <div className="mb-6">
              <h3 className="font-[family:var(--font-family-medium)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-4">
                Line items
              </h3>
              <div className="border border-[color:var(--color-border)] rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[color:var(--color-secondary)]">
                      <th className="text-left px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Description</th>
                      <th className="text-right px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Qty</th>
                      <th className="text-right px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Unit Price</th>
                      <th className="text-right px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.lineItems.map((item, idx) => (
                      <tr key={idx} className="border-t border-[color:var(--color-border)]">
                        <td className="px-4 py-3">
                          <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">{item.description}</span>
                          {item.isOverage && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full bg-[color:var(--color-secondary)] text-[color:var(--color-muted-foreground)] text-[length:var(--text-2xs)] font-[family:var(--font-family-medium)]">
                              Overage
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">{item.qty}</td>
                        <td className="px-4 py-3 text-right font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">${item.unitPrice.toLocaleString()}</td>
                        <td className="px-4 py-3 text-right font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">${item.amount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between py-2">
                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">Subtotal</span>
                  <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">${invoice.subtotal.toLocaleString()}</span>
                </div>
                {invoice.overageTotal > 0 && (
                  <div className="flex justify-between py-2">
                    <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">Overage charges</span>
                    <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">${invoice.overageTotal.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between py-3 border-t border-[color:var(--color-border)]">
                  <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">Total</span>
                  <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">${invoice.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-[color:var(--color-border)] px-8 py-5 bg-[color:var(--color-surface)] flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-5 py-2.5 border border-[color:var(--color-border)] text-[color:var(--color-foreground)] rounded-lg font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-card)] transition-colors"
            >
              Close
            </button>
            <button
              className="px-5 py-2.5 bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] rounded-lg font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LineItem {
  description: string;
  qty: number;
  unitPrice: number;
  amount: number;
  isOverage?: boolean;
}

interface Invoice {
  id: string;
  date: string;
  dueDate: string;
  status: 'paid' | 'upcoming' | 'pending';
  total: number;
  subtotal: number;
  overageTotal: number;
  lineItems: LineItem[];
}

export function BillingPage({ addOnInventory, licenseStats }: BillingPageProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'invoices'>('overview');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isInvoiceDetailOpen, setIsInvoiceDetailOpen] = useState(false);
  const [hoveredOverage, setHoveredOverage] = useState<number | null>(null);
  const [hoveredSeat, setHoveredSeat] = useState<string | null>(null);

  const overages = getOverages(addOnInventory);
  const totalMonthlyOverage = calculateOverageCharges(addOnInventory);
  const totalAnnualOverage = totalMonthlyOverage * 12;

  // Mock plan data
  const planInfo = {
    name: 'Udemy Business Enterprise',
    renewalDate: 'March 15, 2027',
    billingCycle: 'Annual',
    startDate: 'March 15, 2026',
    endDate: 'March 15, 2027',
    contractOwner: 'Lawanya Raghavan',
    email: 'lawanya@acmecorp.com'
  };

  // Seat usage summary
  const seatUsage = [
    { type: 'Enterprise', ...licenseStats.stats['Enterprise'] },
    { type: 'AI Readiness', ...licenseStats.stats['AI Readiness'] },
    { type: 'AI Growth', ...licenseStats.stats['AI Growth'] }
  ];

  // Mock invoices
  const invoices: Invoice[] = [
    {
      id: 'INV-2026-003',
      date: 'Mar 15, 2027',
      dueDate: 'Mar 15, 2027',
      status: 'upcoming',
      subtotal: 2856000,
      overageTotal: totalAnnualOverage,
      total: 2856000 + totalAnnualOverage,
      lineItems: [
        { description: 'Enterprise License (1,000 seats \u00d7 $948/yr)', qty: 1000, unitPrice: 948, amount: 948000 },
        { description: 'AI Readiness License (1,000 seats \u00d7 $708/yr)', qty: 1000, unitPrice: 708, amount: 708000 },
        { description: 'AI Growth License (1,000 seats \u00d7 $600/yr)', qty: 1000, unitPrice: 600, amount: 600000 },
        { description: 'Enterprise Add-ons Bundle (100 ea. \u00d7 $5,000/yr)', qty: 500, unitPrice: 1000, amount: 500000 },
        { description: 'AI Growth Add-ons Bundle (100 ea. \u00d7 $1,000/yr)', qty: 200, unitPrice: 500, amount: 100000 },
        ...overages.map(o => ({
          description: `${o.addOnType} overage \u2014 ${o.forLicense} (${o.overage} seats \u00d7 $60/yr pro-rated)`,
          qty: o.overage,
          unitPrice: 60,
          amount: o.overage * 60,
          isOverage: true
        }))
      ]
    },
    {
      id: 'INV-2026-002',
      date: 'Mar 15, 2026',
      dueDate: 'Mar 15, 2026',
      status: 'paid',
      subtotal: 2756000,
      overageTotal: 0,
      total: 2756000,
      lineItems: [
        { description: 'Enterprise License (1,000 seats \u00d7 $948/yr)', qty: 1000, unitPrice: 948, amount: 948000 },
        { description: 'AI Readiness License (1,000 seats \u00d7 $708/yr)', qty: 1000, unitPrice: 708, amount: 708000 },
        { description: 'AI Growth License (1,000 seats \u00d7 $600/yr)', qty: 1000, unitPrice: 600, amount: 600000 },
        { description: 'Enterprise Add-ons Bundle (100 ea. \u00d7 $5,000/yr)', qty: 500, unitPrice: 1000, amount: 500000 },
      ]
    },
    {
      id: 'INV-2025-001',
      date: 'Mar 15, 2025',
      dueDate: 'Mar 15, 2025',
      status: 'paid',
      subtotal: 1896000,
      overageTotal: 0,
      total: 1896000,
      lineItems: [
        { description: 'Enterprise License (1,000 seats \u00d7 $948/yr)', qty: 1000, unitPrice: 948, amount: 948000 },
        { description: 'AI Readiness License (1,000 seats \u00d7 $708/yr)', qty: 1000, unitPrice: 708, amount: 708000 },
        { description: 'AI Growth License (400 seats \u00d7 $600/yr)', qty: 400, unitPrice: 600, amount: 240000 },
      ]
    }
  ];

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsInvoiceDetailOpen(true);
  };

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">Billing</h1>
        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
          Subscription details, seat usage, and invoice history.
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-[color:var(--color-border-strong)]">
        <nav className="flex gap-4">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
              activeTab === 'overview' 
                ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('invoices')}
            className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
              activeTab === 'invoices' 
                ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
            }`}
          >
            Invoices
          </button>
        </nav>
      </div>

      {activeTab === 'overview' ? (
        <div className="space-y-6">
          {/* Plan Details Card - full width */}
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-6 space-y-4">
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
              Subscription
            </h3>
            
            <div className="grid grid-cols-2 gap-x-12 gap-y-3">
              <div className="flex justify-between">
                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">Billing cycle</span>
                <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">{planInfo.billingCycle}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">Current period</span>
                <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">{planInfo.startDate} – {planInfo.endDate}</span>
              </div>
            </div>
          </div>

          {/* Seat Usage Summary */}
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-6 space-y-4">
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
              Seat usage
            </h3>
            <div className="grid grid-cols-3 gap-6">
              {seatUsage.map((seat) => {
                const utilization = Math.round((seat.assigned / seat.total) * 100);
                const isOver = seat.assigned > seat.total;
                const barWidth = isOver ? 100 : utilization;
                
                return (
                  <div key={seat.type} className="space-y-3 p-4 bg-[color:var(--color-secondary)] rounded-lg border border-[color:var(--color-border)]">
                    <div className="flex items-center justify-between">
                      <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                        {seat.type}
                      </span>
                      {isOver && (
                        <div className="relative">
                          <button
                            onMouseEnter={() => setHoveredSeat(seat.type)}
                            onMouseLeave={() => setHoveredSeat(null)}
                            className="p-0.5 rounded-full hover:bg-[color:var(--color-accent)] transition-colors"
                          >
                            <Info className="w-3.5 h-3.5 text-[color:var(--color-muted-foreground)]" />
                          </button>
                          {hoveredSeat === seat.type && (
                            <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-[color:var(--color-foreground)] text-[color:var(--color-background)] rounded-lg shadow-lg z-30 whitespace-nowrap">
                              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)]">
                                {seat.assigned - seat.total} seats over the purchased limit
                              </p>
                              <div className="absolute top-full right-4 w-2 h-2 bg-[color:var(--color-foreground)] rotate-45 -mt-1"></div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="w-full bg-[color:var(--color-muted)] rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-300 bg-[color:var(--color-brand)]"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <div className="flex justify-between">
                      <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                        {seat.assigned.toLocaleString()} assigned
                      </span>
                      <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                        {seat.total.toLocaleString()} purchased
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add-on Usage Summary — clean neutral table */}
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-6 space-y-4">
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
              Add-on usage
            </h3>

            <div className="border border-[color:var(--color-border)] rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-[color:var(--color-secondary)]">
                    <th className="text-left px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Add-on</th>
                    <th className="text-left px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">License</th>
                    <th className="text-right px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Purchased</th>
                    <th className="text-right px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Assigned</th>
                    <th className="text-right px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Status</th>
                    <th className="text-right px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Pending charge</th>
                  </tr>
                </thead>
                <tbody>
                  {addOnInventory.map((addon, idx) => {
                    const isOverage = addon.activated > addon.purchased;
                    const overage = isOverage ? addon.activated - addon.purchased : 0;
                    const monthlyCharge = overage * 5;
                    
                    return (
                      <tr key={idx} className="border-t border-[color:var(--color-border)]">
                        <td className="px-4 py-3 font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                          {addon.type}
                        </td>
                        <td className="px-4 py-3 font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                          {addon.forLicense}
                        </td>
                        <td className="px-4 py-3 text-right font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                          {addon.purchased}
                        </td>
                        <td className="px-4 py-3 text-right font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                          {addon.activated}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {isOverage ? (
                            <div className="inline-flex items-center gap-1">
                              <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                                +{overage} over
                              </span>
                              <div className="relative">
                                <button
                                  onMouseEnter={() => setHoveredOverage(idx)}
                                  onMouseLeave={() => setHoveredOverage(null)}
                                  className="p-0.5 rounded-full hover:bg-[color:var(--color-accent)] transition-colors"
                                >
                                  <Info className="w-3 h-3 text-[color:var(--color-muted-foreground)]" />
                                </button>
                                {hoveredOverage === idx && (
                                  <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-[color:var(--color-foreground)] text-[color:var(--color-background)] rounded-lg shadow-lg z-30 whitespace-nowrap">
                                    <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)]">
                                      {overage} additional seats assigned beyond purchased limit. Pro-rated overage charges apply.
                                    </p>
                                    <div className="absolute top-full right-4 w-2 h-2 bg-[color:var(--color-foreground)] rotate-45 -mt-1"></div>
                                  </div>
                                )}
                              </div>
                            </div>
                          ) : (
                            <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                              Within limit
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right font-[family:var(--font-family-medium)] text-[length:var(--text-sm)]">
                          {isOverage ? (
                            <span className="text-[color:var(--color-foreground)]">${monthlyCharge}/mo</span>
                          ) : (
                            <span className="text-[color:var(--color-muted-foreground)]">&mdash;</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pending overage total — neutral, inline */}
            {overages.length > 0 && (
              <div className="flex items-center justify-between pt-2 px-1">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                    Estimated monthly overage
                  </span>
                </div>
                <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  ${totalMonthlyOverage.toLocaleString()}/mo
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Invoices Tab */
        <div className="space-y-6">
          {/* Invoices Table */}
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-[color:var(--color-secondary)]">
                  <th className="text-left px-6 py-4 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Invoice</th>
                  <th className="text-left px-6 py-4 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Date</th>
                  <th className="text-left px-6 py-4 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Status</th>
                  <th className="text-right px-6 py-4 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Amount</th>
                  <th className="text-right px-6 py-4 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Overages</th>
                  <th className="text-right px-6 py-4 font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-t border-[color:var(--color-border)] hover:bg-[color:var(--color-secondary)]/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
                        <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                          {invoice.id}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                      {invoice.date}
                    </td>
                    <td className="px-6 py-4">
                      {invoice.status === 'paid' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[color:var(--color-success-light)] text-[color:var(--color-success)] text-[length:var(--text-xs)] font-[family:var(--font-family-medium)]">
                          <CheckCircle2 className="w-3 h-3" />
                          Paid
                        </span>
                      ) : invoice.status === 'upcoming' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[color:var(--color-secondary)] text-[color:var(--color-muted-foreground)] text-[length:var(--text-xs)] font-[family:var(--font-family-medium)]">
                          <Clock className="w-3 h-3" />
                          Upcoming
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[color:var(--color-secondary)] text-[color:var(--color-muted-foreground)] text-[length:var(--text-xs)] font-[family:var(--font-family-medium)]">
                          <Info className="w-3 h-3" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                      ${invoice.total.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {invoice.overageTotal > 0 ? (
                        <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                          +${invoice.overageTotal.toLocaleString()}
                        </span>
                      ) : (
                        <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">&mdash;</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewInvoice(invoice)}
                          className="px-3 py-1.5 border border-[color:var(--color-border)] text-[color:var(--color-foreground)] rounded font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] hover:bg-[color:var(--color-accent)] transition-colors"
                        >
                          View
                        </button>
                        <button
                          className="p-1.5 border border-[color:var(--color-border)] text-[color:var(--color-muted-foreground)] rounded hover:bg-[color:var(--color-accent)] transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Invoice Notes */}
          <div className="flex items-start gap-3 bg-[color:var(--color-secondary)] border border-[color:var(--color-border)] rounded-lg p-4">
            <Info className="w-4 h-4 text-[color:var(--color-muted-foreground)] flex-shrink-0 mt-0.5" />
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
              Invoices are generated at the end of each billing cycle. For questions about billing, contact your account manager.
            </p>
          </div>
        </div>
      )}

      {/* Invoice Detail Modal */}
      <InvoiceDetailModal
        isOpen={isInvoiceDetailOpen}
        onClose={() => {
          setIsInvoiceDetailOpen(false);
          setSelectedInvoice(null);
        }}
        invoice={selectedInvoice}
      />
    </div>
  );
}