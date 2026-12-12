export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  const variantClasses = {
    primary:
      'bg-primary text-white border border-transparent hover:bg-primary-dark active:bg-primary-dark shadow-xs',
    secondary:
      'bg-white text-primary border border-primary hover:bg-primary-soft active:bg-green-100',
    danger:
      'bg-white text-red-600 border border-red-200 hover:bg-red-50 active:bg-red-100',
    ghost:
      'bg-transparent text-primary border border-transparent hover:bg-primary-soft',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center gap-2 font-medium rounded-lg',
        'transition-colors duration-200 cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantClasses[variant] || variantClasses.primary,
        sizeClasses[size] || sizeClasses.md,
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
