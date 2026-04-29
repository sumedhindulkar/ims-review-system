import { useState } from 'react';
import reviewsData from './reviews.json';

const REDIRECT_URL = 'https://g.page/r/CVZra8kTWSCfEBM/review';

function App() {
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(0);
  const [review, setReview] = useState('');
  const [copied, setCopied] = useState(false);

  const handleStarClick = (star: number) => {
    setSelected(star);
    setCopied(false);
    const pool = reviewsData.filter((r) => r.rating === star);
    const source = pool.length > 0 ? pool : reviewsData;
    const picked = source[Math.floor(Math.random() * source.length)];
    setReview(picked.review);
  };

  const handlePost = async () => {
    if (!review) return;
    await navigator.clipboard.writeText(review);
    setCopied(true);
    setTimeout(() => {
      window.open(REDIRECT_URL, '_blank');
    }, 800);
  };

  const activeStar = hovered || selected;

  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <div className="icon-wrap">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h1 className="title">Share Your Experience</h1>
          <p className="subtitle">Your feedback means the world to us</p>
        </div>

        <div className="section">
          <p className="section-label">How would you rate us?</p>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className={`star ${star <= activeStar ? 'star--active' : ''} ${star <= selected ? 'star--selected' : ''}`}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(0)}
                onClick={() => handleStarClick(star)}
                aria-label={`${star} star${star > 1 ? 's' : ''}`}
              >
                ★
              </button>
            ))}
          </div>
          {selected > 0 && (
            <p className="rating-label">
              {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'][selected]}
            </p>
          )}
        </div>

        <div className="section review-section">
          <p className="section-label">Your review</p>
          <textarea
            className="review-textarea"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Select a star rating above to generate your review…"
            rows={4}
          />
          <p className="textarea-hint">Feel free to edit before posting</p>
        </div>

        <button
          className={`post-btn ${!review ? 'post-btn--disabled' : ''} ${copied ? 'post-btn--copied' : ''}`}
          onClick={handlePost}
          disabled={!review}
        >
          {copied ? (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied! Redirecting…
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Post My Review
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default App;
