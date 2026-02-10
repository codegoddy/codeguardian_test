import type { FoodIconType } from '../types';

interface FoodIconProps {
  type: FoodIconType;
  size?: number;
  className?: string;
  freshness?: 'fresh' | 'warning' | 'expired';
}

const freshnessColors = {
  fresh: '#10b981', // emerald-500
  warning: '#f59e0b', // amber-500
  expired: '#ef4444', // red-500
};

export function FoodIcon({ type, size = 48, className = '', freshness = 'fresh' }: FoodIconProps) {
  const color = freshnessColors[freshness];

  const icons: Record<FoodIconType, React.ReactElement> = {
    apple: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <ellipse cx="32" cy="36" rx="22" ry="24" fill={color} opacity="0.9" />
        <ellipse cx="32" cy="36" rx="18" ry="20" fill={color} />
        <path d="M32 12 Q38 8 40 14 Q38 18 32 16" fill="#8B4513" />
        <ellipse cx="38" cy="14" rx="8" ry="4" fill="#228B22" transform="rotate(30 38 14)" />
      </svg>
    ),
    banana: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M12 48 Q20 20 48 12 Q52 12 50 16 Q42 36 16 52 Q12 54 12 48" fill={color} />
        <path d="M48 12 L52 8 L54 14 Z" fill="#8B4513" />
        <path d="M14 50 Q30 40 46 20" stroke={freshness === 'fresh' ? '#fbbf24' : color} strokeWidth="2" fill="none" opacity="0.5" />
      </svg>
    ),
    carrot: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M28 20 Q32 40 44 56 L36 58 Q24 42 20 22 Z" fill={color} />
        <path d="M24 20 L18 8 M28 18 L28 4 M32 20 L38 8" stroke="#228B22" strokeWidth="3" fill="none" />
        <path d="M28 30 L36 32 M30 40 L38 42 M34 48 L40 50" stroke="#f97316" strokeWidth="2" opacity="0.5" />
      </svg>
    ),
    broccoli: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <rect x="26" y="40" width="12" height="16" fill="#90EE90" />
        <circle cx="20" cy="32" r="12" fill={color} />
        <circle cx="32" cy="24" r="14" fill={color} />
        <circle cx="44" cy="32" r="12" fill={color} />
        <circle cx="26" cy="36" r="8" fill={color} />
        <circle cx="38" cy="36" r="8" fill={color} />
      </svg>
    ),
    milk: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <rect x="20" y="12" width="24" height="8" fill="#e5e7eb" />
        <path d="M20 20 L16 56 L48 56 L44 20 Z" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1" />
        <path d="M24 24 L26 52 M32 24 L32 52 M40 24 L38 52" stroke={color} strokeWidth="2" opacity="0.3" />
        <text x="32" y="44" textAnchor="middle" fill={color} fontSize="10" fontWeight="bold">MILK</text>
      </svg>
    ),
    cheese: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M8 24 L32 8 L56 24 L56 56 L8 56 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
        <circle cx="20" cy="36" r="4" fill="#f59e0b" opacity="0.5" />
        <circle cx="40" cy="44" r="3" fill="#f59e0b" opacity="0.5" />
        <circle cx="32" cy="32" r="2" fill="#f59e0b" opacity="0.5" />
        <path d="M8 24 L56 24" stroke="#f59e0b" strokeWidth="2" />
      </svg>
    ),
    egg: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <ellipse cx="32" cy="36" rx="18" ry="22" fill="#fef3c7" stroke="#fde68a" strokeWidth="2" />
        <ellipse cx="32" cy="36" rx="8" ry="10" fill={color} opacity="0.8" />
      </svg>
    ),
    yogurt: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M20 16 L16 52 L48 52 L44 16 Z" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1" />
        <ellipse cx="32" cy="16" rx="14" ry="4" fill="#e5e7eb" />
        <path d="M24 28 Q32 32 40 28" stroke={color} strokeWidth="2" fill="none" opacity="0.5" />
        <circle cx="28" cy="40" r="3" fill="#f472b6" opacity="0.6" />
        <circle cx="36" cy="38" r="2" fill="#a78bfa" opacity="0.6" />
      </svg>
    ),
    chicken: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <ellipse cx="32" cy="36" rx="20" ry="16" fill={color} />
        <circle cx="48" cy="28" r="8" fill={color} />
        <circle cx="50" cy="26" r="2" fill="#1f2937" />
        <path d="M56 24 L60 20 M56 28 L62 28" stroke="#f59e0b" strokeWidth="2" />
        <path d="M18 36 L12 44 M46 48 L44 56" stroke={color} strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
    beef: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M12 24 Q32 12 52 24 Q56 36 48 48 Q32 56 16 48 Q8 36 12 24" fill={color} />
        <path d="M20 32 Q32 28 44 32" stroke="#7f1d1d" strokeWidth="2" fill="none" opacity="0.4" />
        <path d="M24 40 Q32 38 40 40" stroke="#7f1d1d" strokeWidth="2" fill="none" opacity="0.4" />
        <circle cx="16" cy="28" r="3" fill="#f3f4f6" opacity="0.5" />
        <circle cx="48" cy="32" r="2" fill="#f3f4f6" opacity="0.5" />
      </svg>
    ),
    fish: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <ellipse cx="32" cy="32" rx="20" ry="12" fill={color} />
        <path d="M12 32 L4 20 L4 44 Z" fill={color} />
        <circle cx="44" cy="28" r="3" fill="#1f2937" />
        <path d="M48 32 L56 28 M48 32 L56 36" stroke={color} strokeWidth="2" />
        <path d="M28 20 L32 12 L36 20" fill={color} />
      </svg>
    ),
    shrimp: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M16 48 Q20 32 36 28 Q48 24 52 16 Q56 24 48 32 Q40 40 24 44 Q20 48 16 48" fill={color} />
        <circle cx="52" cy="16" r="4" fill={color} />
        <circle cx="54" cy="14" r="1.5" fill="#1f2937" />
        <path d="M20 36 L16 40 M28 32 L24 36 M36 28 L32 32" stroke="#f97316" strokeWidth="2" />
      </svg>
    ),
    bread: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M12 32 Q32 8 52 32 L52 48 Q32 44 12 48 Z" fill={color} />
        <path d="M12 32 Q32 8 52 32" fill="#fcd34d" stroke="#f59e0b" strokeWidth="2" />
        <path d="M20 28 Q32 20 44 28" stroke="#f59e0b" strokeWidth="1" fill="none" opacity="0.5" />
        <path d="M18 36 L20 44 M32 34 L32 44 M46 36 L44 44" stroke={freshness === 'fresh' ? '#d97706' : color} strokeWidth="2" opacity="0.4" />
      </svg>
    ),
    pasta: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <ellipse cx="32" cy="48" rx="16" ry="6" fill="#fef3c7" stroke={color} strokeWidth="2" />
        <path d="M20 48 Q24 32 28 20 M32 48 Q34 30 36 16 M44 48 Q42 32 40 22" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M24 44 Q28 36 32 44 M36 42 Q38 36 40 42" stroke={color} strokeWidth="2" fill="none" />
      </svg>
    ),
    rice: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M16 48 Q32 40 48 48 L44 56 L20 56 Z" fill="#fef3c7" stroke={color} strokeWidth="1" />
        <circle cx="24" cy="46" r="1.5" fill={color} opacity="0.6" />
        <circle cx="32" cy="44" r="1.5" fill={color} opacity="0.6" />
        <circle cx="40" cy="46" r="1.5" fill={color} opacity="0.6" />
        <circle cx="28" cy="48" r="1" fill={color} opacity="0.6" />
        <circle cx="36" cy="48" r="1" fill={color} opacity="0.6" />
      </svg>
    ),
    cereal: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <rect x="16" y="16" width="32" height="40" rx="2" fill={color} opacity="0.2" />
        <rect x="20" y="20" width="24" height="32" fill="#fef3c7" />
        <circle cx="26" cy="28" r="3" fill={color} />
        <circle cx="34" cy="32" r="3" fill={color} />
        <circle cx="30" cy="40" r="3" fill={color} />
        <circle cx="38" cy="44" r="3" fill={color} />
        <circle cx="26" cy="48" r="3" fill={color} />
      </svg>
    ),
    can: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <rect x="20" y="12" width="24" height="40" rx="2" fill={color} opacity="0.3" />
        <ellipse cx="32" cy="12" rx="12" ry="4" fill={color} opacity="0.5" />
        <ellipse cx="32" cy="52" rx="12" ry="4" fill={color} />
        <rect x="22" y="16" width="20" height="32" fill={color} opacity="0.2" />
        <text x="32" y="36" textAnchor="middle" fill={color} fontSize="8" fontWeight="bold">CAN</text>
      </svg>
    ),
    frozen: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <rect x="16" y="16" width="32" height="32" rx="4" fill="#e0f2fe" stroke={color} strokeWidth="2" />
        <path d="M32 16 L32 48 M16 32 L48 32 M20 20 L44 44 M44 20 L20 44" stroke={color} strokeWidth="1.5" opacity="0.5" />
        <text x="32" y="36" textAnchor="middle" fill={color} fontSize="8" fontWeight="bold">°F</text>
      </svg>
    ),
    juice: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M20 12 L18 56 L46 56 L44 12 Z" fill={color} opacity="0.3" />
        <path d="M22 20 L24 48 L40 48 L42 20 Z" fill={color} opacity="0.6" />
        <ellipse cx="32" cy="12" rx="12" ry="3" fill="#fef3c7" />
        <circle cx="28" cy="32" r="2" fill="#fef3c7" opacity="0.8" />
        <circle cx="36" cy="36" r="1.5" fill="#fef3c7" opacity="0.8" />
      </svg>
    ),
    coffee: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M16 20 L18 48 Q18 52 22 52 L38 52 Q42 52 42 48 L44 20 Z" fill={color} opacity="0.3" />
        <path d="M42 24 Q52 24 52 32 Q52 40 42 40" fill="none" stroke={color} strokeWidth="3" />
        <path d="M24 16 Q28 12 32 16 Q36 12 40 16" stroke={color} strokeWidth="2" fill="none" opacity="0.6" />
        <ellipse cx="26" cy="14" rx="2" ry="1" fill="#9ca3af" opacity="0.5" />
        <ellipse cx="34" cy="12" rx="2" ry="1" fill="#9ca3af" opacity="0.5" />
      </svg>
    ),
    snack: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <rect x="12" y="20" width="40" height="28" rx="4" fill={color} opacity="0.3" />
        <path d="M12 24 L52 24" stroke={color} strokeWidth="1" opacity="0.5" />
        <circle cx="24" cy="36" r="4" fill={color} />
        <circle cx="36" cy="32" r="3" fill={color} />
        <circle cx="32" cy="42" r="2.5" fill={color} />
        <circle cx="44" cy="38" r="2" fill={color} />
      </svg>
    ),
    oil: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M24 16 L20 52 Q20 56 24 56 L40 56 Q44 56 44 52 L40 16 Z" fill={color} opacity="0.3" />
        <path d="M26 24 L28 48 L36 48 L38 24 Z" fill={color} opacity="0.5" />
        <ellipse cx="32" cy="24" rx="6" ry="2" fill={color} />
        <path d="M28 32 L30 44 M34 30 L32 42" stroke={color} strokeWidth="1" opacity="0.7" />
      </svg>
    ),
    sauce: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <path d="M22 16 L20 48 Q20 52 24 52 L40 52 Q44 52 44 48 L42 16 Z" fill={color} opacity="0.3" />
        <ellipse cx="32" cy="16" rx="10" ry="3" fill={color} />
        <path d="M26 28 Q32 24 38 28 Q36 36 32 38 Q28 36 26 28" fill={color} opacity="0.6" />
        <path d="M28 40 L30 46 M34 40 L36 46" stroke={color} strokeWidth="2" />
      </svg>
    ),
    generic: (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className}>
        <rect x="16" y="16" width="32" height="32" rx="8" fill={color} opacity="0.2" />
        <rect x="20" y="20" width="24" height="24" rx="6" fill={color} opacity="0.4" />
        <circle cx="32" cy="32" r="6" fill={color} />
      </svg>
    ),
  };

  return icons[type] || icons.generic;
}

export function getCategoryIcon(category: string): FoodIconType {
  const categoryMap: Record<string, FoodIconType> = {
    produce: 'apple',
    dairy: 'milk',
    meat: 'chicken',
    seafood: 'fish',
    grains: 'rice',
    canned: 'can',
    frozen: 'frozen',
    beverages: 'juice',
    snacks: 'snack',
    condiments: 'sauce',
    bakery: 'bread',
    other: 'generic',
  };
  return categoryMap[category] || 'generic';
}
