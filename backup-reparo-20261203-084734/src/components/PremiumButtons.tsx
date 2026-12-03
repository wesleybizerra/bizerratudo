import React, { forwardRef } from 'react';
import { Loader2, Download, Copy, Check, ExternalLink, ArrowRight, Sparkles } from 'lucide-react';

// ============================================
// DESIGN TOKENS
// ============================================
const buttonSizes = {
  sm: 'px-3 py-1.5 text-xs gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3.5 text-base gap-2.5',
  xl: 'px-10 py-4.5 text-lg gap-3',
};

const buttonVariants = {
  primary: {
    base: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white',
    hover: 'hover:from-primary-600 hover:to-primary-700',
    active: 'active:from-primary-700 active:to-primary-800',
    shadow: 'shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40',
    focus: 'focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-gray-900',
    disabled: 'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-primary-500 disabled:hover:to-primary-600 disabled:shadow-lg',
  },
  secondary: {
    base: 'bg-gradient-to-r from-gray-800 to-gray-900 text-white border border-gray-700',
    hover: 'hover:from-gray-700 hover:to-gray-800 hover:border-gray-600',
    active: 'active:from-gray-900 active:to-gray-950',
    shadow: 'shadow-md hover:shadow-lg',
    focus: 'focus:ring-2 focus:ring-gray-500/50 focus:ring-offset-2 focus:ring-offset-gray-900',
    disabled: 'disabled:opacity-50 disabled:cursor-not-allowed',
  },
  outline: {
    base: 'bg-transparent text-primary-400 border border-primary-500/50',
    hover: 'hover:bg-primary-500/10 hover:border-primary-400 hover:text-primary-300',
    active: 'active:bg-primary-500/20 active:text-primary-400',
    shadow: 'hover:shadow-lg hover:shadow-primary-500/10',
    focus: 'focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-gray-900',
    disabled: 'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent',
  },
  ghost: {
    base: 'bg-transparent text-gray-300',
    hover: 'hover:bg-gray-800/50 hover:text-white',
    active: 'active:bg-gray-800 active:text-white',
    shadow: '',
    focus: 'focus:ring-2 focus:ring-gray-500/50 focus:ring-offset-2 focus:ring-offset-gray-900',
    disabled: 'disabled:opacity-50 disabled:cursor-not-allowed',
  },
  danger: {
    base: 'bg-gradient-to-r from-red-500 to-red-600 text-white',
    hover: 'hover:from-red-600 hover:to-red-700',
    active: 'active:from-red-700 active:to-red-800',
    shadow: 'shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40',
    focus: 'focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 focus:ring-offset-gray-900',
    disabled: 'disabled:opacity-50 disabled:cursor-not-allowed',
  },
  success: {
    base: 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white',
    hover: 'hover:from-emerald-600 hover:to-emerald-700',
    active: 'active:from-emerald-700 active:to-emerald-800',
    shadow: 'shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40',
    focus: 'focus:ring-2 focus:ring-emerald-500/50 focus:ring-offset-2 focus:ring-offset-gray-900',
    disabled: 'disabled:opacity-50 disabled:cursor-not-allowed',
  },
};

const buttonWidths = {
  auto: '',
  full: 'w-full',
  fit: 'w-fit',
};

// ============================================
// BASE BUTTON COMPONENT
// ============================================
interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  width?: keyof typeof buttonWidths;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  glass?: boolean;
  pulse?: boolean;
  shimmer?: boolean;
}

const BaseButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      width = 'auto',
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      glass = false,
      pulse = false,
      shimmer = false,
      disabled,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const variantStyles = buttonVariants[variant];
    const sizeStyles = buttonSizes[size];
    const widthStyles = fullWidth || width === 'full' ? buttonWidths.full : buttonWidths[width];

    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={`
          inline-flex items-center justify-center font-semibold rounded-xl
          transition-all duration-200 ease-out
          select-none
          ${sizeStyles}
          ${widthStyles}
          ${variantStyles.base}
          ${variantStyles.hover}
          ${variantStyles.active}
          ${variantStyles.shadow}
          ${variantStyles.focus}
          ${variantStyles.disabled}
          ${glass ? 'backdrop-blur-xl bg-white/5 border-white/10' : ''}
          ${pulse ? 'animate-pulse-subtle' : ''}
          ${shimmer ? 'relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:-translate-x-full before:animate-shimmer' : ''}
          ${className}
        `}
        {...props}
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
        ) : leftIcon ? (
          <span className="flex-shrink-0" aria-hidden="true">{leftIcon}</span>
        ) : null}
        <span className="truncate">{children}</span>
        {!loading && rightIcon && (
          <span className="flex-shrink-0" aria-hidden="true">{rightIcon}</span>
        )}
      </button>
    );
  }
);

BaseButton.displayName = 'BaseButton';

// ============================================
// SPECIALIZED BUTTON COMPONENTS
// ============================================

// Primary Button - Main CTA
export const PrimaryButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  (props, ref) => <BaseButton ref={ref} variant="primary" {...props} />
);
PrimaryButton.displayName = 'PrimaryButton';

// Secondary Button - Alternative action
export const SecondaryButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  (props, ref) => <BaseButton ref={ref} variant="secondary" {...props} />
);
SecondaryButton.displayName = 'SecondaryButton';

// Outline Button - Subtle action
export const OutlineButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  (props, ref) => <BaseButton ref={ref} variant="outline" {...props} />
);
OutlineButton.displayName = 'OutlineButton';

// Ghost Button - Minimal action
export const GhostButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  (props, ref) => <BaseButton ref={ref} variant="ghost" {...props} />
);
GhostButton.displayName = 'GhostButton';

// Danger Button - Destructive action
export const DangerButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  (props, ref) => <BaseButton ref={ref} variant="danger" {...props} />
);
DangerButton.displayName = 'DangerButton';

// Success Button - Positive action
export const SuccessButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  (props, ref) => <BaseButton ref={ref} variant="success" {...props} />
);
SuccessButton.displayName = 'SuccessButton';

// Download Button - Specialized for downloads
export const DownloadButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  ({ leftIcon = <Download className="w-4 h-4" />, rightIcon, ...props }, ref) => (
    <BaseButton
      ref={ref}
      variant="primary"
      leftIcon={leftIcon}
      rightIcon={rightIcon}
      shimmer
      {...props}
    />
  )
);
DownloadButton.displayName = 'DownloadButton';

// Copy Button - Specialized for copy actions
export const CopyButton = forwardRef<HTMLButtonElement, BaseButtonProps & { copied?: boolean }>(
  ({ copied = false, leftIcon, rightIcon = copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />, ...props }, ref) => (
    <BaseButton
      ref={ref}
      variant={copied ? 'success' : 'outline'}
      leftIcon={leftIcon}
      rightIcon={rightIcon}
      size="sm"
      {...props}
    />
  )
);
CopyButton.displayName = 'CopyButton';

// Icon Button - Icon only
export const IconButton = forwardRef<HTMLButtonElement, BaseButtonProps & { 'aria-label': string }>(
  ({ 'aria-label': ariaLabel, size = 'md', variant = 'ghost', className = '', children, ...props }, ref) => (
    <BaseButton
      ref={ref}
      variant={variant}
      size={size}
      className={`${className} p-0 aspect-square min-w-0 ${size === 'sm' ? 'w-8 h-8' : size === 'md' ? 'w-10 h-10' : size === 'lg' ? 'w-12 h-12' : 'w-14 h-14'}`}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </BaseButton>
  )
);
IconButton.displayName = 'IconButton';

// CTA Button - Hero call to action
export const CTAButton = forwardRef<HTMLButtonElement, BaseButtonProps & { description?: string }>(
  ({ description, rightIcon = <ArrowRight className="w-5 h-5" />, pulse = true, shimmer = true, size = 'xl', ...props }, ref) => (
    <BaseButton
      ref={ref}
      variant="primary"
      size={size}
      rightIcon={rightIcon}
      pulse={pulse}
      shimmer={shimmer}
      {...props}
    >
      <div className="flex flex-col items-start gap-1">
        <span>{props.children}</span>
        {description && <span className="text-xs opacity-80 font-normal">{description}</span>}
      </div>
    </BaseButton>
  )
);
CTAButton.displayName = 'CTAButton';

// Loading Button - Wrapper that handles loading state
export const LoadingButton = forwardRef<HTMLButtonElement, BaseButtonProps & { loadingText?: string }>(
  ({ loading, loadingText = 'Processando...', children, ...props }, ref) => (
    <BaseButton
      ref={ref}
      loading={loading}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? loadingText : children}
    </BaseButton>
  )
);
LoadingButton.displayName = 'LoadingButton';

// Button Group - For grouped actions
interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
  vertical?: boolean;
}

export const ButtonGroup = ({ children, className = '', vertical = false }: ButtonGroupProps) => (
  <div
    className={`
      inline-flex items-center
      ${vertical ? 'flex-col' : 'flex-row'}
      ${className}
    `}
    role="group"
    aria-label="Button group"
  >
    {React.Children.map(children, (child, index) => {
      if (!React.isValidElement(child)) return child;
      const childElement = child as React.ReactElement<Record<string, unknown>>;
      return React.cloneElement(childElement, {
        className: `
          ${(childElement.props.className as string || '')}
          ${vertical ? 'rounded-xl' : index === 0 ? 'rounded-r-none' : index === React.Children.count(children) - 1 ? 'rounded-l-none' : 'rounded-none'}
          ${index > 0 && !vertical ? 'border-l-0 border-r' : index > 0 && vertical ? 'border-t-0 border-b' : ''}
        `,
      });
    })}
  </div>
);

// Floating Action Button
export const FabButton = forwardRef<HTMLButtonElement, BaseButtonProps & { position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' }>(
  ({ position = 'bottom-right', size = 'lg', variant = 'primary', className = '', ...props }, ref) => {
    const positions = {
      'bottom-right': 'fixed bottom-6 right-6',
      'bottom-left': 'fixed bottom-6 left-6',
      'top-right': 'fixed top-6 right-6',
      'top-left': 'fixed top-6 left-6',
    };

    return (
      <BaseButton
        ref={ref}
        variant={variant}
        size={size}
        className={`${positions[position]} z-50 ${className}`}
        {...props}
      />
    );
  }
);
FabButton.displayName = 'FabButton';

export default BaseButton;