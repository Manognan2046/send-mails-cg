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
    <div className="bg-card border border-border rounded-xl p-6 shadow-card animate-scale-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">{icon}</div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">{title}</h2>
            <p className="text-sm text-muted-foreground">{count} emails</p>
          </div>
        </div>
        {action}
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
};
