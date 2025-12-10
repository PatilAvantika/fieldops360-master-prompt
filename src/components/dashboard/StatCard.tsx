import React from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  suffix?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'accent' | 'earth';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  label,
  value,
  suffix,
  trend,
  variant = 'default',
  className,
}) => {
  const variants = {
    default: 'bg-card',
    primary: 'gradient-nature text-primary-foreground',
    accent: 'bg-sunshine/10 border-sunshine/30',
    earth: 'bg-earth/10 border-earth/30',
  };

  return (
    <Card 
      className={cn(
        "p-4 transition-all duration-300 hover:shadow-elevated",
        variants[variant],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center",
          variant === 'primary' 
            ? 'bg-primary-foreground/20' 
            : 'bg-primary/10'
        )}>
          <div className={variant === 'primary' ? 'text-primary-foreground' : 'text-primary'}>
            {icon}
          </div>
        </div>
        {trend && (
          <div className={cn(
            "text-xs font-semibold px-2 py-0.5 rounded-full",
            trend.isPositive 
              ? "bg-primary/10 text-primary" 
              : "bg-destructive/10 text-destructive"
          )}>
            {trend.isPositive ? '+' : ''}{trend.value}%
          </div>
        )}
      </div>
      <div className="mt-3">
        <p className={cn(
          "text-xs font-medium mb-1",
          variant === 'primary' ? 'text-primary-foreground/70' : 'text-muted-foreground'
        )}>
          {label}
        </p>
        <p className={cn(
          "text-2xl font-bold",
          variant === 'primary' ? 'text-primary-foreground' : 'text-foreground'
        )}>
          {value}
          {suffix && (
            <span className={cn(
              "text-sm font-medium ml-1",
              variant === 'primary' ? 'text-primary-foreground/70' : 'text-muted-foreground'
            )}>
              {suffix}
            </span>
          )}
        </p>
      </div>
    </Card>
  );
};
