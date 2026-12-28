import { useSyncExternalStore } from 'react';

/*
 * Loads and opens the AnyChat widget. AnyChat is a third party, so nothing is requested from it
 * until openChat() runs, and openChat() must only be called from a visitor's click.
 * The state is shared, so the round launcher and the contact page button always agree.
 */

const WIDGET_URL = 'https://api.anychat.one/widget/09917714-0c5c-3a2c-b155-87c8119591ed';
const SCRIPT_ID = 'contactus-jssdk';
const LOAD_TIMEOUT_MS = 12000;

export type ChatState = 'idle' | 'loading' | 'ready' | 'error';
type AnyChatWindow = Window & {
  anw?: { opened?: boolean; showChatPopup?: () => void };
  contactUs?: { openMenu?: () => void };
};

let state: ChatState = 'idle';
const listeners = new Set<() => void>();

function setState(next: ChatState) {
  state = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const useChatState = (): ChatState =>
  useSyncExternalStore<ChatState>(subscribe, () => state, () => 'idle');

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

/** Opens the chat, loading AnyChat first if this is the first click. */
export async function openChat(): Promise<void> {
  if (state === 'loading') return;
  if (state === 'ready') {
    await openWidget();
    return;
  }
  setState('loading');
  try {
    await loadWidget();
    await openWidget();
    setState('ready');
  } catch {
    setState('error');
  }
}
