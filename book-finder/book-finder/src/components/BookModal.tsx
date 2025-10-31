import { X, Calendar, BookOpen, User, Tag, FileText, Building2 } from 'lucide-react';
import { useEffect } from 'react';
import { Book } from '../types';

interface BookModalProps {
  book: Book;
  onClose: () => void;
}

export default function BookModal({ book, onClose }: BookModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-slate-800 pr-8 line-clamp-1">
            {book.title}
          </h2>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-slate-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <div className="w-full md:w-64 aspect-[3/4] bg-gradient-to-br from-slate-200 to-slate-300 rounded-xl overflow-hidden shadow-lg">
                {book.coverUrl ? (
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <BookOpen className="w-20 h-20 text-slate-400" />
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-slate-800 mb-2">
                  {book.title}
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg flex-shrink-0">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-1">Author(s)</p>
                    <p className="text-slate-800 font-medium">
                      {book.authors.slice(0, 3).join(', ')}
                      {book.authors.length > 3 && ` +${book.authors.length - 3} more`}
                    </p>
                  </div>
                </div>

                {book.firstPublishYear && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-50 rounded-lg flex-shrink-0">
                      <Calendar className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-1">
                        First Published
                      </p>
                      <p className="text-slate-800 font-medium">{book.firstPublishYear}</p>
                    </div>
                  </div>
                )}

                {book.publisher && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-50 rounded-lg flex-shrink-0">
                      <Building2 className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-1">Publisher</p>
                      <p className="text-slate-800 font-medium">{book.publisher}</p>
                    </div>
                  </div>
                )}

                {book.pageCount && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-amber-50 rounded-lg flex-shrink-0">
                      <FileText className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-1">Pages</p>
                      <p className="text-slate-800 font-medium">{book.pageCount}</p>
                    </div>
                  </div>
                )}

                {book.isbn && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-cyan-50 rounded-lg flex-shrink-0">
                      <BookOpen className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-1">ISBN</p>
                      <p className="text-slate-800 font-mono text-sm">{book.isbn}</p>
                    </div>
                  </div>
                )}

                {book.subjects.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-rose-50 rounded-lg flex-shrink-0">
                      <Tag className="w-5 h-5 text-rose-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-2">Subjects</p>
                      <div className="flex flex-wrap gap-2">
                        {book.subjects.map((subject, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4">
                <a
                  href={`https://openlibrary.org${book.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-xl hover:shadow-lg transition-all hover:scale-105"
                >
                  <BookOpen className="w-5 h-5" />
                  View on Open Library
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
