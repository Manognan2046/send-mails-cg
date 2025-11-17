import { ReactNode } from "react";

interface EmailSectionProps {
  title: string;
  count: number;
  icon: ReactNode;
  children: ReactNode;
  action?: ReactNode;
}

export const EmailSection = ({
  title,
  count,
  icon,
  children,
  action,
}: EmailSectionProps) => {
  return (
    // responsive padding: tighter on small screens
    <div className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-card animate-scale-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
            {icon}
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-semibold text-foreground truncate">
              {title}
            </h2>
            <p className="text-sm text-muted-foreground">{count} emails</p>
          </div>
        </div>

        {/* Action always stays at top right */}
        {action && <div className="ml-2 flex-shrink-0">{action}</div>}
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
};
