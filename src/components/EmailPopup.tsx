import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

// The popup waits until a visitor has had time to look around (30 seconds, or
// scrolling past the halfway point of the page), and once it has been shown it
// stays away for 30 days so returning visitors aren't interrupted again.
const STORAGE_KEY = 'emailPopupLastShown';
const DELAY_MS = 30_000;
const QUIET_DAYS = 30;
const BEEHIIV_SCRIPT = 'https://subscribe-forms.beehiiv.com/embed.js';

const recentlyShown = () => {
  try {
    const last = Number(localStorage.getItem(STORAGE_KEY));
    return last > 0 && Date.now() - last < QUIET_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
};

const EmailPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (recentlyShown()) return;

    let done = false;
    const timer = window.setTimeout(() => show(), DELAY_MS);
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable > 0.5) show();
    };
    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
    const show = () => {
      if (done) return;
      done = true;
      cleanup();
      try {
        localStorage.setItem(STORAGE_KEY, String(Date.now()));
      } catch {
        // Private browsing can block storage; the popup still shows once.
      }
      setIsOpen(true);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return cleanup;
  }, []);

  // Beehiiv's helper script, loaded once alongside the form.
  useEffect(() => {
    if (document.querySelector(`script[src="${BEEHIIV_SCRIPT}"]`)) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = BEEHIIV_SCRIPT;
    document.head.appendChild(script);
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-xl max-h-[90vh] overflow-y-auto p-0 bg-white border-0 shadow-xl rounded-2xl">
        <iframe
          src="https://subscribe-forms.beehiiv.com/c67a5af1-d12a-4d90-9a7b-2fb422daba82"
          title="Email newsletter signup"
          // Taller on phones, where the form wraps onto more lines; it can
          // scroll inside if it still doesn't fit.
          className="w-full h-[34rem] max-h-[85vh] sm:h-96 border-0 rounded-lg"
          data-test-id="beehiiv-embed"
          frameBorder="0"
          scrolling="auto"
          style={{ margin: 0, borderRadius: '8px', backgroundColor: 'transparent' }}
        />
      </DialogContent>
    </Dialog>
  );
};

export default EmailPopup;
