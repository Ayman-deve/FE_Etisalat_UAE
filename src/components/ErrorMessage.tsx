interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
}

export const ErrorMessage = ({ message, onDismiss }: ErrorMessageProps): JSX.Element => {
  return (
    <div className="error-message">
      <span>{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} className="dismiss-btn" aria-label="Dismiss error">
          ×
        </button>
      )}
    </div>
  );
};

