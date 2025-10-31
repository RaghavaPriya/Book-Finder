import { useState } from 'react';
import SearchSection from './components/SearchSection';
import BookGrid from './components/BookGrid';
import BookModal from './components/BookModal';
import { Book } from './types';

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query: string, searchType: 'title' | 'author' | 'subject') => {
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const params = new URLSearchParams();
      if (searchType === 'title') params.append('title', query);
      else if (searchType === 'author') params.append('author', query);
      else if (searchType === 'subject') params.append('subject', query);
      params.append('limit', '20');

      const response = await fetch(`https://openlibrary.org/search.json?${params}`);
      if (!response.ok) throw new Error('Failed to fetch books');

      const data = await response.json();

      const formattedBooks: Book[] = data.docs.map((doc: any) => ({
        key: doc.key,
        title: doc.title,
        author: doc.author_name?.[0] || 'Unknown Author',
        authors: doc.author_name || ['Unknown Author'],
        coverUrl: doc.cover_i
          ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`
          : null,
        firstPublishYear: doc.first_publish_year,
        isbn: doc.isbn?.[0],
        publisher: doc.publisher?.[0],
        subjects: doc.subject?.slice(0, 5) || [],
        pageCount: doc.number_of_pages_median,
      }));

      setBooks(formattedBooks);
    } catch (err) {
      setError('Failed to search books. Please try again.');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <SearchSection onSearch={handleSearch} loading={loading} />
        <BookGrid
          books={books}
          loading={loading}
          error={error}
          hasSearched={hasSearched}
          onBookClick={setSelectedBook}
        />
      </div>
      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
}

export default App;
