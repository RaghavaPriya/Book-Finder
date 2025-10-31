import { BookOpen, Loader2, AlertCircle } from 'lucide-react';
import { Book } from '../types';
import BookCard from './BookCard';

interface BookGridProps {
  books: Book[];
  loading: boolean;
  error: string | null;
  hasSearched: boolean;
  onBookClick: (book: Book) => void;
}

export default function BookGrid({
  books,
  loading,
  error,
  hasSearched,
  onBookClick,
}: BookGridProps) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-600 text-lg">Searching for books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 max-w-md">
          <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <p className="text-red-800 text-center text-lg font-medium">{error}</p>
        </div>
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="bg-white rounded-full p-6 shadow-lg mb-6">
          <BookOpen className="w-16 h-16 text-slate-400" />
        </div>
        <h2 className="text-2xl font-semibold text-slate-800 mb-2">
          Start Your Search
        </h2>
        <p className="text-slate-600 max-w-md">
          Enter a book title, author name, or subject to discover amazing books
        </p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-8 max-w-md">
          <BookOpen className="w-12 h-12 text-amber-600 mx-auto mb-4" />
          <p className="text-amber-900 text-center text-lg font-medium mb-2">
            No books found
          </p>
          <p className="text-amber-700 text-center">
            Try adjusting your search terms or using a different search type
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">
          Found {books.length} {books.length === 1 ? 'book' : 'books'}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard key={book.key} book={book} onClick={() => onBookClick(book)} />
        ))}
      </div>
    </div>
  );
}
