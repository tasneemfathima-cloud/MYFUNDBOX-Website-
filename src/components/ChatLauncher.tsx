import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { openChat, useChatState } from '../utils/chat';

/**
 * Our own chat button. AnyChat is a third party, so nothing is requested from it until the visitor
 * clicks here or on the contact page (see utils/chat.ts). Once loaded, AnyChat shows its own round
 * button in the same corner.
 */
export function ChatLauncher() {
  const { locale } = useRouter();
  const de = locale === 'de';
  const state = useChatState();

  if (state === 'ready') return null;

  const label =
    state === 'loading' ? (de ? 'Chat wird geladen …' : 'Loading chat…') : de ? 'Chat öffnen (lädt AnyChat)' : 'Open chat (loads AnyChat)';

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2">
      {state === 'error' && (
        <p role="alert" className="max-w-[16rem] rounded-xl border border-line bg-surface p-3 text-xs text-ink shadow-lg">
          {de ? 'Der Chat konnte nicht geladen werden. Schreiben Sie an ' : 'The chat could not load. Email '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-semibold text-accent underline">
            {SITE_CONFIG.contactEmail}
          </a>
        </p>
      )}
      <button
        type="button"
        onClick={() => void openChat()}
        aria-label={label}
        aria-busy={state === 'loading'}
        title={label}
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#14110f] text-white shadow-lg transition-colors hover:bg-[#3a322c]"
        style={{ borderRadius: '9999px' }}
      >
        <MessageCircle className={`h-6 w-6 ${state === 'loading' ? 'animate-pulse' : ''}`} aria-hidden="true" />
      </button>
    </div>
  );
}
