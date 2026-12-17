import type { ErrorMessageProps } from '../types';

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <p
      role="alert"
      className="font-bold text-3xl absolute -translate-1/2 left-1/2 top-1/2"
    >
      {message}
    </p>
  );
};

export default ErrorMessage;
