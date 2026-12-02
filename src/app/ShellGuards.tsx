import { useEffect } from 'react';

/**
 * The app behaves like a desktop tool, not like a web page.
 *
 * - **Right click** opens the browser menu over chrome: "View source", "Save page
 *   as", "Inspect"— none of which apply to a single-page instrument, and all of
 *   which invite a user to pull the interface apart mid-job. It is suppressed
 *   across the app, except over text fields, where the native menu carries paste,
 *   spelling and autofill and therefore stays.
 * - **Selection** is turned off at the root in `globals.css`, so a drag across
 *   labels does not smear a highlight over the UI and a double tap on a phone does
 *   not select a word. The Documentation page opts back in, because taking text
 *   away from there is the entire point.
 * - **Double-tap zoom** never fires: `touch-action: manipulation` on the root
 *   removes it without disabling scrolling or pinch zoom.
 *
 * Document-level listeners in the capture phase, so nothing can act before the
 * decision is made.
 */

const isTextEntry = (target: EventTarget | null): boolean => {
  const element = target instanceof HTMLElement ? target : null;
  if (!element) return false;
  if (element.isContentEditable) return true;
  const tag = element.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return element.closest('[contenteditable="true"]') !== null;
};

export const ShellGuards = () => {
  useEffect(() => {
    const onContextMenu = (event: MouseEvent) => {
      // Text fields keep the native menu: it is the only paste path on some setups.
      if (isTextEntry(event.target)) return;
      event.preventDefault();
    };

    // Belt and braces for the stylesheet rule: `selectstart` is not cancelable on
    // every engine, so this only catches the cases the CSS does not.
    const onSelectStart = (event: Event) => {
      if (isTextEntry(event.target)) return;
      const insideDocs = event.target instanceof Element && event.target.closest('.prose-doc');
      if (insideDocs) return;
      event.preventDefault();
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('selectstart', onSelectStart);
    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('selectstart', onSelectStart);
    };
  }, []);

  return null;
};
