export const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'TBA';

export const formatRating = (v) => (v ? v.toFixed(1) : 'NR');

export const formatRuntime = (m) =>
  m ? `${Math.floor(m / 60)}h ${m % 60}m` : '--';