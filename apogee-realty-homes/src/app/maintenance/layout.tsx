import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: {
    absolute: 'Scheduled Maintenance | Apogee Realty Homes',
  },
  description:
    'Apogee Realty Homes is preparing our updated Nairobi property platform.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenanceLayout({ children }: { children: ReactNode }) {
  return children;
}
