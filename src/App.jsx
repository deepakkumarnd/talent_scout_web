import React, { useState } from 'react';

const API_URL = 'http://localhost:8000/search';

export default function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: trimmed }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      if (!Array.isArray(data.results)) {
        throw new Error('Unexpected response format');
      }

      setResults(data.results);
    } catch (err) {
      setError(err.message || 'Something went wrong');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="brand">Talent Scout</div>
        <div className="tagline">Find the right candidate in seconds.</div>
      </header>

      <main className="app-main">
        <section className="search-card">
          <form onSubmit={handleSubmit} className="search-form">
            <label htmlFor="search-input" className="search-label">
              Search by name, email, or keyword
            </label>
            <div className="search-row">
              <input
                id="search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try &quot;frontend engineer&quot; or an email address"
                className="search-input"
              />
              <button
                type="submit"
                className="search-button"
                disabled={loading || !query.trim()}
              >
                {loading ? 'Searching…' : 'Search'}
              </button>
            </div>
            {error && <p className="error-text">{error}</p>}
          </form>
        </section>

        <section className="results-section">
          {results.length > 0 && (
            <>
              <h2 className="results-title">
                Results <span className="results-count">({results.length})</span>
              </h2>
              <ul className="results-list">
                {results.map((item) => (
                  <li key={item.id} className="result-item" data-id={item.id}>
                    <div className="result-avatar">
                      {item.email?.[0]?.toUpperCase() || '?'}
                    </div>
                    <div className="result-body">
                      <div className="result-name">{item.name}</div>
                      <div className="result-score">{item.score}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}

          {!loading && !error && results.length === 0 && (
            <p className="empty-state">
              Start by running a search to see matching candidates here.
            </p>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <span>Powered by your backend at http://localhost:8000/search</span>
      </footer>
    </div>
  );
}

