'use client';

import { useState } from 'react';

type FriendsInvitePanelProps = {
  locale: string;
  title: string;
  subtitle: string;
  inviteButton: string;
  whatsappButton: string;
  copyButton: string;
  inviteHint: string;
  inviteMessage: string;
  roomLabel: string;
  copiedLabel: string;
};

export function FriendsInvitePanel({
  locale,
  title,
  subtitle,
  inviteButton,
  whatsappButton,
  copyButton,
  inviteHint,
  inviteMessage,
  roomLabel,
  copiedLabel
}: FriendsInvitePanelProps) {
  const [roomId, setRoomId] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const inviteLink = roomId && typeof window !== 'undefined' ? `${window.location.origin}/${locale}/join/${roomId}` : '';

  function createInviteRoom() {
    setCopied(false);
    setRoomId(`room-${Math.random().toString(36).slice(2, 8)}`);
  }

  async function copyInviteLink() {
    if (!inviteLink) return;
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function shareWhatsApp() {
    if (!inviteLink) return;
    const text = encodeURIComponent(`${inviteMessage} ${inviteLink}`);
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <section className="rounded-xl2 border border-white/10 bg-card p-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-textMuted">{subtitle}</p>
      <div className="mt-3 grid grid-cols-1 gap-2">
        <button onClick={createInviteRoom} className="rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-background">
          {inviteButton}
        </button>
        <button
          onClick={shareWhatsApp}
          disabled={!roomId}
          className="rounded-xl bg-accentSecondary px-4 py-3 text-sm font-semibold text-background disabled:opacity-50"
        >
          {whatsappButton}
        </button>
        <button
          onClick={copyInviteLink}
          disabled={!roomId}
          className="rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-textPrimary disabled:opacity-50"
        >
          {copyButton}
        </button>
      </div>
      <div className="mt-3 rounded-xl bg-background/70 p-3 text-xs text-textMuted">
        <p>{inviteHint}</p>
        <p className="mt-1 break-all">
          {roomLabel}: {inviteLink || '-'}
        </p>
        {copied ? <p className="mt-1 text-accent">{copiedLabel}</p> : null}
      </div>
    </section>
  );
}
