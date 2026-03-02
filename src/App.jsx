import './App.css';
import { useState, useEffect} from 'react';

function App() {
  const [book, setBook] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

 useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://congenial-palm-tree-v6q4xx7x9gj72j7j-5000.app.github.dev/books"); 
        if (!response.ok) {
          throw new Error('HTTP error! Status: ${response.status}');
        }
        const result = await response.json(); 
        setBook(result.books);
      } catch (error) {
    console.error('Fetch error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredBooks = book.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const bookList = filteredBooks.map((b, idx) => (
    <div className="book-card" key={idx}>
      <div className="book-image-wrapper">
        <img src={b.image_url} alt={b.title} />
      </div>
      <h2>{b.title}</h2>
      <p className="author">{b.author}</p>
      <p className="price">${b.price}</p>
    </div>
  ));

  return (
    <div className="App">
      <div className="app-header">
        <h1>Welcome to Books Store</h1>
        <p className="subtitle">Discover your next favorite read</p>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by title or author..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>
      <div className="app-content">
        {isLoading ? (
          <div className="loading">📚 Loading books...</div>
        ) : filteredBooks.length === 0 && searchQuery ? (
          <div className="no-results">
            <div className="lost-book-emoji">📖</div>
            <h2>Oops! Book not found</h2>
            <p>We couldn't find any books matching "<strong>{searchQuery}</strong>"</p>
            <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
              Clear search and explore all books
            </button>
          </div>
        ) : (
          <div className="book-grid">
            {bookList}
          </div>
        )}
      </div>
      <footer className="app-footer">
        <p>&copy; 2026 Books Store. All rights reserved.</p>
        <p>Bringing you the best collection of books</p>
      </footer>
    </div>
  );
}

export default App;