import { useEffect } from 'react';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Prestiva` : 'Prestiva | Explore East Africa. Experience World-Class Events.';
    window.scrollTo({ top: 0 });
  }, [title]);
}
