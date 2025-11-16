import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, CheckCircle2, Clock, AlertCircle } from "lucide-react";

interface EmailCardProps {
  email: string;
  row: number;
  status: "verified" | "pending" | "invalid" | "sent";
  onVerify?: () => void;
}

const statusConfig = {
  verified: {
    badge: "Ready",
    variant: "default" as const,
    icon: CheckCircle2,
    color: "text-success",
  },
  pending: {
    badge: "Pending",
    variant: "secondary" as const,
    icon: Clock,
    color: "text-warning",
  },
  invalid: {
    badge: "Invalid",
    variant: "destructive" as const,
    icon: AlertCircle,
    color: "text-destructive",
  },
  sent: {
    badge: "Sent",
    variant: "outline" as const,
    icon: Mail,
    color: "text-muted-foreground",
  },
};

export const EmailCard = ({ email, row, status, onVerify }: EmailCardProps) => {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="group bg-card border border-border rounded-lg p-4 transition-all hover:shadow-md hover:border-primary/30 animate-fade-in">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Icon className={`h-4 w-4 ${config.color} flex-shrink-0`} />
            <span className="text-sm font-medium text-foreground truncate">
              {email}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Row {row}</span>
            <Badge variant={config.variant} className="text-xs">
              {config.badge}
            </Badge>
          </div>
        </div>
        {status === "pending" && onVerify && (
          <Button
            size="sm"
            variant="outline"
            onClick={onVerify}
            className="flex-shrink-0 hover:bg-success hover:text-success-foreground hover:border-success transition-colors"
          >
            Verify
          </Button>
        )}
      </div>
    </div>
  );
};
