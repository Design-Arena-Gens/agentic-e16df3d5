import { Card, CardContent } from '@/components/ui/card';

const items = [
  {
    quote: 'We replaced three tools. Aperture increased qualified pipeline by 38% in two months.',
    author: 'VP Marketing, Series B SaaS',
  },
  {
    quote: 'The insights are shockingly actionable. Our CAC dropped 29% without extra headcount.',
    author: 'Growth Lead, Enterprise Fintech',
  },
  {
    quote: 'Feels like a marketing brain that never sleeps. The best part is the calm UI.',
    author: 'CMO, Global Security Vendor',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl md:text-5xl font-semibold gradient-text">Loved by modern GTM teams</h2>
        <p className="mt-4 text-white/70">Outcomes, not vanity metrics</p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((t) => (
          <Card key={t.author} className="h-full">
            <CardContent>
              <p className="text-white/90">?{t.quote}?</p>
              <p className="mt-4 text-xs uppercase tracking-wide text-white/60">{t.author}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
