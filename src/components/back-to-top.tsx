import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 1200);
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0 })}
      inert={!visible}
      className={`fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-full border border-border bg-card shadow-lg transition-[opacity,transform] duration-200 ease-(--ease-out) active:scale-97 ${visible ? '' : 'translate-y-2 opacity-0'}`}
      aria-label="Back to top"
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
