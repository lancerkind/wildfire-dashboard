import { useState, useCallback, useRef } from 'react';
import type { MapView } from '@arcgis/core/views';
import { ArcGISSearchAdapter } from '@/adapters/ArcGISSearchAdapter';
import type { SearchResult } from '@/adapters/ArcGISSearchAdapter';

export function useSearch(viewRef: React.MutableRefObject<MapView | null>) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const searchAdapterRef = useRef<ArcGISSearchAdapter | null>(null);

  const search = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      if (!searchAdapterRef.current) {
        searchAdapterRef.current = new ArcGISSearchAdapter();
        await searchAdapterRef.current.initialize();
      }

      const adapter = searchAdapterRef.current;
      const searchResults = await adapter.search(searchQuery);
      setResults(searchResults);

      if (searchResults.length > 0) {
        const view = viewRef.current;
        if (view) {
          await adapter.navigateTo(view, searchResults[0]);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, [viewRef]);

  return { query, setQuery, results, isLoading, error, search };
}
