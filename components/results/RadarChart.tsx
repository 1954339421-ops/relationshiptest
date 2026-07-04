"use client";

import { motion } from "framer-motion";
import {
  Radar,
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { DimensionScores } from "@/types";

interface RadarChartProps {
  scores: DimensionScores;
}

export function RadarChartView({ scores }: RadarChartProps) {
  const data = [
    { dimension: "主动性", score: scores.initiative, fullMark: 5 },
    { dimension: "表达方式", score: scores.expression, fullMark: 5 },
    { dimension: "关系节奏", score: scores.rhythm, fullMark: 5 },
    { dimension: "回忆收藏", score: scores.memory, fullMark: 5 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="w-full max-w-sm mx-auto h-72 sm:h-80"
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadar data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#E8D5D5" strokeWidth={1} />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fill: "#5E4B4B", fontSize: 13, fontWeight: 500 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 5]}
            tick={{ fill: "#8B7B7B", fontSize: 10 }}
            tickCount={6}
            stroke="transparent"
          />
          <Radar
            name="你的分数"
            dataKey="score"
            stroke="#F6A8B8"
            fill="#F6A8B8"
            fillOpacity={0.3}
            strokeWidth={2.5}
            animationBegin={300}
            animationDuration={1000}
          />
        </RechartsRadar>
      </ResponsiveContainer>
    </motion.div>
  );
}
