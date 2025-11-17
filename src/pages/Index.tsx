import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { EmailCard } from "@/components/EmailCard";
import { EmailSection } from "@/components/EmailSection";
import { useToast } from "@/hooks/use-toast";
import { api, EmailData } from "@/lib/api";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Mail,
  Send,
  Loader2,
  RefreshCw,
} from "lucide-react";

const Index = () => {
  const [verifiedEmails, setVerifiedEmails] = useState<EmailData[]>([]);
  const [pendingEmails, setPendingEmails] = useState<EmailData[]>([]);
  const [invalidEmails, setInvalidEmails] = useState<EmailData[]>([]);
  const [sentEmails, setSentEmails] = useState<EmailData[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadEmails();
  }, []);

  const loadEmails = async () => {
    setIsLoading(true);
    try {
      const data = await api.getEmails();

      const verified: EmailData[] = [];
      const pending: EmailData[] = [];
      const invalid: EmailData[] = [];

      data.unsent.forEach((item) => {
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.email);

        if (!isValid) {
          invalid.push(item);
        } else if (item.payment === "verified") {
          verified.push(item);
        } else {
          pending.push(item);
        }
      });

      setVerifiedEmails(verified);
      setPendingEmails(pending);
      setInvalidEmails(invalid);
      setSentEmails(data.sent);
    } catch (error) {
      toast({
        title: "Error loading emails",
        description: "Failed to fetch emails from the server.",
        variant: "destructive",
      });
      console.error("Error loading emails:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendVerificationEmails = async () => {
    setIsSending(true);
    try {
      const result = await api.sendEmails();

      toast({
        title: "Emails sent!",
        description: `Successfully sent ${result.sent.length} emails. ${
          result.failed.length > 0 ? `Failed: ${result.failed.length}` : ""
        }`,
      });

      // Reload emails to get updated status
      await loadEmails();
    } catch (error) {
      toast({
        title: "Error sending emails",
        description: "Failed to send emails. Please try again.",
        variant: "destructive",
      });
      console.error("Error sending emails:", error);
    } finally {
      setIsSending(false);
    }
  };

  const handleVerifyPayment = async (row: number) => {
    try {
      await api.verifyPayment(row);

      const email = pendingEmails.find((e) => e.row === row);
      if (email) {
        setPendingEmails(pendingEmails.filter((e) => e.row !== row));
        setVerifiedEmails([
          ...verifiedEmails,
          { ...email, payment: "verified" },
        ]);

        toast({
          title: "Payment verified",
          description: `Payment for ${email.email} has been verified.`,
        });
      }
    } catch (error) {
      toast({
        title: "Error verifying payment",
        description: "Failed to verify payment. Please try again.",
        variant: "destructive",
      });
      console.error("Error verifying payment:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Mail className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                  <span className="hidden sm:inline">
                    Email Campaign Dashboard
                  </span>
                  <span className="sm:hidden">Email Campaign</span>
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">
                  Manage and send verification emails
                </p>
              </div>
            </div>
            <Button
              onClick={loadEmails}
              disabled={isLoading}
              variant="outline"
              size="sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  <span className="hidden sm:inline">Loading...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">Refresh</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-3">
          {/* Verified Emails Section */}
          <EmailSection
            title="Ready to Send"
            count={verifiedEmails.length}
            icon={<CheckCircle2 className="h-5 w-5 text-success" />}
            action={
              <Button
                onClick={handleSendVerificationEmails}
                disabled={verifiedEmails.length === 0 || isSending}
                className="bg-gradient-primary hover:opacity-90 transition-opacity"
              >
                {isSending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send All
                  </>
                )}
              </Button>
            }
          >
            {verifiedEmails.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No verified emails ready to send
              </p>
            ) : (
              verifiedEmails.map((email) => (
                <EmailCard
                  key={email.row}
                  email={email.email}
                  row={email.row}
                  phone={email.phone}
                  status="verified"
                />
              ))
            )}
          </EmailSection>

          {/* Pending Payment Section */}
          <EmailSection
            title="Pending Payment Check"
            count={pendingEmails.length}
            icon={<Clock className="h-5 w-5 text-warning" />}
          >
            {pendingEmails.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No pending payments
              </p>
            ) : (
              pendingEmails.map((email) => (
                <EmailCard
                  key={email.row}
                  email={email.email}
                  row={email.row}
                  phone={email.phone}
                  status="pending"
                  onVerify={() => handleVerifyPayment(email.row)}
                />
              ))
            )}
          </EmailSection>

          {/* Invalid Emails Section */}
          <EmailSection
            title="Invalid Emails"
            count={invalidEmails.length}
            icon={<AlertCircle className="h-5 w-5 text-destructive" />}
          >
            {invalidEmails.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No invalid emails
              </p>
            ) : (
              invalidEmails.map((email) => (
                <EmailCard
                  key={email.row}
                  email={email.email}
                  row={email.row}
                  phone={email.phone}
                  status="invalid"
                />
              ))
            )}
          </EmailSection>

          {/* Sent Emails Section */}
          <EmailSection
            title="Sent Emails"
            count={sentEmails.length}
            icon={<Mail className="h-5 w-5 text-muted-foreground" />}
          >
            {sentEmails.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No emails sent yet
              </p>
            ) : (
              sentEmails.map((email) => (
                <EmailCard
                  key={email.row}
                  email={email.email}
                  row={email.row}
                  phone={email.phone}
                  status="sent"
                />
              ))
            )}
          </EmailSection>
        </div>
      </main>
    </div>
  );
};

export default Index;
