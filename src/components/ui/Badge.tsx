'use client';

import { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-gray-700 text-gray-200',
        primary: 'bg-amber-600/20 text-amber-400 border border-amber-600/50',
        secondary: 'bg-gray-600/50 text-gray-300',
        success: 'bg-green-600/20 text-green-400 border border-green-600/50',
        warning: 'bg-yellow-600/20 text-yellow-400 border border-yellow-600/50',
        danger: 'bg-red-600/20 text-red-400 border border-red-600/50',
        // Attribute colors
        strength: 'bg-red-600/20 text-red-400 border border-red-600/50',
        dexterity: 'bg-green-600/20 text-green-400 border border-green-600/50',
        intelligence: 'bg-blue-600/20 text-blue-400 border border-blue-600/50',
        // Damage types
        physical: 'bg-gray-500/20 text-gray-300 border border-gray-500/50',
        fire: 'bg-orange-600/20 text-orange-400 border border-orange-600/50',
        cold: 'bg-cyan-600/20 text-cyan-400 border border-cyan-600/50',
        lightning: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50',
        chaos: 'bg-purple-600/20 text-purple-400 border border-purple-600/50',
        // Budget tiers
        starter: 'bg-gray-600/30 text-gray-300',
        budget: 'bg-green-600/20 text-green-400',
        medium: 'bg-blue-600/20 text-blue-400',
        expensive: 'bg-purple-600/20 text-purple-400',
        mirror: 'bg-amber-600/20 text-amber-400',
      },
      size: {
        default: 'text-xs px-2.5 py-0.5',
        sm: 'text-[10px] px-2 py-0.5',
        lg: 'text-sm px-3 py-1',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
