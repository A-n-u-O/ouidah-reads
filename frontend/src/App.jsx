
import { useCallback, useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://127.0.0.1:8000'

function App() {
  const [books, setBooks] = useState([])
  const [memberId, setMemberId] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchBooks = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/api/books/`)
      if (!response.ok) throw new Error('Could not load books.')

      const data = await response.json()
      setBooks(data.books)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchBooks()
  }, [fetchBooks])

  async function handleBorrow(bookId) {
    if (!memberId.trim()) {
      setMessage('Enter your member ID before borrowing.')
      return
    }

    try {
      const response = await fetch(`${API_URL}/api/borrow/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          member_id: Number(memberId),
          book_id: bookId,
        }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Borrowing failed.')

      setMessage(data.message)
      await fetchBooks()
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="app">
      <header className="hero">
        <p className="eyebrow">OUIDAH READS</p>
        <h1>Find your next read.</h1>
        <p>Browse our collection and borrow an available book.</p>
      </header>

      <section className="member-entry">
        <label htmlFor="memberId">Your member ID</label>
        <input
          id="memberId"
          type="number"
          min="1"
          value={memberId}
          onChange={(event) => setMemberId(event.target.value)}
          placeholder="Enter your membership ID"
        />
      </section>

      {message && <p className="message" role="status">{message}</p>}

      <section className="books-section">
        <h2>Our collection</h2>

        {loading ? (
          <p>Loading books...</p>
        ) : books.length === 0 ? (
          <p>No books added yet.</p>
        ) : (
          <div className="book-grid">
            {books.map((book) => (
              <article className="book-card" key={book.id}>
                <span className={book.available ? 'status available' : 'status unavailable'}>
                  {book.available ? 'Available' : 'Borrowed'}
                </span>

                <h3>{book.title}</h3>
                <p>{book.author}</p>

                <button
                  onClick={() => handleBorrow(book.id)}
                  disabled={!book.available}
                >
                  {book.available ? 'Borrow book' : 'Unavailable'}
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App
