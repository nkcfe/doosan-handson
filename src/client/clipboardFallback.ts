declare global {
  interface Window {
    __portfolioClipboardFallbackInstalled?: boolean;
  }
}

function copyWithTextArea(text: string): boolean {
  const textarea = document.createElement('textarea');

  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';

  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

function defineClipboardWriteText(
  clipboard: Clipboard,
  writeText: Clipboard['writeText'],
) {
  try {
    Object.defineProperty(clipboard, 'writeText', {
      configurable: true,
      value: writeText,
    });
  } catch {
    clipboard.writeText = writeText;
  }
}

function ensureClipboardObject(): Clipboard | undefined {
  if (navigator.clipboard) {
    return navigator.clipboard;
  }

  const clipboard = {
    writeText: async (text: string) => {
      copyWithTextArea(text);
    },
  } as Clipboard;

  try {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: clipboard,
    });

    return clipboard;
  } catch {
    return undefined;
  }
}

function installClipboardFallback() {
  if (typeof window === 'undefined' || window.__portfolioClipboardFallbackInstalled) {
    return;
  }

  const clipboard = ensureClipboardObject();

  if (!clipboard?.writeText) {
    return;
  }

  const nativeWriteText = clipboard.writeText.bind(clipboard);

  defineClipboardWriteText(clipboard, async (text: string) => {
    try {
      await nativeWriteText(text);
    } catch {
      copyWithTextArea(text);
    }
  });

  window.__portfolioClipboardFallbackInstalled = true;
}

installClipboardFallback();

export {};
