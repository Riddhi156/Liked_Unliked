import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import "./Toast.css";

/**
 * Toast Component
 * ---------------
 * Displays a brief notification that auto-dismisses.
 *
 * Demonstrates:
 *  - useEffect for auto-dismiss timer (side effects + cleanup)
 *  - Conditional rendering
 *  - Transition animations via CSS classes
 */
function Toast({ message, type, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger enter animation
    const enterTimer = setTimeout(() => setVisible(true), 10);

    // Auto-dismiss after 2.5 seconds
    const exitTimer = setTimeout(() => {
      setVisible(false);
      // Wait for exit animation before removing
      setTimeout(onClose, 300);
    }, 2500);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(exitTimer);
    };
  }, [onClose]);

  const iconMap = {
    liked: "❤️",
    unliked: "💔",
    disliked: "👎",
  };

  return (
    <div
      className={`toast toast--${type} ${visible ? "toast--visible" : ""}`}
      role="alert"
      aria-live="polite"
    >
      <span className="toast__icon">{iconMap[type] || "💬"}</span>
      <span className="toast__message">{message}</span>
    </div>
  );
}

Toast.propTypes = {
  message: PropTypes.string.isRequired,
  type: PropTypes.oneOf(["liked", "unliked", "disliked"]).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Toast;
