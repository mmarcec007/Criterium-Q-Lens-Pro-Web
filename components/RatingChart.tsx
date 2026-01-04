import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { AnalysisScores } from '../types';

interface RatingChartProps {
  scores: AnalysisScores;
}

const RatingChart: React.FC<RatingChartProps> = ({ scores }) => {
  const data = [
    { subject: 'Composition', A: scores.composition, fullMark: 100 },
    { subject: 'Lighting', A: scores.lighting, fullMark: 100 },
    { subject: 'Color', A: scores.color_grading, fullMark: 100 },
    { subject: 'Technical', A: scores.technical_execution, fullMark: 100 },
    { subject: 'Emotion', A: scores.emotional_impact, fullMark: 100 },
  ];

  return (
    <div className="w-full h-[300px] md:h-[350px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#52525b" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#e4e4e7', fontSize: 12, fontWeight: 500 }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Score"
            dataKey="A"
            stroke="#f59e0b"
            strokeWidth={3}
            fill="#f59e0b"
            fillOpacity={0.4}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', color: '#fff' }}
            itemStyle={{ color: '#f59e0b' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RatingChart;
