import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, CheckCircle2, Clock, AlertCircle, Phone } from "lucide-react";

interface EmailCardProps {
  email: string;
  row: number;
  status: "verified" | "pending" | "invalid" | "sent";
  phone?: string;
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

export const EmailCard = ({
  email,
  row,
  status,
  phone,
  onVerify,
}: EmailCardProps) => {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="group bg-card border border-border rounded-lg p-3 sm:p-4 transition-all hover:shadow-md hover:border-primary/30 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Icon className={`h-4 w-4 ${config.color} flex-shrink-0`} />
            <span className="text-sm font-medium text-foreground truncate">
              {email}
            </span>
          </div>
          {phone && (
            <div className="flex items-center gap-2 mb-1">
              <Phone className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
              <span className="text-xs text-muted-foreground">{phone}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Row {row}</span>
            <Badge variant={config.variant} className="text-xs">
              {config.badge}
            </Badge>
          </div>
        </div>

        {status === "pending" && onVerify && (
          <div className="w-full sm:w-auto mt-3 sm:mt-0">
            <Button
              size="sm"
              variant="outline"
              onClick={onVerify}
              className="w-full sm:w-auto flex-shrink-0 hover:bg-success hover:text-success-foreground hover:border-success transition-colors"
            >
              Verify
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
