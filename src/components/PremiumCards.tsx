import { Link } from 'react-router-dom';
import React, { forwardRef } from 'react';
import { ExternalLink, ArrowRight, Sparkles, Zap, Shield, Clock, Download, Eye, Settings } from 'lucide-react';

// ============================================
// DESIGN TOKENS FOR CARDS
// ============================================
const cardVariants = {
  default: 'bg-gray-900/80 border border-gray-700/50',
  elevated: 'bg-gray-900/90 border border-gray-700/30 shadow-xl shadow-black/20',
  glass: 'bg-white/5 backdrop-blur-xl border border-white/10',
  gradient: 'bg-gradient-to-br from-gray-900/90 to-gray-800/80 border border-gray-700/30',
  primary: 'bg-gradient-to-br from-primary-900/30 to-primary-800/20 border border-primary-500/30',
  interactive: 'bg-gray-900/80 border border-gray-700/50 hover:border-primary-500/50',
};

const cardHoverEffects = {
  none: '',
  lift: 'hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-500/10',
  glow: 'hover:shadow-[0_0_40px_rgba(37,99,235,0.15)] hover:border-primary-500/50',
  scale: 'hover:scale-[1.02]',
  tilt: 'hover:rotate-x-1 hover:rotate-y-1',
};

const cardSizes = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-10',
};

// ============================================
// TOOL CARD - Main card for tool listings
// ============================================
interface ToolCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  categoryColor?: string;
  href: string;
  popular?: boolean;
  new?: boolean;
  beta?: boolean;
  featured?: boolean;
  badges?: { label: string; variant: 'popular' | 'new' | 'beta' | 'featured' }[];
  stats?: { label: string; value: string }[];
  onClick?: () => void;
  className?: string;
  variant?: keyof typeof cardVariants;
  hoverEffect?: keyof typeof cardHoverEffects;
  size?: keyof typeof cardSizes;
}

export const ToolCard = forwardRef<HTMLAnchorElement, ToolCardProps>(
  (
    {
      title,
      description,
      icon,
      category,
      categoryColor = 'primary',
      href,
      popular,
      new: isNew,
      beta,
      featured,
      stats,
      onClick,
      className = '',
      variant = 'interactive',
      hoverEffect = 'lift',
      size = 'md',
    },
    ref
  ) => {
    const categoryColors = {
      primary: 'bg-primary-500/20 text-primary-400 border-primary-500/30',
      pdf: 'bg-red-500/20 text-red-400 border-red-500/30',
      images: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      video: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
      audio: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      documents: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      text: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      programming: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      generators: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      utilities: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
      calculators: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
      quiz: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      education: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    };

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (onClick) {
        e.preventDefault();
        onClick();
      }
    };

    const Tag = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${className}`}>
        {children}
      </span>
    );

    return (
      <Link
        ref={ref}
        to={href}
        onClick={handleClick}
        className={`
          group relative block
          rounded-2xl overflow-hidden
          transition-all duration-300 ease-out
          ${cardVariants[variant]}
          ${cardHoverEffects[hoverEffect]}
          ${cardSizes[size]}
          ${className}
        `}
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        {/* Animated border glow */}
        {hoverEffect === 'glow' && (
          <div
            className="absolute inset-0 bg-gradient-to-r from-primary-500/0 via-primary-500/20 to-primary-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            aria-hidden="true"
          />
        )}

        {/* Shimmer effect on hover */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none"
          aria-hidden="true"
        />

        {/* Badges */}
        <div className="absolute top-4 right-4 flex flex-col gap-1.5 z-10">
          {featured && <Tag className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">⭐ Destaque</Tag>}
          {popular && <Tag className="bg-gradient-to-r from-red-500 to-pink-500 text-white animate-pulse-subtle">🔥 Popular</Tag>}
          {isNew && <Tag className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">✨ Novo</Tag>}
          {beta && <Tag className="bg-gradient-to-r from-violet-500 to-purple-500 text-white">🧪 Beta</Tag>}
        </div>

        {/* Main Content */}
        <div className="relative z-10 space-y-5">
          {/* Icon */}
          <div className="flex items-center justify-between">
            <div className="relative">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-600/20 border border-primary-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="text-3xl">{icon}</div>
              </div>
              {/* Pulse ring */}
              <div className="absolute inset-0 rounded-xl bg-primary-500/20 opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300 pointer-events-none" aria-hidden="true" />
            </div>
          </div>

          {/* Category & Title */}
          <div className="space-y-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border ${categoryColors[categoryColor as keyof typeof categoryColors] || categoryColors.primary}`}>
              {category}
            </span>
            <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors duration-200">
              {title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
            {description}
          </p>

          {/* Stats */}
          {stats && stats.length > 0 && (
            <div className="flex flex-wrap gap-4 pt-2 border-t border-gray-700/50">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
                  <span className="font-mono text-primary-400 font-bold">{stat.value}</span>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Action */}
          <div className="flex items-center justify-between pt-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-400 group-hover:gap-2.5 transition-all duration-200">
              Acessar ferramenta
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
            <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" aria-hidden="true" />
          </div>
        </div>
      </Link>
    );
  }
);
ToolCard.displayName = 'ToolCard';

// ============================================
// FEATURE CARD - For feature highlights
// ============================================
interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor?: string;
  className?: string;
  variant?: keyof typeof cardVariants;
  hoverEffect?: keyof typeof cardHoverEffects;
  size?: keyof typeof cardSizes;
  index?: number;
}

export const FeatureCard = forwardRef<HTMLDivElement, FeatureCardProps>(
  (
    {
      title,
      description,
      icon,
      accentColor = 'primary',
      className = '',
      variant = 'glass',
      hoverEffect = 'lift',
      size = 'lg',
      index = 0,
    },
    ref
  ) => {
    const accentColors = {
      primary: 'from-primary-500 to-primary-600',
      cyan: 'from-cyan-500 to-cyan-600',
      violet: 'from-violet-500 to-violet-600',
      emerald: 'from-emerald-500 to-emerald-600',
      amber: 'from-amber-500 to-amber-600',
      pink: 'from-pink-500 to-pink-600',
      orange: 'from-orange-500 to-orange-600',
    };

    return (
      <div
        ref={ref}
        className={`
          relative group
          rounded-2xl overflow-hidden
          transition-all duration-500 ease-out
          ${cardVariants[variant]}
          ${cardHoverEffects[hoverEffect]}
          ${cardSizes[size]}
          ${className}
        `}
        style={{ animationDelay: `${index * 100}ms` }}
      >
        {/* Gradient top border */}
        <div
          className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${accentColors[accentColor as keyof typeof accentColors] || accentColors.primary} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
          aria-hidden="true"
        />

        {/* Background glow */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${accentColors[accentColor as keyof typeof accentColors] || accentColors.primary} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-6">
          {/* Icon */}
          <div className="relative inline-block">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${accentColors[accentColor as keyof typeof accentColors] || accentColors.primary} flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
              <div className="text-4xl">{icon}</div>
            </div>
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500 pointer-events-none" aria-hidden="true" />
          </div>

          {/* Content */}
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-white">{title}</h3>
            <p className="text-gray-400 leading-relaxed">{description}</p>
          </div>

          {/* Arrow indicator */}
          <div className="flex items-center justify-end">
            <ArrowRight className="w-5 h-5 text-primary-400/50 group-hover:text-primary-400 group-hover:translate-x-1 transition-all duration-300" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }
);
FeatureCard.displayName = 'FeatureCard';

// ============================================
// STAT CARD - For dashboard statistics
// ============================================
interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { value: number; label: string; positive: boolean };
  accentColor?: string;
  className?: string;
  variant?: keyof typeof cardVariants;
  size?: keyof typeof cardSizes;
}

export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(
  (
    {
      label,
      value,
      icon,
      trend,
      accentColor = 'primary',
      className = '',
      variant = 'elevated',
      size = 'md',
    },
    ref
  ) => {
    const accentColors = {
      primary: 'text-primary-400 bg-primary-500/20 border-primary-500/30',
      cyan: 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30',
      violet: 'text-violet-400 bg-violet-500/20 border-violet-500/30',
      emerald: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
      amber: 'text-amber-400 bg-amber-500/20 border-amber-500/30',
      red: 'text-red-400 bg-red-500/20 border-red-500/30',
    };

    const colors = accentColors[accentColor as keyof typeof accentColors] || accentColors.primary;

    return (
      <div
        ref={ref}
        className={`
          rounded-2xl overflow-hidden
          ${cardVariants[variant]}
          ${cardSizes[size]}
          ${className}
        `}
      >
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{label}</p>
            <p className="text-3xl font-bold text-white tabular-nums">{value}</p>
            {trend && (
              <div className={`flex items-center gap-1.5 text-sm font-medium ${trend.positive ? 'text-emerald-400' : 'text-red-400'}`}>
                <span className="flex items-center gap-0.5">
                  {trend.positive ? '↗' : '↘'}
                  <span>{trend.value.toFixed(1)}%</span>
                </span>
                <span className="text-gray-500">{trend.label}</span>
              </div>
            )}
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors}`}>
            <div className="text-2xl">{icon}</div>
          </div>
        </div>
      </div>
    );
  }
);
StatCard.displayName = 'StatCard';

// ============================================
// RESULT CARD - For tool results
// ============================================
interface ResultCardProps {
  title: string;
  content: React.ReactNode;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
  status?: 'success' | 'warning' | 'error' | 'info';
  className?: string;
  variant?: keyof typeof cardVariants;
  size?: keyof typeof cardSizes;
}

export const ResultCard = forwardRef<HTMLDivElement, ResultCardProps>(
  (
    {
      title,
      content,
      actions,
      icon,
      status = 'success',
      className = '',
      variant = 'elevated',
      size = 'md',
    },
    ref
  ) => {
    const statusStyles = {
      success: 'border-emerald-500/30 bg-emerald-500/10',
      warning: 'border-amber-500/30 bg-amber-500/10',
      error: 'border-red-500/30 bg-red-500/10',
      info: 'border-primary-500/30 bg-primary-500/10',
    };

    const statusIcons = {
      success: <Check className="w-5 h-5 text-emerald-400" />,
      warning: <AlertTriangle className="w-5 h-5 text-amber-400" />,
      error: <XCircle className="w-5 h-5 text-red-400" />,
      info: <Info className="w-5 h-5 text-primary-400" />,
    };

    return (
      <div
        ref={ref}
        className={`
          rounded-2xl overflow-hidden
          ${cardVariants[variant]}
          ${statusStyles[status]}
          ${cardSizes[size]}
          ${className}
        `}
      >
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center">
            {icon || statusIcons[status]}
          </div>
          <div className="flex-1 min-w-0 space-y-2">
            <h4 className="font-semibold text-white">{title}</h4>
            <div className="text-gray-300">{content}</div>
            {actions && <div className="pt-2">{actions}</div>}
          </div>
        </div>
      </div>
    );
  }
);
ResultCard.displayName = 'ResultCard';

// Need to import icons for ResultCard
import { Check, AlertTriangle, XCircle, Info } from 'lucide-react';

// ============================================
// INTERACTIVE CARD - With click/hover states
// ============================================
interface InteractiveCardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: keyof typeof cardVariants;
  hoverEffect?: keyof typeof cardHoverEffects;
  size?: keyof typeof cardSizes;
  disabled?: boolean;
  loading?: boolean;
}

export const InteractiveCard = forwardRef<HTMLDivElement, InteractiveCardProps>(
  (
    {
      children,
      onClick,
      className = '',
      variant = 'interactive',
      hoverEffect = 'lift',
      size = 'md',
      disabled = false,
      loading = false,
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        onClick={disabled || loading ? undefined : onClick}
        className={`
          relative cursor-pointer select-none
          rounded-2xl overflow-hidden
          transition-all duration-300 ease-out
          ${cardVariants[variant]}
          ${!disabled && !loading ? cardHoverEffects[hoverEffect] : ''}
          ${cardSizes[size]}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${loading ? 'relative overflow-hidden' : ''}
          ${className}
        `}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick && !disabled ? 0 : undefined}
        onKeyDown={(e) => {
          if (onClick && !disabled && !loading && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onClick();
          }
        }}
      >
        {loading && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10" aria-hidden="true">
            <Loader2 className="w-8 h-8 text-primary-400 animate-spin" />
          </div>
        )}
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);
InteractiveCard.displayName = 'InteractiveCard';

import { Loader2 } from 'lucide-react';

export default ToolCard;