"use client";
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Bot, BarChart3, Zap, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'Predictive Targeting',
    desc: 'Adaptive lookalikes and intent scoring improve conversion quality.',
  },
  {
    icon: BarChart3,
    title: 'Autonomous Optimization',
    desc: 'Budget, bids, and creatives self-tune across channels with guardrails.',
  },
  {
    icon: Zap,
    title: 'Real-time Insights',
    desc: 'Liveboards stream KPIs with explainability and anomaly alerts.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Controls',
    desc: 'SOC2, SSO, RBAC and data residency for regulated teams.',
  },
];

export function Features() {
  return (
    <section id="features" className="section py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl md:text-5xl font-semibold gradient-text">Ship smarter campaigns</h2>
        <p className="mt-4 text-white/70">AI copilots designed for performance marketers</p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((f, idx) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.08 }}
          >
            <Card className="h-full">
              <CardHeader className="flex items-center gap-4 text-left">
                <f.icon className="h-6 w-6 text-white" />
                <CardTitle>{f.title}</CardTitle>
              </CardHeader>
              <CardContent>{f.desc}</CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
