"use client";
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement,
  Tooltip,
} from 'chart.js';
import { Card } from '@/components/ui/card';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, ArcElement, Tooltip);

function lineData() {
  return {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'CTR %',
        data: [1.2, 1.8, 2.4, 2.1, 2.9, 3.4, 3.9],
        borderColor: 'rgba(255,255,255,0.9)',
        backgroundColor: 'rgba(255,255,255,0.2)',
        tension: 0.35,
        pointRadius: 0,
        fill: true,
      },
    ],
  };
}

const lineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { enabled: true } },
  scales: {
    x: { ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.06)' } },
    y: { ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.06)' } },
  },
};

function doughnutData() {
  return {
    labels: ['Paid Social', 'Search', 'Email', 'Other'],
    datasets: [
      {
        label: 'Spend',
        data: [45, 30, 15, 10],
        backgroundColor: ['#fff', 'rgba(255,255,255,0.8)', 'rgba(255,255,255,0.6)', 'rgba(255,255,255,0.4)'],
        borderWidth: 0,
      },
    ],
  };
}

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  cutout: '70%',
};

export function Charts() {
  return (
    <section id="stats" className="section py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl md:text-5xl font-semibold gradient-text">Performance you can feel</h2>
        <p className="mt-4 text-white/70">Transparent metrics, animated for clarity</p>
      </div>
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-2 h-72 p-4">
          <div className="h-full">
            <Line data={lineData()} options={lineOptions} />
          </div>
        </Card>
        <Card className="h-72 p-4 flex flex-col items-center justify-center text-center">
          <div className="h-40 w-40">
            <Doughnut data={doughnutData()} options={doughnutOptions} />
          </div>
          <div className="mt-4 text-sm text-white/70">
            Spend allocation by channel (30d)
          </div>
        </Card>
      </div>
    </section>
  );
}
