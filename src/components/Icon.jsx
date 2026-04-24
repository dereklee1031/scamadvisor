import React from 'react';
import {
  GraduationCap,
  Briefcase,
  Home,
  ShieldCheck,
  Zap,
  Heart,
  TrendingDown,
  Shuffle,
} from 'lucide-react';

const MAP = {
  GraduationCap,
  Briefcase,
  Home,
  ShieldCheck,
  Zap,
  Heart,
  TrendingDown,
  Shuffle,
};

export default function Icon({ name, size = 24, color = 'currentColor', strokeWidth = 1.75 }) {
  const Component = MAP[name];
  if (!Component) return null;
  return <Component size={size} color={color} strokeWidth={strokeWidth} />;
}
