import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'md',
  icon,
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center gap-1 font-medium rounded-full transition-colors duration-200';

  const variantStyles = {
    default: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const classes = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${className}
  `.trim();

  return (
    <span className={classes} {...props}>
      {icon && <span className="flex items-center justify-center">{icon}</span>}
      {children}
    </span>
  );
};

interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: 'active' | 'inactive' | 'pending' | 'completed' | 'failed';
  children?: React.ReactNode;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className = '',
  children,
  ...props
}) => {
  const statusConfig = {
    active: {
      variant: 'success' as const,
      icon: (
        <span className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full animate-pulse" />
      ),
      label: 'Active',
    },
    inactive: {
      variant: 'default' as const,
      icon: <span className="w-2 h-2 bg-gray-600 dark:bg-gray-400 rounded-full" />,
      label: 'Inactive',
    },
    pending: {
      variant: 'warning' as const,
      icon: <span className="w-2 h-2 bg-yellow-600 dark:bg-yellow-400 rounded-full animate-pulse" />,
      label: 'Pending',
    },
    completed: {
      variant: 'success' as const,
      icon: (
        <svg
          className="w-4 h-4"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      ),
      label: 'Completed',
    },
    failed: {
      variant: 'error' as const,
      icon: (
        <svg
          className="w-4 h-4"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      ),
      label: 'Failed',
    },
  };

  const config = statusConfig[status];

  return (
    <Badge
      variant={config.variant}
      size="sm"
      icon={config.icon}
      className={className}
      {...props}
    >
      {children || config.label}
    </Badge>
  );
};
