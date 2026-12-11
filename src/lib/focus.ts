import { useCallback, useEffect, useRef } from 'react';

/** Callback ref with a stable identity: focuses the element once, when it mounts.
 *  Use on every screen h1 and on the heading of any panel that replaces the control the user just used.
 *  The element needs tabIndex={-1}. */
export const focusOnMount = (el: HTMLElement | null) => {
  el?.focus();
};

/** Like focusOnMount, but skips the screen's first render, so the h1 keeps focus
 *  and only panels that appear later take it. */
export function useFocusAfterMount() {
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
  }, []);
  return useCallback((el: HTMLElement | null) => {
    if (mounted.current) el?.focus();
  }, []);
}
