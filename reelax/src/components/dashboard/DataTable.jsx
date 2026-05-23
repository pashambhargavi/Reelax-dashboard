import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Star, MoreHorizontal, Eye, Edit2, Trash2 } from 'lucide-react';
import { topMovies } from '../../utils/data';
import Badge from '../common/Badge';
import SearchBar from '../common/SearchBar';

const headers = [
  { key: 'title', label: 'Title', sortable: true },
  { key: 'genre', label: 'Genre', sortable: true },
  { key: 'rating', label: 'Rating', sortable: true },
  { key: 'views', label: 'Views', sortable: false },
  { key: 'revenue', label: 'Revenue', sortable: true },
  { key: 'status', label: 'Status', sortable: false },
  { key: 'actions', label: '', sortable: false },
];

export default function DataTable() {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('rating');
  const [sortDir, setSortDir] = useState('desc');
  const [openMenu, setOpenMenu] = useState(null);

  const handleSort = (key) => {
    if (!headers.find(h => h.key === key)?.sortable) return;
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const filtered = useMemo(() => {
    let data = [...topMovies];
    if (search) {
      data = data.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase()) ||
        m.genre.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (sortKey) {
      data.sort((a, b) => {
        let aVal = a[sortKey];
        let bVal = b[sortKey];
        if (sortKey === 'revenue') {
          aVal = parseFloat(aVal.replace(/[$,]/g, ''));
          bVal = parseFloat(bVal.replace(/[$,]/g, ''));
        }
        if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return data;
  }, [search, sortKey, sortDir]);

  const SortIcon = ({ col }) => {
    if (!col.sortable) return null;
    if (sortKey !== col.key) return <ChevronUp size={13} className="text-text-dim" />;
    return sortDir === 'asc'
      ? <ChevronUp size={13} className="text-accent-purple" />
      : <ChevronDown size={13} className="text-accent-purple" />;
  };

  return (
    <div className="bg-bg-card rounded-2xl card-shine overflow-hidden">
      {/* Table header */}
      <div className="flex items-center justify-between p-5 border-b border-border-default flex-wrap gap-3">
        <div>
          <h2 className="font-heading font-semibold text-white text-base">Top Performing Content</h2>
          <p className="text-xs text-text-muted mt-0.5">{filtered.length} titles</p>
        </div>
        <SearchBar
          placeholder="Search titles..."
          value={search}
          onChange={setSearch}
          className="w-full sm:w-56"
        />
      </div>

      {/* Scrollable table */}
      <div className="overflow-x-auto hide-scrollbar">
        <table className="w-full min-w-[680px]">
          <thead>
            <tr className="border-b border-border-default">
              {headers.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className={`
                    px-5 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider
                    ${col.sortable ? 'cursor-pointer hover:text-text-primary select-none' : ''}
                  `}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    <SortIcon col={col} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-default">
            {filtered.map((movie) => (
              <tr key={movie.id} className="hover:bg-bg-hover/50 transition-colors group">
                {/* Title */}
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-12 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-bold text-xs"
                      style={{ background: `linear-gradient(135deg, ${movie.color}40, ${movie.color}20)`, border: `1px solid ${movie.color}30` }}
                    >
                      {movie.title.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white whitespace-nowrap">{movie.title}</p>
                      <p className="text-xs text-text-muted">{movie.year}</p>
                    </div>
                  </div>
                </td>
                {/* Genre */}
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{movie.genre}</span>
                </td>
                {/* Rating */}
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1">
                    <Star size={13} className="text-accent-yellow fill-accent-yellow" />
                    <span className="text-sm font-medium text-white">{movie.rating}</span>
                  </div>
                </td>
                {/* Views */}
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary font-mono">{movie.views}</span>
                </td>
                {/* Revenue */}
                <td className="px-5 py-3.5">
                  <span className="text-sm font-medium text-accent-green font-mono">{movie.revenue}</span>
                </td>
                {/* Status */}
                <td className="px-5 py-3.5">
                  <Badge status={movie.status} />
                </td>
                {/* Actions */}
                <td className="px-5 py-3.5">
                  <div className="relative">
                    <button
                      onClick={() => setOpenMenu(openMenu === movie.id ? null : movie.id)}
                      className="p-1.5 rounded-lg hover:bg-bg-hover text-text-muted hover:text-white transition-all opacity-0 group-hover:opacity-100"
                    >
                      <MoreHorizontal size={16} />
                    </button>
                    {openMenu === movie.id && (
                      <div className="absolute right-0 top-8 z-20 bg-bg-card border border-border-light rounded-xl shadow-card py-1.5 w-36">
                        {[
                          { icon: Eye, label: 'View details' },
                          { icon: Edit2, label: 'Edit' },
                          { icon: Trash2, label: 'Remove', danger: true },
                        ].map(({ icon: Icon, label, danger }) => (
                          <button
                            key={label}
                            onClick={() => setOpenMenu(null)}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-bg-hover transition-colors ${
                              danger ? 'text-rose-400 hover:text-rose-300' : 'text-text-secondary hover:text-white'
                            }`}
                          >
                            <Icon size={13} />
                            {label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="py-16 text-center text-text-muted text-sm">
            No results for "{search}"
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3.5 border-t border-border-default">
        <p className="text-xs text-text-muted">Showing {filtered.length} of {topMovies.length} titles</p>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${
                page === 1
                  ? 'bg-accent-purple text-white'
                  : 'text-text-muted hover:bg-bg-hover hover:text-white'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
