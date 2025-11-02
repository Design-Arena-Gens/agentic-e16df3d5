"use client";
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const plans = [
  { name: 'Starter', price: 'Free', cta: 'Get started', features: ['1 workspace', 'Email support', 'Basic analytics'] },
  { name: 'Growth', price: '$49/mo', cta: 'Start trial', features: ['Unlimited workspaces', 'Priority support', 'Advanced analytics'] },
  { name: 'Enterprise', price: 'Contact', cta: 'Talk to sales', features: ['SSO/SCIM', 'RBAC', 'SLA'] },
];

export function Pricing() {
  return (
    <section id="pricing" className="section py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl md:text-5xl font-semibold gradient-text">Simple, scalable pricing</h2>
        <p className="mt-4 text-white/70">Start free. Scale when you?re ready.</p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p, idx) => (
          <Card key={p.name} className={`h-full ${idx === 1 ? 'border-white/20 bg-white/10' : ''}`}>
            <CardHeader>
              <CardTitle>{p.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold">{p.price}</div>
              <ul className="mt-4 space-y-2 text-white/70">
                {p.features.map((f) => (
                  <li key={f}>? {f}</li>
                ))}
              </ul>
              <Button className="mt-6 w-full" variant={idx === 1 ? 'default' : 'ghost'}>
                {p.cta}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
