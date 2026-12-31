import { PROPERTY_STATUS_LABELS, type PropertyStatus } from '@/types/property';

const STATUS_STYLE_MAP: Record<PropertyStatus, string> = {
  AVAILABLE: 'bg-[#F5C400] text-[#2b304e]',
  UNDER_OFFER: 'bg-[#FEF8DB] text-[#2b304e] ring-1 ring-[#F5C400]/60',
  SOLD: 'bg-zinc-100 text-zinc-700 ring-1 ring-zinc-300',
  RENTED: 'bg-zinc-100 text-zinc-700 ring-1 ring-zinc-300',
};

export interface StatusBadgeProps {
  status: PropertyStatus;
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em] shadow-sm ${STATUS_STYLE_MAP[status]} ${className}`}
    >
      {PROPERTY_STATUS_LABELS[status]}
    </span>
  );
}
