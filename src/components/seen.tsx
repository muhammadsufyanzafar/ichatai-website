import { useEffect, useRef, useState, type HTMLAttributes } from 'react';

export const lessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Turns true once, when the box is scrolled into view. */
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    }, { rootMargin: '0px 0px -15% 0px' });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return [ref, seen] as const;
}

/** Its children with the class "rise" come in when it is scrolled into view. */
export function Seen(props: HTMLAttributes<HTMLDivElement>) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return <div ref={ref} data-seen={seen ? 'yes' : 'no'} {...props} />;
}
