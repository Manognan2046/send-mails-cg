const API_URL = import.meta.env.VITE_API_URL || "";

export interface EmailData {
  email: string;
  row: number;
  payment?: string;
  phone?: string;
}

export interface GetMailsResponse {
  unsent: EmailData[];
  sent: EmailData[];
}

export interface SendMailsResponse {
  message: string;
  sent: string[];
  failed: string[];
}

export interface VerifyResponse {
  message: string;
}

export const api = {
  async getEmails(): Promise<GetMailsResponse> {
    const response = await fetch(`${API_URL}/api/getmails`);
    if (!response.ok) {
      throw new Error("Failed to fetch emails");
    }
    return response.json();
  },

  async verifyPayment(row: number): Promise<VerifyResponse> {
    const response = await fetch(`${API_URL}/api/verify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ row }),
    });
    if (!response.ok) {
      throw new Error("Failed to verify payment");
    }
    return response.json();
  },

  async sendEmails(): Promise<SendMailsResponse> {
    const response = await fetch(`${API_URL}/api/sendmails`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error("Failed to send emails");
    }
    return response.json();
  },
};
