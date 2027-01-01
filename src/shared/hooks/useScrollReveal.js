import { useEffect } from 'react';

export function useScrollReveal(selector = '.reveal-on-scroll', enteredClass = 'entered') {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll(selector).forEach((el) => el.classList.add(enteredClass));
      return;
    }

    const ob = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(enteredClass);
            ob.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const els = document.querySelectorAll(selector);
    els.forEach((el) => {
      el.classList.add('reveal-on-scroll');
      ob.observe(el);
    });

    return () => ob.disconnect();
  }, [selector, enteredClass]);
}
