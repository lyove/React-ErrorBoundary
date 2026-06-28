import React from 'react';

interface DevIndicatorProps {
  errorCount: number;
  isMenuOpen: boolean;
  onToggleOverlay: () => void;
  onClose: () => void;
}

const DevIndicator: React.FC<DevIndicatorProps> = ({
  errorCount,
  isMenuOpen,
  onToggleOverlay,
  onClose,
}) => {
  return (
    <div className="nextjs__error_overlay_dev_indicator">
      <button
        className={`nextjs__error_overlay_dev_indicator_button ${
          isMenuOpen ? 'nextjs__error_overlay_dev_indicator_button_open' : ''
        }`}
        onClick={onToggleOverlay}
      >
        <div className="nextjs__error_overlay_dev_indicator_icon">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0ZM4.5 4.5V9.5H9L7 11.5V4.5H4.5Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <span className="nextjs__error_overlay_dev_indicator_error_count">
          {errorCount} Issue{errorCount !== 1 ? 's' : ''}
        </span>
      </button>
      
      <button
        className="nextjs__error_overlay_dev_indicator_close_button"
        onClick={onClose}
        aria-label="Close error overlay"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L2 12M2 2L12 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
};

export default DevIndicator;
