import { useEffect } from 'react';

/** Set the browser tab title while a page is open, and restore it on leave. */
export function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
