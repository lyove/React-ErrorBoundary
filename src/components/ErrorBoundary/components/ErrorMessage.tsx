import { useState, useRef, useLayoutEffect } from 'react';

interface ErrorMessageProps {
  errorMessage: string;
}

function ErrorMessage({ errorMessage }: ErrorMessageProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [shouldTruncate, setShouldTruncate] = useState(false);
  const messageRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    if (messageRef.current) {
      setShouldTruncate(messageRef.current.scrollHeight > 200);
    }
  }, [errorMessage]);

  return (
    <div className="nextjs__container_errors_wrapper">
      <p
        ref={messageRef}
        id="nextjs__container_errors_desc"
        className={`nextjs__container_errors_desc ${shouldTruncate && !isExpanded ? 'truncated' : ''}`}
      >
        {errorMessage}
      </p>
      {shouldTruncate && !isExpanded && (
        <>
          <div className="nextjs__container_errors_gradient_overlay" />
          <button
            onClick={() => setIsExpanded(true)}
            className="nextjs__container_errors_expand_button"
            aria-expanded={isExpanded}
            aria-controls="nextjs__container_errors_desc"
          >
            Show More
          </button>
        </>
      )}
    </div>
  );
}

export default ErrorMessage;
