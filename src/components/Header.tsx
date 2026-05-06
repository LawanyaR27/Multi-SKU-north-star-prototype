import { Search } from "lucide-react";
import { getPendingRequestsCount } from "../data/mockLicenseRequests";

export function Header() {
  const pendingRequestsCount = getPendingRequestsCount();
  return (
    <header className="bg-[color:var(--color-background)] h-[72px] left-0 right-0 flex items-center justify-between px-6 relative z-10" style={{ boxShadow: 'var(--shadow-header)' }}>
      {/* Left side - Logo */}
      <div className="flex items-center gap-6">
        <div className="bg-[color:var(--color-destructive)] text-[color:var(--color-destructive-foreground)] px-2 py-1 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]">
          test
        </div>
        <nav className="flex items-center gap-6 text-[length:var(--text-sm)]">
          <a href="#" className="text-[color:var(--color-foreground)] hover:text-[color:var(--color-foreground)] font-[family:var(--font-family-regular)]">Explore</a>
          <a href="#" className="text-[color:var(--color-foreground)] hover:text-[color:var(--color-foreground)] font-[family:var(--font-family-regular)]">Learning paths</a>
        </nav>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-lg mx-8">
        <div className="relative">
          <div className="flex items-center bg-[color:var(--color-background)] h-12 rounded-full border border-[color:var(--color-placeholder)] relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <Search className="w-5 h-5 text-[color:var(--color-foreground)] opacity-50" />
            </div>
            <input 
              placeholder="Search for anything"
              className="w-full pl-12 pr-4 bg-transparent border-0 outline-none font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Right side - User actions */}
      <div className="flex items-center gap-6 text-[length:var(--text-sm)]">
        <a href="#" className="text-[color:var(--color-foreground)] hover:text-[color:var(--color-foreground)] font-[family:var(--font-family-regular)]">Teach</a>
        <div className="relative">
          <a href="#" className="text-[color:var(--color-foreground)] hover:text-[color:var(--color-foreground)] font-[family:var(--font-family-regular)]">Manage</a>
          {pendingRequestsCount > 0 && (
            <div className="absolute -top-2 -right-2 bg-[color:var(--color-destructive)] rounded-full w-2 h-2"></div>
          )}
        </div>
        <a href="#" className="text-[color:var(--color-foreground)] hover:text-[color:var(--color-foreground)] font-[family:var(--font-family-regular)]">My learning</a>
        <div className="bg-[color:var(--color-primary)] w-8 h-8 rounded-full flex items-center justify-center">
          <span className="text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]">LR</span>
        </div>
      </div>
    </header>
  );
}