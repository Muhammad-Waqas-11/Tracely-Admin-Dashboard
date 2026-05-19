import { useState, useEffect } from 'react';
import { Eye, Reply, X, Send, AlertCircle, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { api, SupportRequest } from '../lib/api';

function Badge({ children, variant }: { children: string; variant: 'brand' | 'success' | 'warning' | 'danger' | 'muted' }) {
  const cls = {
    brand: 'bg-brand-subtle text-brand-fg',
    success: 'bg-success-subtle text-success',
    warning: 'bg-warning-subtle text-warning',
    danger: 'bg-danger-subtle text-danger',
    muted: 'bg-surface-hover text-text-tertiary',
  }[variant];
  return <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${cls}`}>{children}</span>;
}

export default function SupportInboxPage() {
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<SupportRequest | null>(null);
  const [showReply, setShowReply] = useState(false);
  const [replySubject, setReplySubject] = useState('');
  const [replyBody, setReplyBody] = useState('');
  const [sending, setSending] = useState(false);

  const load = () => {
    setLoading(true);
    api.getSupportRequests()
      .then(setRequests)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleView = async (req: SupportRequest) => {
    try {
      const full = await api.getSupportRequest(req.id);
      setSelected(full);
      setShowReply(false);
      // Update local state to mark as read
      setRequests(prev => prev.map(r => r.id === req.id ? { ...r, isRead: true } : r));
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleReply = async () => {
    if (!selected || !replySubject.trim() || !replyBody.trim()) return;
    setSending(true);
    try {
      const reply = await api.sendReply(selected.id, replySubject.trim(), replyBody.trim());
      setSelected({ ...selected, replies: [...selected.replies, reply] });
      setReplySubject('');
      setReplyBody('');
      setShowReply(false);
    } catch (e: any) {
      alert('Failed to send reply: ' + e.message);
    } finally {
      setSending(false);
    }
  };

  const openReply = () => {
    if (!selected) return;
    setReplySubject(`Re: [${selected.requestType}] — ${selected.fullName}`);
    setReplyBody('');
    setShowReply(true);
  };

  const unreadCount = requests.filter(r => !r.isRead).length;

  if (loading) return (
    <div className="flex items-center justify-center h-full">
      <p className="text-sm text-text-tertiary">Loading support requests...</p>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <AlertCircle size={32} className="mx-auto mb-3 text-danger" />
        <p className="text-sm text-danger">{error}</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen">
      {/* Left: Request list */}
      <div className="w-[420px] shrink-0 border-r border-border flex flex-col">
        <div className="p-5 border-b border-border">
          <h1 className="text-lg font-semibold tracking-tight">Support Inbox</h1>
          <p className="text-xs text-text-tertiary mt-0.5">
            {requests.length} requests · {unreadCount} unread
          </p>
        </div>

        <div className="flex-1 overflow-y-auto">
          {requests.length === 0 ? (
            <div className="p-8 text-center">
              <Mail size={32} className="mx-auto mb-3 text-text-tertiary" />
              <p className="text-sm text-text-tertiary">No support requests yet.</p>
            </div>
          ) : (
            requests.map(req => (
              <div
                key={req.id}
                onClick={() => handleView(req)}
                className={`px-5 py-4 border-b border-border/50 cursor-pointer transition-colors hover:bg-surface-hover/50 ${
                  selected?.id === req.id ? 'bg-brand-subtle/30' : ''
                } ${!req.isRead ? 'border-l-2 border-l-brand' : ''}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className={`text-sm ${!req.isRead ? 'font-semibold' : 'font-medium'}`}>{req.fullName}</p>
                  <span className="text-[0.6875rem] text-text-tertiary">
                    {new Date(req.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <p className="text-xs text-text-secondary truncate">{req.email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant={
                    req.requestType.includes('Delete') ? 'danger' :
                    req.requestType.includes('Privacy') ? 'warning' :
                    req.requestType.includes('Billing') ? 'brand' : 'muted'
                  }>
                    {req.requestType}
                  </Badge>
                  {req.replies.length > 0 && (
                    <span className="text-[0.625rem] text-success flex items-center gap-1">
                      <CheckCircle2 size={10} /> replied
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right: Detail view */}
      <div className="flex-1 flex flex-col">
        {!selected ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Mail size={40} className="mx-auto mb-3 text-text-tertiary/50" />
              <p className="text-sm text-text-tertiary">Select a request to view details</p>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold">{selected.fullName}</h2>
                <p className="text-xs text-text-secondary">{selected.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={openReply}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-brand text-white hover:bg-brand-hover transition-colors"
                >
                  <Reply size={14} /> Reply
                </button>
                <button
                  onClick={() => { setSelected(null); setShowReply(false); }}
                  className="p-1.5 rounded-lg text-text-tertiary hover:bg-surface-hover transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Request details */}
              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant={
                    selected.requestType.includes('Delete') ? 'danger' :
                    selected.requestType.includes('Privacy') ? 'warning' :
                    selected.requestType.includes('Billing') ? 'brand' : 'muted'
                  }>
                    {selected.requestType}
                  </Badge>
                  <span className="text-xs text-text-tertiary flex items-center gap-1">
                    <Clock size={12} />
                    {new Date(selected.createdAt).toLocaleString('en-US', {
                      month: 'short', day: 'numeric', year: 'numeric',
                      hour: 'numeric', minute: '2-digit'
                    })}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-text-secondary whitespace-pre-wrap">{selected.message}</p>
              </div>

              {/* Replies */}
              {selected.replies.length > 0 && (
                <div className="space-y-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-text-tertiary">Replies</p>
                  {selected.replies.map(reply => (
                    <div key={reply.id} className="rounded-xl border border-success/20 bg-success-subtle/30 p-5">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium">{reply.subject}</p>
                        <span className="text-[0.6875rem] text-text-tertiary">
                          {new Date(reply.sentAt).toLocaleString('en-US', {
                            month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
                          })}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-text-secondary whitespace-pre-wrap">{reply.body}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply form */}
              {showReply && (
                <div className="rounded-xl border border-brand/30 bg-surface p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-text-tertiary mb-3">Reply to {selected.fullName}</p>
                  <input
                    type="text"
                    value={replySubject}
                    onChange={e => setReplySubject(e.target.value)}
                    placeholder="Subject"
                    className="w-full bg-canvas border border-border rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:border-brand"
                  />
                  <textarea
                    value={replyBody}
                    onChange={e => setReplyBody(e.target.value)}
                    placeholder="Write your reply..."
                    rows={6}
                    className="w-full bg-canvas border border-border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-brand"
                  />
                  <div className="flex items-center justify-end gap-2 mt-3">
                    <button
                      onClick={() => setShowReply(false)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-text-secondary border border-border hover:bg-surface-hover transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleReply}
                      disabled={sending || !replySubject.trim() || !replyBody.trim()}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-brand text-white hover:bg-brand-hover transition-colors disabled:opacity-50"
                    >
                      <Send size={14} /> {sending ? 'Sending...' : 'Send reply'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
