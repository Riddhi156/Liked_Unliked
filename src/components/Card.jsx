import PropTypes from "prop-types";
import { useState } from "react";
import "./Card.css";

/**
 * Card Component
 * --------------
 * Displays a content card with gradient header, title, description,
 * category badge, and animated like / dislike buttons.
 *
 * Demonstrates:
 *  - Props with PropTypes validation
 *  - useState for local animation state
 *  - Conditional CSS classes
 *  - Event handling
 *  - Emoji-based icons as visual accents
 */
function Card({
  id,
  title,
  description,
  category,
  gradient,
  icon,
  liked,
  disliked,
  onToggleLike,
  onToggleDislike,
  url,
}) {
  const [animatingLike, setAnimatingLike] = useState(false);
  const [animatingDislike, setAnimatingDislike] = useState(false);

  const handleLike = () => {
    setAnimatingLike(true);
    onToggleLike(id);
    setTimeout(() => setAnimatingLike(false), 500);
  };

  const handleDislike = () => {
    setAnimatingDislike(true);
    onToggleDislike(id);
    setTimeout(() => setAnimatingDislike(false), 500);
  };

  // Truncate description for card display
  const truncatedDesc =
    description && description.length > 150
      ? description.slice(0, 150) + "…"
      : description;

  return (
    <article
      className={`card ${liked ? "card--liked" : ""} ${
        disliked ? "card--disliked" : ""
      }`}
      id={`card-${id}`}
    >
      {/* Gradient visual header */}
      <div className="card__visual" style={{ background: gradient }}>
        <span className="card__icon">{icon}</span>
      </div>

      {/* Content */}
      <div className="card__body">
        <span className="card__category">{category}</span>
        <h2 className="card__title">{title}</h2>
        <p className="card__description">{truncatedDesc}</p>

        {/* Action Buttons */}
        <div className="card__footer">
          <div className="card__actions">
            <button
              className={`card__btn card__btn--like ${
                liked ? "card__btn--liked-active" : ""
              } ${animatingLike ? "card__btn--pop" : ""}`}
              onClick={handleLike}
              aria-label={liked ? `Unlike ${title}` : `Like ${title}`}
              title={liked ? "Unlike" : "Like"}
            >
              <span className="card__btn-icon">
                {liked ? "❤️" : "🤍"}
              </span>
              <span className="card__btn-text">
                {liked ? "Liked" : "Like"}
              </span>
            </button>

            <button
              className={`card__btn card__btn--dislike ${
                disliked ? "card__btn--disliked-active" : ""
              } ${animatingDislike ? "card__btn--pop" : ""}`}
              onClick={handleDislike}
              aria-label={
                disliked ? `Remove dislike from ${title}` : `Dislike ${title}`
              }
              title={disliked ? "Remove dislike" : "Dislike"}
            >
              <span className="card__btn-icon">
                {disliked ? "👎" : "👎🏻"}
              </span>
              <span className="card__btn-text">
                {disliked ? "Disliked" : "Dislike"}
              </span>
            </button>
          </div>

          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="card__read-more"
            >
              Read more →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

Card.propTypes = {
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  gradient: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  liked: PropTypes.bool.isRequired,
  disliked: PropTypes.bool.isRequired,
  onToggleLike: PropTypes.func.isRequired,
  onToggleDislike: PropTypes.func.isRequired,
  url: PropTypes.string,
};

export default Card;
