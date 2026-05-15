import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ThumbsUp, ThumbsDown } from 'lucide-react';

const mockNews = [
  { id: 1, title: "Mars Colony Established by 2028?", author: "0x123...456", status: "pending", upvotes: 120, downvotes: 45, deadline: "2 days left" },
  { id: 2, title: "New Quantum Computer Breaks RSA", author: "0xabc...def", status: "fake", upvotes: 10, downvotes: 890, deadline: "Ended" },
  { id: 3, title: "Ocean Cleanup Project Removes 1M Tons", author: "0x789...012", status: "true", upvotes: 450, downvotes: 12, deadline: "Ended" }
];

const Home = () => {
  return (
    <div className="page-wrapper container animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1>News Feed</h1>
          <p>Discover and verify the latest news through decentralized consensus.</p>
        </div>
        <Link to="/submit" className="btn btn-primary">Submit Article</Link>
      </div>

      <div className="grid-3">
        {mockNews.map(news => (
          <div key={news.id} className="card">
            <div className="card-header">
              <span className={`badge badge-${news.status}`}>
                {news.status.toUpperCase()}
              </span>
              <h3 className="mt-2">{news.title}</h3>
              <p style={{ fontSize: '0.875rem' }}>Submitted by {news.author}</p>
            </div>
            <div className="card-body">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2 text-success">
                  <ThumbsUp size={18} /> {news.upvotes}
                </div>
                <div className="flex items-center gap-2 text-danger">
                  <ThumbsDown size={18} /> {news.downvotes}
                </div>
              </div>
              <div className="flex items-center gap-2 text-secondary" style={{ fontSize: '0.875rem' }}>
                <Clock size={16} /> {news.deadline}
              </div>
            </div>
            <div className="card-footer">
              <Link to={`/vote/${news.id}`} className="btn btn-secondary w-full" style={{ width: '100%' }}>
                {news.status === 'pending' ? 'Vote Now' : 'View Details'}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
