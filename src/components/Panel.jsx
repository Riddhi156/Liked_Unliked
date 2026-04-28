import PropTypes from "prop-types";
import "./Panel.css";

/**
 * Panel Component
 * ---------------
 * A slide-out side panel that shows liked or disliked cards.
 * Includes a backdrop overlay for focus and close-on-click.
 *
 * Demonstrates:
 *  - Conditional CSS classes for slide animation
 *  - Props & PropTypes
 *  - List rendering with .map()
 *  - Event handling (remove, close)
 */
function Panel({ isOpen, onClose, title, icon, cards, onRemove, accentClass }) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`panel-backdrop ${isOpen ? "panel-backdrop--visible" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        className={`panel ${isOpen ? "panel--open" : ""} ${accentClass || ""}`}
        aria-label={title}
      >
        {/* Header */}
        <div className="panel__header">
          <h2 className="panel__title">
            <span className="panel__title-icon">{icon}</span>
            {title}
            <span className="panel__count">{cards.length}</span>
          </h2>
          <button
            className="panel__close"
            onClick={onClose}
            aria-label="Close panel"
          >
            ✕
          </button>
        </div>

        {/* Card List */}
        <div className="panel__body">
          {cards.length === 0 ? (
            <div className="panel__empty">
              <span className="panel__empty-icon">
                {title.includes("Liked") ? "💭" : "🤷"}
              </span>
              <p className="panel__empty-text">
                No {title.toLowerCase()} yet
              </p>
              <p className="panel__empty-hint">
                Search for topics and start {title.includes("Liked") ? "liking" : "disliking"}!
              </p>
            </div>
          ) : (
            <ul className="panel__list">
              {cards.map((card) => (
                <li key={card.id} className="panel__item">
                  <div
                    className="panel__item-gradient"
                    style={{ background: card.gradient }}
                  >
                    <span className="panel__item-icon">{card.icon}</span>
                  </div>
                  <div className="panel__item-content">
                    <h3 className="panel__item-title">{card.title}</h3>
                    <p className="panel__item-desc">
                      {card.description && card.description.length > 80
                        ? card.description.slice(0, 80) + "…"
                        : card.description}
                    </p>
                    <div className="panel__item-actions">
                      {card.url && (
                        <a
                          href={card.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="panel__item-link"
                        >
                          Read more →
                        </a>
                      )}
                      <button
                        className="panel__item-remove"
                        onClick={() => onRemove(card.id)}
                        aria-label={`Remove ${card.title}`}
                      >
                        ✕ Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </>
  );
}

Panel.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  cards: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      gradient: PropTypes.string,
      icon: PropTypes.string,
      url: PropTypes.string,
    })
  ).isRequired,
  onRemove: PropTypes.func.isRequired,
  accentClass: PropTypes.string,
};

export default Panel;
