import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";

interface User {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  groups: string[];
  licensePool: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
  profilePicture?: string;
}

interface UserProfileHoverCardProps {
  user: User;
  children: React.ReactNode;
}

export function UserProfileHoverCard({ user, children }: UserProfileHoverCardProps) {
  return (
    <HoverCard openDelay={300}>
      <HoverCardTrigger asChild>
        {children}
      </HoverCardTrigger>
      <HoverCardContent 
        className="w-[340px] p-4 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg"
        align="start"
        side="right"
        sideOffset={10}
      >
        <div className="space-y-4">
          {/* User Profile Header */}
          <div className="flex items-start gap-3">
            {user.profilePicture ? (
              <img 
                src={user.profilePicture} 
                alt={user.name}
                className="w-14 h-14 rounded-full object-cover"
              />
            ) : (
              <div className="w-14 h-14 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-lg)]">
                {user.avatar}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] truncate">
                {user.name}
              </h3>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] truncate">
                {user.email}
              </p>
            </div>
          </div>

          {/* User Details */}
          <div className="space-y-2">
            {/* License Pool */}
            <div className="flex items-start">
              <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] min-w-[120px]">
                License pool:
              </span>
              <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                {user.licensePool}
              </span>
            </div>

            {/* Group */}
            {user.groups && user.groups.length > 0 && (
              <div className="flex items-start">
                <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] min-w-[120px]">
                  Group:
                </span>
                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                  {user.groups.join(', ')}
                </span>
              </div>
            )}

            {/* Current License */}
            <div className="flex items-start">
              <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] min-w-[120px]">
                Current license:
              </span>
              <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                {user.licenseType || 'No license'}
              </span>
            </div>

            {/* Status */}
            <div className="flex items-start">
              <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] min-w-[120px]">
                Status:
              </span>
              <span 
                className={`font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] ${
                  user.status === 'Active' ? 'text-[color:var(--color-success-dark)]' : 'text-[color:var(--color-destructive)]'
                }`}
              >
                {user.status}
              </span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}