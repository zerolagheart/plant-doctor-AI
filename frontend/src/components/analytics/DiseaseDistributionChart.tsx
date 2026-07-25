import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import { Card } from '../common/Card';

interface DiseaseDistributionChartProps {
  data: { name: string; count: number; color: string }[];
}

export const DiseaseDistributionChart: React.FC<DiseaseDistributionChartProps> = ({ data }) => {
  return (
    <Card className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Pathology Breakdown Distribution
        </h3>
        <p className="text-xs text-slate-500">Most frequent plant disease classifications detected</p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={4}
              dataKey="count"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#1e293b',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '12px',
              }}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
