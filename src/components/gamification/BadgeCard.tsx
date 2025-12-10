import React from 'react';
import { Badge as BadgeType } from '@/types';
import { cn } from '@/lib/utils';
import { Lock } from 'lucide-react';

interface BadgeCardProps {
  badge: BadgeType;
  isUnlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const tierColors = {
  bronze: 'from-amber-600 to-amber-800',
  silver: 'from-slate-300 to-slate-500',
  gold: 'from-yellow-400 to-amber-500',
  platinum: 'from-cyan-300 to-blue-500',
};

const tierGlow = {
  bronze: 'shadow-amber-500/30',
  silver: 'shadow-slate-400/30',
  gold: 'shadow-yellow-500/40',
  platinum: 'shadow-cyan-400/50',
};

export const BadgeCard: React.FC<BadgeCardProps> = ({
  badge,
  isUnlocked,
  size = 'md',
  onClick,
}) => {
  const sizes = {
    sm: 'w-16 h-16',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
  };

  const iconSizes = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-5xl',
  };

  return (
    <div 
      className={cn(
        "flex flex-col items-center gap-2 transition-all duration-300",
        onClick && "cursor-pointer hover:scale-105",
        !isUnlocked && "opacity-60"
      )}
      onClick={onClick}
    >
      <div className={cn(
        "relative rounded-2xl flex items-center justify-center transition-all duration-300",
        sizes[size],
        isUnlocked 
          ? `bg-gradient-to-br ${tierColors[badge.tier]} shadow-lg ${tierGlow[badge.tier]}` 
          : "bg-muted border-2 border-dashed border-border"
      )}>
        {isUnlocked ? (
          <span className={cn("select-none", iconSizes[size])}>{badge.icon}</span>
        ) : (
          <Lock className={cn(
            "text-muted-foreground",
            size === 'sm' ? 'w-5 h-5' : size === 'md' ? 'w-6 h-6' : 'w-8 h-8'
          )} />
        )}
        
        {isUnlocked && (
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center border-2 border-card">
            <span className="text-[10px]">✓</span>
          </div>
        )}
      </div>
      
      <div className="text-center">
        <p className={cn(
          "font-semibold leading-tight",
          size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-base',
          isUnlocked ? 'text-foreground' : 'text-muted-foreground'
        )}>
          {badge.title}
        </p>
        {size !== 'sm' && (
          <p className="text-xs text-muted-foreground mt-0.5">
            {isUnlocked ? badge.description : badge.criteria}
          </p>
        )}
      </div>
    </div>
  );
};
