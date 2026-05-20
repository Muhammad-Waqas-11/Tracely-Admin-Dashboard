const API_BASE = import.meta.env.VITE_API_URL || 'https://api.gettracely.com';
const ADMIN_KEY = import.meta.env.VITE_ADMIN_KEY || '';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Admin-Key': ADMIN_KEY,
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }

  return res.json();
}

// ── Types ──

export interface DashboardStats {
  totalUsers: number;
  totalClients: number;
  totalWorkers: number;
  subscribedClients: number;
  trialClients: number;
  expiredClients: number;
  cancelledClients: number;
  pastDueClients: number;
  notSubscribed: number;
  monthlyRevenue: number;
  actualRevenue: number;
  signupsOverTime: { date: string; count: number }[];
}

export interface UserRecord {
  id: string;
  fullName: string;
  email: string;
  role: string;
  subscriptionStatus: string;
  seatCount: number;
  createdAt: string;
  trialExpiresAt: string | null;
  isEmailVerified: boolean;
}

export interface SupportReply {
  id: string;
  subject: string;
  body: string;
  sentAt: string;
  direction: 'Admin' | 'Customer';
}

export interface SupportRequest {
  id: string;
  fullName: string;
  email: string;
  requestType: string;
  message: string;
  createdAt: string;
  isRead: boolean;
  lastActivityAt: string;
  replies: SupportReply[];
}

// ── API calls ──

export const api = {
  getStats: () => apiFetch<DashboardStats>('/api/admin/stats'),
  getUsers: () => apiFetch<UserRecord[]>('/api/admin/users'),
  getSupportRequests: () => apiFetch<SupportRequest[]>('/api/admin/support-requests'),
  getSupportRequest: (id: string) => apiFetch<SupportRequest>(`/api/admin/support-requests/${id}`),
  sendReply: (id: string, subject: string, body: string) =>
    apiFetch<SupportReply>(`/api/admin/support-requests/${id}/reply`, {
      method: 'POST',
      body: JSON.stringify({ subject, body }),
    }),
};
