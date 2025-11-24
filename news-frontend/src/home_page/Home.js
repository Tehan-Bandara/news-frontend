  import React, { useState, useEffect, useCallback } from 'react';
import ArticleCard from '../components/ArticleCard';
import { contentAPI } from '../services/api';

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState(null);

  // Use useCallback to memoize the function
  const fetchArticles = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = filter !== 'all' ? { type: filter } : {};
      const response = await contentAPI.getContents(params);
      setArticles(response.data);
    } catch (error) {
      console.error('Error fetching articles:', error);
      setError('Failed to load articles. Please check if the backend server is running.');
    } finally {
      setLoading(false);
    }
  }, [filter]); // Add filter as dependency

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]); // Now fetchArticles is stable

  if (loading) {
    return (
      <div className="home-page">
        <div className="container">
          <div className="loading">Loading articles...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-page">
        <div className="container">
          <div className="error-message">
            <h2>Unable to Load Articles</h2>
            <p>{error}</p>
            <button onClick={fetchArticles} className="retry-btn">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="container">
        <div className="page-header">
          <h1>Latest News</h1>
          <div className="filters">
            <button 
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={filter === 'newspaper' ? 'active' : ''}
              onClick={() => setFilter('newspaper')}
            >
              Newspapers
            </button>
            <button 
              className={filter === 'article' ? 'active' : ''}
              onClick={() => setFilter('article')}
            >
              Articles
            </button>
            <button 
              className={filter === 'journal' ? 'active' : ''}
              onClick={() => setFilter('journal')}
            >
              Journals
            </button>
          </div>
        </div>

        <div className="articles-grid">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {articles.length === 0 && !loading && (
          <div className="no-articles">
            <h3>No Articles Found</h3>
            <p>There are no published articles yet. Check back later!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;