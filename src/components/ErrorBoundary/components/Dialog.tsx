interface DialogProps {
  children: React.ReactNode;
  onClose: () => void;
}

function Dialog({ children, onClose }: DialogProps) {
  return (
    <div
      className="error-overlay-dialog"
      role="dialog"
      aria-modal="true"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          onClose();
        }
      }}
    >
      <div className="error-overlay-dialog-content">{children}</div>
    </div>
  );
}

export default Dialog;
