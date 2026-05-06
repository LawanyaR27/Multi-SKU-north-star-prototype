import { useState, useMemo, useEffect } from "react";
import { Search, Check, X, Filter, ChevronDown } from "lucide-react";
import { mockLicenseRequests, LicenseRequest } from "../data/mockLicenseRequests";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { UserProfileHoverCard } from "./UserProfileHoverCard";

interface LicenseRequestsPageProps {
  onUpdateRequestStatus?: (requestId: string, status: 'approved' | 'rejected') => void;
  onUserClick?: (userId: string) => void;
  onNavigateToManageLicenses: () => void;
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

export function LicenseRequestsPage({ onUpdateRequestStatus, onUserClick, onNavigateToManageLicenses }: LicenseRequestsPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [requests, setRequests] = useState<LicenseRequest[]>(mockLicenseRequests);
  const [selectedRequests, setSelectedRequests] = useState<Set<string>>(new Set());
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'auto-approved'>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'Labs' | 'Assessments' | 'Course' | 'Learning paths'>('all');
  const [showStatusFilter, setShowStatusFilter] = useState(false);
  const [showSourceFilter, setShowSourceFilter] = useState(false);
  const [rejectModal, setRejectModal] = useState<{
    isOpen: boolean;
    requestIds: string[];
    message: string;
  }>({
    isOpen: false,
    requestIds: [],
    message: ''
  });

  // Close filters when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowStatusFilter(false);
      setShowSourceFilter(false);
    };

    if (showStatusFilter || showSourceFilter) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showStatusFilter, showSourceFilter]);

  // Filter requests based on search term, status, and source
  const filteredRequests = useMemo(() => {
    return requests.filter(request => {
      const matchesSearch = request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.department?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
      const matchesSource = sourceFilter === 'all' || request.source === sourceFilter;
      
      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [requests, searchTerm, statusFilter, sourceFilter]);

  // Handle individual request approval
  const handleApproveRequest = (requestId: string) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'approved' as const } : req
    ));
    if (onUpdateRequestStatus) {
      onUpdateRequestStatus(requestId, 'approved');
    }
  };

  // Handle individual request rejection
  const handleRejectRequest = (requestId: string) => {
    setRejectModal({
      isOpen: true,
      requestIds: [requestId],
      message: ''
    });
  };

  // Handle bulk approval
  const handleBulkApprove = () => {
    const requestIds = Array.from(selectedRequests);
    setRequests(prev => prev.map(req => 
      requestIds.includes(req.id) ? { ...req, status: 'approved' as const } : req
    ));
    requestIds.forEach(id => {
      if (onUpdateRequestStatus) {
        onUpdateRequestStatus(id, 'approved');
      }
    });
    setSelectedRequests(new Set());
  };

  // Handle bulk rejection
  const handleBulkReject = () => {
    setRejectModal({
      isOpen: true,
      requestIds: Array.from(selectedRequests),
      message: ''
    });
  };

  // Handle rejection confirmation
  const handleConfirmReject = () => {
    const { requestIds } = rejectModal;
    setRequests(prev => prev.map(req => 
      requestIds.includes(req.id) ? { ...req, status: 'rejected' as const } : req
    ));
    requestIds.forEach(id => {
      if (onUpdateRequestStatus) {
        onUpdateRequestStatus(id, 'rejected');
      }
    });
    setSelectedRequests(new Set());
    setRejectModal({ isOpen: false, requestIds: [], message: '' });
  };

  // Handle select all checkbox
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const selectableIds = filteredRequests
        .filter(req => req.status === 'pending')
        .map(req => req.id);
      setSelectedRequests(new Set(selectableIds));
    } else {
      setSelectedRequests(new Set());
    }
  };

  // Handle individual row selection
  const handleSelectRequest = (requestId: string, checked: boolean) => {
    const newSelected = new Set(selectedRequests);
    if (checked) {
      newSelected.add(requestId);
    } else {
      newSelected.delete(requestId);
    }
    setSelectedRequests(newSelected);
  };

  // Check if all selectable items are selected
  const selectableRequests = filteredRequests.filter(req => req.status === 'pending');
  const isAllSelected = selectableRequests.length > 0 && 
    selectableRequests.every(req => selectedRequests.has(req.id));
  
  const isIndeterminate = selectedRequests.size > 0 && !isAllSelected;

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">License requests</h1>
        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[25.2px]">
          Review and manage license requests from learners in your organization.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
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
          
          {/* Filter Buttons */}
          <div className="flex items-center gap-2">
            {/* Status Filter */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setShowStatusFilter(!showStatusFilter)}
                className={`flex items-center gap-2 px-3 py-2 border rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] transition-colors ${
                  statusFilter !== 'all' 
                    ? 'border-[color:var(--color-brand)] bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)]' 
                    : 'border-[color:var(--color-border-strong)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)]'
                }`}
              >
                <Filter className="w-4 h-4" />
                Status
                {statusFilter !== 'all' && (
                  <span className="bg-[color:var(--color-card)] text-[color:var(--color-brand)] px-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)]">
                    {statusFilter}
                  </span>
                )}
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {showStatusFilter && (
                <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-10 min-w-[150px]">
                  {['all', 'pending', 'approved', 'rejected', 'auto-approved'].map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setStatusFilter(status as any);
                        setShowStatusFilter(false);
                      }}
                      className={`w-full text-left px-3 py-2 font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-surface)] first:rounded-t-lg last:rounded-b-lg transition-colors ${
                        statusFilter === status ? 'bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)]' : 'text-[color:var(--color-foreground)]'
                      }`}
                    >
                      {status === 'all' ? 'All statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Source Filter */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setShowSourceFilter(!showSourceFilter)}
                className={`flex items-center gap-2 px-3 py-2 border rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] transition-colors ${
                  sourceFilter !== 'all' 
                    ? 'border-[color:var(--color-brand)] bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)]' 
                    : 'border-[color:var(--color-border-strong)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)]'
                }`}
              >
                <Filter className="w-4 h-4" />
                Source
                {sourceFilter !== 'all' && (
                  <span className="bg-[color:var(--color-card)] text-[color:var(--color-brand)] px-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)]">
                    {sourceFilter}
                  </span>
                )}
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {showSourceFilter && (
                <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-10 min-w-[150px]">
                  {['all', 'Labs', 'Assessments', 'Course', 'Learning paths'].map((source) => (
                    <button
                      key={source}
                      onClick={() => {
                        setSourceFilter(source as any);
                        setShowSourceFilter(false);
                      }}
                      className={`w-full text-left px-3 py-2 font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-surface)] first:rounded-t-lg last:rounded-b-lg transition-colors ${
                        sourceFilter === source ? 'bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)]' : 'text-[color:var(--color-foreground)]'
                      }`}
                    >
                      {source === 'all' ? 'All sources' : source}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <button
            onClick={onNavigateToManageLicenses}
            className="border border-[color:var(--color-border-strong)] text-[color:var(--color-foreground)] px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-[color:var(--color-surface)] transition-colors"
          >
            Manage auto assignment
          </button>
        </div>

        {/* Bulk Actions */}
        {selectedRequests.size > 0 && (
          <div className="flex items-center gap-3 p-3 bg-[color:var(--color-brand-muted)] border border-[color:var(--color-border-strong)] rounded-lg">
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
              {selectedRequests.size} request{selectedRequests.size > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center gap-2 ml-auto">
              <button
                onClick={handleBulkApprove}
                className="flex items-center gap-1 px-3 py-1.5 bg-[color:var(--color-success-light)] text-[color:var(--color-success-dark)] rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:opacity-90 transition-colors"
              >
                <Check className="w-4 h-4" />
                Approve selected
              </button>
              <button
                onClick={handleBulkReject}
                className="flex items-center gap-1 px-3 py-1.5 bg-[color:var(--color-destructive-light)] text-[color:var(--color-destructive)] rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:opacity-90 transition-colors"
              >
                <X className="w-4 h-4" />
                Reject selected
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Requests Table */}
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)]">
              <tr>
                <th className="text-left px-6 py-4 w-12">
                  <Checkbox
                    checked={isAllSelected}
                    onCheckedChange={handleSelectAll}
                    className="data-[state=checked]:bg-[color:var(--color-brand)] data-[state=checked]:border-[color:var(--color-brand)]"
                    {...(isIndeterminate && { 'data-indeterminate': true })}
                  />
                </th>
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
                    {request.status === 'pending' ? (
                      <Checkbox
                        checked={selectedRequests.has(request.id)}
                        onCheckedChange={(checked) => handleSelectRequest(request.id, checked)}
                        className="data-[state=checked]:bg-[color:var(--color-brand)] data-[state=checked]:border-[color:var(--color-brand)]"
                      />
                    ) : (
                      <div className="w-4 h-4" />
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px]">
                        {request.avatar}
                      </div>
                      <div>
                        <UserProfileHoverCard 
                          user={{
                            id: request.id,
                            name: request.name,
                            email: request.email,
                            status: request.status === 'rejected' ? 'Inactive' : 'Active',
                            groups: request.department ? [request.department] : [],
                            licensePool: 'Default license pool',
                            licenseType: request.status === 'approved' || request.status === 'auto-approved' ? request.requestedLicenseType as 'Enterprise' | 'AI Readiness' | 'AI Growth' | null : null,
                            avatar: request.avatar
                          }}
                        >
                          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px] cursor-pointer hover:text-[color:var(--color-brand)] transition-colors">
                            {request.name}
                          </div>
                        </UserProfileHoverCard>
                        {request.department && (
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-placeholder)] leading-[16.8px] mt-1">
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

      {/* Rejection Modal */}
      <Dialog open={rejectModal.isOpen} onOpenChange={(open) => !open && setRejectModal({ isOpen: false, requestIds: [], message: '' })}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px]">
              Reject License Request{rejectModal.requestIds.length > 1 ? 's' : ''}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px]">
              Are you sure you want to reject {rejectModal.requestIds.length} license request{rejectModal.requestIds.length > 1 ? 's' : ''}?
            </p>
            
            <div className="space-y-2">
              <Label htmlFor="rejection-message" className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                Message (optional)
              </Label>
              <Textarea
                id="rejection-message"
                placeholder="Add a message explaining the reason for rejection..."
                value={rejectModal.message}
                onChange={(e) => setRejectModal(prev => ({ ...prev, message: e.target.value }))}
                className="min-h-[80px] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] resize-none focus:border-[color:var(--color-brand)] focus:ring-[color:var(--color-brand)]"
              />
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-placeholder)] leading-[16.8px]">
                This message will be sent to the requester along with the rejection notification.
              </p>
            </div>
          </div>

          <DialogFooter className="flex gap-2 justify-end">
            <Button
              variant="outline"
              onClick={() => setRejectModal({ isOpen: false, requestIds: [], message: '' })}
              className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px]"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmReject}
              className="bg-[color:var(--color-destructive)] hover:opacity-90 text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px]"
            >
              Reject Request{rejectModal.requestIds.length > 1 ? 's' : ''}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}