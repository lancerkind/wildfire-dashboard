import { useRef, useEffect } from 'react';

interface Props {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: (query: string) => void;
  isLoading: boolean;
  error: string | null;
}

export function SearchBar({ query, onQueryChange, onSearch, isLoading, error }: Props) {
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onQueryChange(value);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (value.trim().length >= 2) {
      debounceRef.current = setTimeout(() => {
        onSearch(value);
      }, 500);
    }
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search location..."
        value={query}
        onChange={handleChange}
        aria-label="Search for a location"
      />
      {isLoading && <span className="search-loading">Searching...</span>}
      {error && <span className="search-error">{error}</span>}
    </div>
  );
}
