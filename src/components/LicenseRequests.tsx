import { useState, useMemo } from "react";
import { Search, Check, X } from "lucide-react";
import { mockLicenseRequests, LicenseRequest } from "../data/mockLicenseRequests";

interface LicenseRequestsProps {
  onUpdateRequestStatus?: (requestId: string, status: 'approved' | 'rejected') => void;
  onUserClick?: (userId: string) => void;
}

// Status ribbon component
function StatusRibbon({ status }: { status: 'pending' | 'approved' | 'rejected' | 'auto-approved' }) {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          text: 'Pending',
          className: 'bg-[color:var(--color-warning-light)] text-[color:var(--color-warning-text)]'
        };
      case 'approved':
        return {
          text: 'Approved',
          className: 'bg-[color:var(--color-success-light)] text-[color:var(--color-success-dark)]'
        };
      case 'auto-approved':
        return {
          text: 'Auto-Approved',
          className: 'bg-[color:var(--color-success-light)] text-[color:var(--color-success-dark)]'
        };
      case 'rejected':
        return {
          text: 'Rejected',
          className: 'bg-[color:var(--color-destructive-light)] text-[color:var(--color-destructive)]'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="relative inline-block">
      <div className={`px-2 py-1 text-[length:var(--text-xs)] font-[family:var(--font-family-medium)] leading-[14.4px] rounded ${config.className}`}>
        {config.text}
      </div>
    </div>
  );
}

export function LicenseRequests({ onUpdateRequestStatus, onUserClick }: LicenseRequestsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [requests, setRequests] = useState<LicenseRequest[]>(mockLicenseRequests);

  // Filter requests based on search term
  const filteredRequests = useMemo(() => {
    return requests.filter(request => 
      request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.department?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [requests, searchTerm]);

  const handleApproveRequest = (requestId: string) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'approved' as const } : req
    ));
    if (onUpdateRequestStatus) {
      onUpdateRequestStatus(requestId, 'approved');
    }
  };

  const handleRejectRequest = (requestId: string) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'rejected' as const } : req
    ));
    if (onUpdateRequestStatus) {
      onUpdateRequestStatus(requestId, 'rejected');
    }
  };

  return (
    <div className="space-y-6">{/* Removed outer container padding since it's now inside the licenses view */}

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[color:var(--color-placeholder)]" />
          <input
            type="text"
            placeholder="Search requests by name, email, or department"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
          />
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)]">
              <tr>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Name
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Status
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Source
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Requested license
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Request date
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.id} className="border-b border-[color:var(--color-border-strong)] last:border-b-0 hover:bg-[color:var(--color-surface)] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px]">
                        {request.avatar}
                      </div>
                      <div>
                        <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                          {request.name}
                        </div>
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
                          {request.email}
                        </div>
                        {request.department && (
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-placeholder)] leading-[16.8px]">
                            {request.department}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusRibbon status={request.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                      {request.source}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] leading-[14.4px] inline-block">
                      {request.requestedLicenseType}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                      {request.requestDate}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {request.status === 'pending' ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleApproveRequest(request.id)}
                          className="p-2 hover:bg-[color:var(--color-success-light)] rounded-full transition-colors group"
                          title="Approve request"
                        >
                          <Check className="w-4 h-4 text-[color:var(--color-success-dark)]" />
                        </button>
                        <button
                          onClick={() => handleRejectRequest(request.id)}
                          className="p-2 hover:bg-[color:var(--color-destructive-light)] rounded-full transition-colors group"
                          title="Reject request"
                        >
                          <X className="w-4 h-4 text-[color:var(--color-destructive)]" />
                        </button>
                      </div>
                    ) : (
                      <div className="text-[color:var(--color-placeholder)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[19.6px]">
                        —
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Results count */}
      <div className="text-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[19.6px]">
        Showing {filteredRequests.length} of {requests.length} requests
      </div>
    </div>
  );
}