import { useState } from 'react';
import { Search, BookOpen, User, Tag } from 'lucide-react';
import { SearchType } from '../types';

interface SearchSectionProps {
  onSearch: (query: string, searchType: SearchType) => void;
  loading: boolean;
}

export default function SearchSection({ onSearch, loading }: SearchSectionProps) {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<SearchType>('title');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim(), searchType);
    }
  };

  const searchTypes = [
    { value: 'title' as SearchType, label: 'Title', icon: BookOpen },
    { value: 'author' as SearchType, label: 'Author', icon: User },
    { value: 'subject' as SearchType, label: 'Subject', icon: Tag },
  ];

  return (
    <div className="mb-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl mb-4 shadow-lg">
          <BookOpen className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-3">
          Book Finder
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Discover your next great read. Search by title, author, or subject.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-white rounded-2xl shadow-lg p-6 transition-all hover:shadow-xl">
            <div className="flex flex-wrap gap-3 mb-4">
              {searchTypes.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setSearchType(value)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all ${
                    searchType === value
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md scale-105'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search by ${searchType}...`}
                className="w-full px-6 py-4 pr-14 text-lg border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-3 rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
          <span className="text-slate-600">Try searching:</span>
          {['Harry Potter', 'Stephen King', 'Science Fiction'].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => {
                setQuery(suggestion);
                const type = suggestion === 'Stephen King' ? 'author' : suggestion === 'Science Fiction' ? 'subject' : 'title';
                setSearchType(type);
              }}
              className="px-3 py-1 bg-white text-slate-700 rounded-full hover:bg-slate-100 transition-colors shadow-sm"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
