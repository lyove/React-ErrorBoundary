interface ErrorTypeLabelProps {
  errorType: string;
}

function ErrorTypeLabel({ errorType }: ErrorTypeLabelProps) {
  return (
    <span id="nextjs__container_errors_label" className="nextjs__container_errors_label">
      {errorType}
    </span>
  );
}

export default ErrorTypeLabel;
