import React from 'react';

interface DropdownMenuProps {
  isOpen: boolean;
  errorCount: number;
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({ isOpen, errorCount }) => {
  return (
    <div
      className={`nextjs__error_overlay_dropdown_menu ${
        isOpen ? 'nextjs__error_overlay_dropdown_menu_open' : ''
      }`}
    >
      <div className="nextjs__error_overlay_dropdown_menu_content">
        <div className="nextjs__error_overlay_dropdown_menu_section">
          <button
            className="nextjs__error_overlay_dropdown_menu_item nextjs__error_overlay_dropdown_menu_item_active"
          >
            <div className="nextjs__error_overlay_dropdown_menu_item_left">
              <span className="nextjs__error_overlay_dropdown_menu_item_label">
                Issues
              </span>
              <span className="nextjs__error_overlay_dropdown_menu_item_badge">
                {errorCount}
              </span>
            </div>
          </button>
        </div>

        <div className="nextjs__error_overlay_dropdown_menu_divider" />

        <div className="nextjs__error_overlay_dropdown_menu_section">
          <button className="nextjs__error_overlay_dropdown_menu_item">
            <div className="nextjs__error_overlay_dropdown_menu_item_left">
              <span className="nextjs__error_overlay_dropdown_menu_item_label">
                Route
              </span>
            </div>
            <span className="nextjs__error_overlay_dropdown_menu_item_badge">
              Static
            </span>
          </button>

          <button className="nextjs__error_overlay_dropdown_menu_item">
            <div className="nextjs__error_overlay_dropdown_menu_item_left">
              <span className="nextjs__error_overlay_dropdown_menu_item_label">
                Try Turbopack
              </span>
            </div>
            <div className="nextjs__error_overlay_dropdown_menu_item_icon">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.5 6.5L8 10L6.5 8.5L11.5 6.5Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </button>

          <button className="nextjs__error_overlay_dropdown_menu_item">
            <div className="nextjs__error_overlay_dropdown_menu_item_left">
              <span className="nextjs__error_overlay_dropdown_menu_item_label">
                Preferences
              </span>
            </div>
            <div className="nextjs__error_overlay_dropdown_menu_item_icon">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.5 9C14.7761 9 15 9.22386 15 9.5V12.5C15 12.7761 14.7761 13 14.5 13H1.5C1.22386 13 1 12.7761 1 12.5V9.5C1 9.22386 1.22386 9 1.5 9H14.5ZM14.5 7C14.7761 7 15 6.77614 15 6.5V3.5C15 3.22386 14.7761 3 14.5 3H1.5C1.22386 3 1 3.22386 1 3.5V6.5C1 6.77614 1.22386 7 1.5 7H14.5ZM9.5 15C9.77614 15 10 14.7761 10 14.5V11.5C10 11.2239 9.77614 11 9.5 11H6.5C6.22386 11 6 11.2239 6 11.5V14.5C6 14.7761 6.22386 15 6.5 15H9.5Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DropdownMenu;
