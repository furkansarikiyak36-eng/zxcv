'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  className?: string;
  'aria-label'?: string;
}

/** Minimal accessible range slider (native input, styled). */
export function Slider({ min = 0, max = 100, step = 1, value, onChange, className, ...rest }: SliderProps) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className={cn('w-full cursor-pointer accent-brand', className)}
      {...rest}
    />
  );
}
