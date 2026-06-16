import React from 'react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'spinner' | 'dots' | 'bar';
  fullScreen?: boolean;
  message?: string;
  color?: 'primary' | 'secondary' | 'white';
}

export const Loader: React.FC<LoaderProps> = ({
  size = 'md',
  variant = 'spinner',
  fullScreen = false,
  message,
  color = 'primary',
}) => {
  const sizeMap = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const colorMap = {
    primary: 'border-indigo-600 dark:border-indigo-400',
    secondary: 'border-purple-600 dark:border-purple-400',
    white: 'border-white',
  };

  const spinnerColor = {
    primary: 'border-t-indigo-600 dark:border-t-indigo-400',
    secondary: 'border-t-purple-600 dark:border-t-purple-400',
    white: 'border-t-white',
  };

  const containerClasses = fullScreen
    ? 'fixed inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50'
    : 'flex items-center justify-center';

  const content = (
    <div className={fullScreen ? 'text-center' : ''}>
      {/* Spinner Variant */}
      {variant === 'spinner' && (
        <div
          className={`${sizeMap[size]} border-4 ${colorMap[color]} ${spinnerColor[color]} rounded-full animate-spin`}
          role="status"
          aria-label="Loading"
        />
      )}

      {/* Dots Variant */}
      {variant === 'dots' && (
        <div className="flex gap-2" role="status" aria-label="Loading">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`${sizeMap[size]} ${
                color === 'primary'
                  ? 'bg-indigo-600 dark:bg-indigo-400'
                  : color === 'secondary'
                  ? 'bg-purple-600 dark:bg-purple-400'
                  : 'bg-white'
              } rounded-full animate-bounce`}
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Bar Variant */}
      {variant === 'bar' && (
        <div className="w-full max-w-xs">
          <div className={`h-1 ${
            color === 'primary'
              ? 'bg-gradient-to-r from-indigo-600 to-indigo-400 dark:from-indigo-400 dark:to-indigo-600'
              : color === 'secondary'
              ? 'bg-gradient-to-r from-purple-600 to-purple-400 dark:from-purple-400 dark:to-purple-600'
              : 'bg-gradient-to-r from-white to-gray-400'
          } rounded-full overflow-hidden`}>
            <div
              className="h-full w-full bg-gradient-to-r from-transparent to-current opacity-75 animate-pulse"
              role="status"
              aria-label="Loading"
            />
          </div>
        </div>
      )}

      {/* Message */}
      {message && (
        <p className="mt-4 text-gray-700 dark:text-gray-300 text-sm font-medium">
          {message}
        </p>
      )}
    </div>
  );

  return fullScreen ? (
    <div className={containerClasses}>{content}</div>
  ) : (
    <div className={containerClasses}>{content}</div>
  );
};

interface LoadingSkeletonProps {
  count?: number;
  height?: string;
  className?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  count = 1,
  height = 'h-12',
  className = '',
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`${height} bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 rounded-lg animate-pulse`}
        />
      ))}
    </div>
  );
};
