import { useLoaderData } from 'react-router-dom';
import { useEffect } from 'react';
import type { PageItem } from '@/api/services/contentful/contentPageService';

export function HelmetManager() {
  const { title } = useLoaderData<PageItem>();

  console.log('loaderData', title);

  useEffect(() => {
    document.title = title;
  }, [title]);

  return null;
}
