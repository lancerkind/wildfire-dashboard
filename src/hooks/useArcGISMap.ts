import { useRef, useEffect, useState, useCallback } from 'react';
import { ArcGISMapAdapter } from '@/adapters/ArcGISMapAdapter';
import type { ArcGISViewProperties } from '@/types/wildfire';

export function useArcGISMap(
  containerRef: React.RefObject<HTMLDivElement | null>,
  viewProperties: ArcGISViewProperties,
) {
  const [adapter, setAdapter] = useState<ArcGISMapAdapter | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const initialize = useCallback(async () => {
    if (!containerRef.current || isInitialized) return;
    try {
      setIsError(false);
      setErrorMessage('');
      const mapAdapter = new ArcGISMapAdapter({
        basemap: 'esri-topographic',
        viewProperties,
      });
      await mapAdapter.initialize(containerRef.current);
      setAdapter(mapAdapter);
      setIsInitialized(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load ArcGIS map';
      setErrorMessage(message);
      setIsError(true);
    }
  }, [containerRef, viewProperties, isInitialized]);

  useEffect(() => {
    initialize();
    return () => {
      adapter?.destroy();
    };
  }, [initialize, adapter]);

  return { adapter, isInitialized, isError, errorMessage, initialize };
}
