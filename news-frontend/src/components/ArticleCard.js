import React from 'react';
import { Link } from 'react-router-dom';

const ArticleCard = ({ article }) => {
  return (
    <div className="article-card">
      {article.featuredImage && (
        <div className="article-image">
          <img src={article.featuredImage} alt={article.title} />
        </div>
      )}
      
      <div className="article-content">
        <div className="article-meta">
          <span className="category">{article.category || 'General'}</span>
          <span className="type">{article.type}</span>
          {article.readTime && (
            <span className="read-time">{article.readTime} min read</span>
          )}
        </div>
        
        <h3 className="article-title">
          <Link to={`/article/${article.id}`}>{article.title}</Link>
        </h3>
        
        <p className="article-excerpt">
          {article.content ? article.content.substring(0, 150) + '...' : 'No content available'}
        </p>
        
        <div className="article-footer">
          <span className="author">By {article.User?.username || 'Unknown'}</span>
          <span className="views">{article.views} views</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;