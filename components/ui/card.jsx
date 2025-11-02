import { cn } from '@/lib/utils';

export function Card({ className, children }) {
  return <div className={cn('glass rounded-2xl p-6', className)}>{children}</div>;
}

export function CardHeader({ className, children }) {
  return <div className={cn('mb-4', className)}>{children}</div>;
}

export function CardTitle({ className, children }) {
  return <h3 className={cn('text-lg font-semibold gradient-text', className)}>{children}</h3>;
}

export function CardContent({ className, children }) {
  return <div className={cn('text-sm text-white/70', className)}>{children}</div>;
}
