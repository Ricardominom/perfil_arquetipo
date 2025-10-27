import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface PerceptionData {
  [platform: string]: {
    X: number;
    Y: number;
  };
}

interface PerceptionChartProps {
  data: PerceptionData;
  averageX: number;
  averageY: number;
}

export function PerceptionChart({ data, averageX, averageY }: PerceptionChartProps) {
  const platforms = Object.keys(data);
  
  const chartData = {
    labels: platforms,
    datasets: [
      {
        label: 'Actividad (X)',
        data: platforms.map(platform => data[platform].X),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
      },
      {
        label: 'Agrado (Y)',
        data: platforms.map(platform => data[platform].Y),
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Percepción por Red Social',
      },
    },
    scales: {
      y: {
        min: -3,
        max: 3,
      },
    },
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <Line options={options} data={chartData} />
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">Promedio Actividad</p>
          <p className="text-2xl font-semibold text-gray-900">{averageX.toFixed(2)}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">Promedio Agrado</p>
          <p className="text-2xl font-semibold text-gray-900">{averageY.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}