import { type AnchorHTMLAttributes, type MouseEvent, useSyncExternalStore } from "react";

// Path routing without a dependency; Vercel serves index.html for every path (vercel.json).
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());
addEventListener("popstate", notify);

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const usePath = () =>
  useSyncExternalStore(subscribe, () => location.pathname.replace(/\/+$/, "") || "/");

export function navigate(to: string) {
  const prevPath = location.pathname.replace(/\/+$/, "") || "/";
  history.pushState(null, "", to);
  notify();
  const id = to.split("#")[1];
  const nextPath = location.pathname.replace(/\/+$/, "") || "/";
  // wait one tick so the target page has rendered before scrolling to its section
  setTimeout(() =>
    id
      ? document.getElementById(id)?.scrollIntoView()
      : scrollTo({ top: 0, behavior: prevPath === nextPath ? "auto" : "instant" }),
  );
}

export function Link({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    navigate(href);
  };
  return <a href={href} onClick={go} {...rest} />;
}
