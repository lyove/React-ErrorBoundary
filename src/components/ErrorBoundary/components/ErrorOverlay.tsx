import React, { useState, useEffect, useCallback } from 'react';
import ErrorOverlayNav from './ErrorOverlayNav';
import ErrorOverlayToolbar from './ErrorOverlayToolbar';
import DevIndicator from './DevIndicator';
import DropdownMenu from './DropdownMenu';
import type { ParsedError } from '../types/types';

interface ErrorOverlayProps {
  error: ParsedError;
  errors: ParsedError[];
  currentIndex: number;
  showOverlay: boolean;
  onToggleOverlay: () => void;
  onClose: () => void;
  onReset: () => void;
  onPrevError: () => void;
  onNextError: () => void;
}

const ErrorOverlay: React.FC<ErrorOverlayProps> = ({ 
  error, 
  errors,
  currentIndex,
  showOverlay, 
  onToggleOverlay,
  onClose,
  onReset,
  onPrevError,
  onNextError
}) => {
  const [isMenuOpen] = useState(false);
  const [showFullMessage, setShowFullMessage] = useState(false);
  const [feedbackVoted, setFeedbackVoted] = useState<'up' | 'down' | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCopy = useCallback(() => {
    const errorText = `${error.message}\n\n${error.stack}`;
    navigator.clipboard.writeText(errorText).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [error]);

  const handleFeedback = useCallback((type: 'up' | 'down') => {
    setFeedbackVoted(type);
  }, []);

  const shouldTruncate = error.message.length > 200;
  const totalErrors = errors.length;

  return (
    <>
      {showOverlay && (
        <div
          className="nextjs-dialog-overlay nextjs-dialog-overlay-rendered"
          onClick={onClose}
        >
          <div className="nextjs-dialog-backdrop" />
          
          <div
            className="nextjs-dialog-root nextjs-dialog-root-rendered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nextjs-error-overlay-nav">
              <ErrorOverlayNav
                versionInfo={{ version: '15.5.19', latestVersion: '15.5.20', bundler: 'Webpack' }}
                errorIndex={currentIndex}
                totalErrors={totalErrors}
                onPrevError={onPrevError}
                onNextError={onNextError}
              />
            </div>
            <div className="nextjs-dialog-content">
              <div className="error-overlay-dialog-container">
                <div className="nextjs-container-errors-header">
                  <div className="nextjs__container_errors__error_title">
                    <div className="nextjs-error-label-group">
                      <span className="nextjs__container_errors_label">Error</span>
                      <span className="nextjs__container_errors_desc">
                        {shouldTruncate && !showFullMessage
                          ? error.message.substring(0, 200) + '...'
                          : error.message}
                      </span>
                    </div>
                    <ErrorOverlayToolbar
                      onCopy={handleCopy}
                      isCopied={isCopied}
                      onDocs={() => window.open('https://nextjs.org/docs', '_blank')}
                    />
                  </div>
                  {shouldTruncate && (
                    <div className="nextjs__container_errors_wrapper">
                      {!showFullMessage && (
                        <>
                          <div className="nextjs__container_errors_gradient_overlay" />
                          <button
                            className="nextjs__container_errors_expand_button"
                            onClick={() => setShowFullMessage(true)}
                          >
                            Show more
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
                <div className="nextjs-container-errors-body">
                  {error.codeFrame && (
                    <div className="nextjs-codeframe">
                      <div className="code-frame-header">
                        <div className="code-frame-link">
                          <span className="code-frame-text">{error.fileName || 'Unknown file'}</span>
                        </div>
                      </div>
                      <div className="code-frame-pre">
                        {error.codeFrame.split('\n').map((line: string, index: number) => (
                          <div
                            key={index}
                            className={`nextjs-codeframe-line ${
                              error.errorLine !== undefined && index + 1 === error.errorLine
                                ? 'nextjs-codeframe-line-errored'
                                : ''
                            }`}
                          >
                            <span>
                              {String(index + 1).padStart(3, ' ')}
                              {' | '}
                              {line}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="nextjs-call-stack-container">
                    <div className="nextjs-call-stack-header">
                      <div className="nextjs-call-stack-title">
                        <span>Call Stack</span>
                        <span className="nextjs-call-stack-count">
                          {error.frames.length}
                        </span>
                      </div>
                    </div>
                    <div className="nextjs-call-stack-scroll">
                      {error.frames.map((frame, index) => (
                        <div
                          key={index}
                          className="nextjs-call-stack-frame"
                        >
                          <div className="call-stack-frame-method-name">
                            <span>{frame.methodName || 'anonymous'}</span>
                          </div>
                          <div className="call-stack-frame-file-source">
                            {frame.file}
                            {frame.lineNumber && `:${frame.lineNumber}`}
                            {frame.column && `:${frame.column}`}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
              </div>
            </div>
            <div className="error-overlay-footer">
              <div className="error-feedback">
                {!feedbackVoted ? (
                  <>
                    <span>Was this helpful?</span>
                    <div className="nextjs-issue-feedback-button-group">
                      <button
                        className="feedback-button"
                        onClick={() => handleFeedback('up')}
                        aria-label="Yes, this was helpful"
                      >
                        👍
                      </button>
                      <span className="nextjs-issue-feedback-separator" />
                      <button
                        className="feedback-button"
                        onClick={() => handleFeedback('down')}
                        aria-label="No, this was not helpful"
                      >
                        👎
                      </button>
                    </div>
                  </>
                ) : (
                  <span className="error-feedback-thanks">Thanks for your feedback!</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <DevIndicator
        errorCount={totalErrors}
        isMenuOpen={isMenuOpen}
        onToggleOverlay={onToggleOverlay}
        onClose={onReset}
      />
      <DropdownMenu isOpen={isMenuOpen} errorCount={totalErrors} />
    </>
  );
};

export default ErrorOverlay;