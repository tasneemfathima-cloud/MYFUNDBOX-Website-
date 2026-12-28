import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

const WIDGET_URL = 'https://api.anychat.one/widget/09917714-0c5c-3a2c-b155-87c8119591ed';
const SCRIPT_ID = 'contactus-jssdk';
const LOAD_TIMEOUT_MS = 12000;

type ChatState = 'idle' | 'loading' | 'ready' | 'error';
type AnyChatWindow = Window & {
  anw?: { opened?: boolean; showChatPopup?: () => void };
  contactUs?: { openMenu?: () => void };
};

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/** Opens the chat window. Its iframe may still be starting, so ask a few times before falling back to the menu. */
async function openWidget() {
  const w = window as AnyChatWindow;
  for (let i = 0; i < 12; i++) {
    w.anw?.showChatPopup?.();
    await wait(400);
    if (w.anw?.opened) return;
  }
  w.contactUs?.openMenu?.();
}

/** Adds the AnyChat script and resolves once its widget can be opened. */
function loadWidget(): Promise<void> {
  return new Promise((resolve, reject) => {
    const fail = () => {
      document.getElementById(SCRIPT_ID)?.remove();
      reject(new Error('AnyChat did not load'));
    };
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `${WIDGET_URL}?r=${encodeURIComponent(window.location.href)}`;
    script.onerror = () => {
      window.clearInterval(poll);
      fail();
    };
    const started = Date.now();
    const poll = window.setInterval(() => {
      if (document.querySelector('#arcontactus .arcu-message-button')) {
        window.clearInterval(poll);
        resolve();
      } else if (Date.now() - started > LOAD_TIMEOUT_MS) {
        window.clearInterval(poll);
        fail();
      }
    }, 150);
    document.body.appendChild(script);
  });
}

/**
 * Our own chat button. AnyChat is a third party, so nothing is requested from it until the visitor
 * clicks here. Once loaded, AnyChat shows its own round button in the same corner.
 */
export function ChatLauncher() {
  const { locale } = useRouter();
  const de = locale === 'de';
  const [state, setState] = useState<ChatState>('idle');

  if (state === 'ready') return null;

  const openChat = async () => {
    if (state === 'loading') return;
    setState('loading');
    try {
      await loadWidget();
      await openWidget();
      setState('ready');
    } catch {
      setState('error');
    }
  };

  const label =
    state === 'loading' ? (de ? 'Chat wird geladen …' : 'Loading chat…') : de ? 'Chat öffnen (lädt AnyChat)' : 'Open chat (loads AnyChat)';

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2">
      {state === 'error' && (
        <p role="alert" className="max-w-[16rem] rounded-xl border border-line bg-surface p-3 text-xs text-ink shadow-lg">
          {de ? 'Der Chat konnte nicht geladen werden. Schreiben Sie an ' : 'The chat could not load. Email '}
          <a href="mailto:support@myfundbox.com" className="font-semibold text-accent underline">
            support@myfundbox.com
          </a>
        </p>
      )}
      <button
        type="button"
        onClick={openChat}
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
