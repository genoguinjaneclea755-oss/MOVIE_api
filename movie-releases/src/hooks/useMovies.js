import { useCallback, useEffect, useState } from 'react';
import { getNowPlaying, getUpcoming } from '../api/movies';

const fetchers = { now: getNowPlaying, upcoming: getUpcoming };

export default function useMovies(tab) {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(
    async (pageNum) => {
      try {
        setError(null);
        const data = await fetchers[tab](pageNum);
        setTotalPages(data.total_pages);
        setPage(pageNum);
        setMovies((prev) =>
          pageNum === 1 ? data.results : [...prev, ...data.results]
        );
      } catch (e) {
        setError(e.message || 'Something went wrong');
      } finally {
        setLoading(false);
        setLoadingMore(false);
        setRefreshing(false);
      }
    },
    [tab]
  );

  useEffect(() => {
    setLoading(true);
    setMovies([]);
    load(1);
  }, [load]);

  const loadMore = () => {
    if (loadingMore || loading || page >= totalPages) return;
    setLoadingMore(true);
    load(page + 1);
  };

  const refresh = () => {
    setRefreshing(true);
    load(1);
  };

  const retry = () => {
    setLoading(true);
    load(1);
  };

  return { movies, loading, loadingMore, refreshing, error, loadMore, refresh, retry };
}