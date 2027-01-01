import { useEffect } from 'react';

export function useBodyClass(classes = [], attributes = {}) {
  useEffect(() => {
    const classList = Array.isArray(classes) ? classes : classes.split(/\s+/).filter(Boolean);
    classList.forEach((cls) => document.body.classList.add(cls));

    const attrEntries = Object.entries(attributes);
    attrEntries.forEach(([k, v]) => {
      if (v !== undefined && v !== null) document.body.setAttribute(k, String(v));
    });

    return () => {
      classList.forEach((cls) => document.body.classList.remove(cls));
      attrEntries.forEach(([k]) => document.body.removeAttribute(k));
    };
  }, [JSON.stringify(classes), JSON.stringify(attributes)]);
}
