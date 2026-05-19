import { useState, useEffect } from 'react';
import { Users, UserCheck, UserX, DollarSign, TrendingUp, Clock, AlertCircle, CreditCard } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { api, DashboardStats, UserRecord } from '../lib/api';
//test
function StatCard({ label, value, sub, icon: Icon, color }: {
  label: string; value: string | number; sub?: string;
  icon: React.ElementType; color: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs uppercase tracking-[0.18em] text-text-tertiary">{label}</p>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
          <Icon size={16} />
        </div>
      </div>
      <p className="text-2xl font-semibold tracking-tight">{value}</p>
      {sub && <p className="mt-1 text-xs text-text-tertiary">{sub}</p>}
    </div>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.getStats(), api.getUsers()])
      .then(([s, u]) => { setStats(s); setUsers(u); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-full">
      <p className="text-sm text-text-tertiary">Loading stats...</p>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <AlertCircle size={32} className="mx-auto mb-3 text-danger" />
        <p className="text-sm text-danger">{error}</p>
        <p className="text-xs text-text-tertiary mt-1">Check your VITE_ADMIN_KEY and API connection.</p>
      </div>
    </div>
  );

  if (!stats) return null;

  const conversionRate = stats.totalClients > 0
    ? ((stats.subscribedClients / stats.totalClients) * 100).toFixed(1)
    : '0';

  return (
    <div className="p-8 max-w-[1200px]">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-text-secondary mt-1">Tracely platform overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total users" value={stats.totalUsers} sub={`${stats.totalClients} clients · ${stats.totalWorkers} workers`} icon={Users} color="bg-brand-subtle text-brand-fg" />
        <StatCard label="Subscribed" value={stats.subscribedClients} sub={`${conversionRate}% conversion rate`} icon={UserCheck} color="bg-success-subtle text-success" />
        <StatCard label="Not subscribed" value={stats.notSubscribed} sub={`${stats.trialClients} trial · ${stats.expiredClients} expired`} icon={UserX} color="bg-warning-subtle text-warning" />
        <StatCard label="Actual revenue" value={`$${stats.actualRevenue.toFixed(2)}`} sub={`$${stats.monthlyRevenue.toFixed(2)} gross / month`} icon={DollarSign} color="bg-success-subtle text-success" />
      </div>

      {/* Second row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Trial" value={stats.trialClients} icon={Clock} color="bg-brand-subtle text-brand-fg" />
        <StatCard label="Past due" value={stats.pastDueClients} icon={AlertCircle} color="bg-danger-subtle text-danger" />
        <StatCard label="Cancelled" value={stats.cancelledClients} icon={CreditCard} color="bg-warning-subtle text-warning" />
        <StatCard label="Expired" value={stats.expiredClients} icon={TrendingUp} color="bg-danger-subtle text-danger" />
      </div>

      {/* Signups Chart */}
      <div className="rounded-xl border border-border bg-surface p-5 mb-8">
        <h2 className="text-sm font-semibold mb-4">Signups — Last 30 days</h2>
        {stats.signupsOverTime.length === 0 ? (
          <p className="text-sm text-text-tertiary py-8 text-center">No signups in the last 30 days.</p>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={stats.signupsOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: 'rgb(var(--color-text-tertiary))' }}
                tickFormatter={(v: string) => v.slice(5)}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: 'rgb(var(--color-text-tertiary))' }}
              />
              <Tooltip
                contentStyle={{
                  background: 'rgb(var(--color-surface))',
                  border: '1px solid rgb(var(--color-border))',
                  borderRadius: '0.5rem',
                  fontSize: '0.75rem',
                }}
                labelStyle={{ color: 'rgb(var(--color-text-primary))' }}
              />
              <Bar dataKey="count" fill="rgb(var(--color-brand))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Users Table */}
      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="text-sm font-semibold">Recent users</h2>
          <p className="text-xs text-text-tertiary mt-0.5">{users.length} total</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-text-tertiary">Name</th>
                <th className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-text-tertiary">Email</th>
                <th className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-text-tertiary">Role</th>
                <th className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-text-tertiary">Status</th>
                <th className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-text-tertiary">Seats</th>
                <th className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-text-tertiary">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.slice(0, 50).map(u => (
                <tr key={u.id} className="border-b border-border/50 hover:bg-surface-hover/50 transition-colors">
                  <td className="px-5 py-3 font-medium">{u.fullName}</td>
                  <td className="px-5 py-3 text-text-secondary">{u.email}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                      u.role === 'Client' ? 'bg-brand-subtle text-brand-fg' : 'bg-surface-hover text-text-secondary'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                      u.subscriptionStatus === 'Active' ? 'bg-success-subtle text-success' :
                      u.subscriptionStatus === 'Trial' ? 'bg-warning-subtle text-warning' :
                      u.subscriptionStatus === 'Expired' ? 'bg-danger-subtle text-danger' :
                      u.subscriptionStatus === 'Cancelled' ? 'bg-danger-subtle text-danger' :
                      'bg-surface-hover text-text-tertiary'
                    }`}>
                      {u.subscriptionStatus}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-mono text-text-secondary">{u.seatCount}</td>
                  <td className="px-5 py-3 text-text-tertiary text-xs">
                    {new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
