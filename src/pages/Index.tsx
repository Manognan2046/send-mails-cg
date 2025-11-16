import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { EmailCard } from "@/components/EmailCard";
import { EmailSection } from "@/components/EmailSection";
import { useToast } from "@/hooks/use-toast";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Mail,
  Send,
  Loader2,
} from "lucide-react";

interface EmailData {
  email: string;
  row: number;
  payment: string;
}

const Index = () => {
  const [verifiedEmails, setVerifiedEmails] = useState<EmailData[]>([]);
  const [pendingEmails, setPendingEmails] = useState<EmailData[]>([]);
  const [invalidEmails, setInvalidEmails] = useState<EmailData[]>([]);
  const [sentEmails, setSentEmails] = useState<EmailData[]>([]);
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();

  // Mock data for demonstration
  useEffect(() => {
    loadEmails();
  }, []);

  const loadEmails = () => {
    // Simulated data - replace with actual API call
    const mockData = {
      unsent: [
        { email: "john@example.com", row: 1, payment: "verified" },
        { email: "jane@example.com", row: 2, payment: "verified" },
        { email: "bob@example.com", row: 3, payment: "pending" },
        { email: "alice@example.com", row: 4, payment: "pending" },
        { email: "invalid-email", row: 5, payment: "pending" },
        { email: "wrong@", row: 6, payment: "pending" },
      ],
      sent: [
        { email: "previous@example.com", row: 10, payment: "verified" },
      ],
    };

    const verified: EmailData[] = [];
    const pending: EmailData[] = [];
    const invalid: EmailData[] = [];

    mockData.unsent.forEach((item) => {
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
    setSentEmails(mockData.sent);
  };

  const handleSendVerificationEmails = async () => {
    setIsSending(true);
    
    // Simulate sending emails
    setTimeout(() => {
      setSentEmails([...sentEmails, ...verifiedEmails]);
      setVerifiedEmails([]);
      setIsSending(false);
      
      toast({
        title: "Emails sent successfully!",
        description: `${verifiedEmails.length} verification emails have been sent.`,
      });
    }, 2000);
  };

  const handleVerifyPayment = (row: number) => {
    const email = pendingEmails.find((e) => e.row === row);
    if (email) {
      setPendingEmails(pendingEmails.filter((e) => e.row !== row));
      setVerifiedEmails([...verifiedEmails, { ...email, payment: "verified" }]);
      
      toast({
        title: "Payment verified",
        description: `Payment for ${email.email} has been verified.`,
      });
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
                <h1 className="text-2xl font-bold text-foreground">
                  Email Campaign Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Manage and send verification emails
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6">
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
                  status="verified"
                />
              ))
            )}
          </EmailSection>

          {/* Pending Payment Section */}
          <EmailSection
            title="Pending Payment"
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
