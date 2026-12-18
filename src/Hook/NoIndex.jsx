import { useEffect } from "react";

export function useNoIndex() {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="robots"]'
    );

    if (!meta) return;

    const previousContent = meta.content;

    meta.content = "noindex, follow";

    return () => {
      meta.content = previousContent;
    };
  }, []);
}