import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ScoreBoardProps {
  scores: Record<string, number>;
  quantumValidation?: {
    svi: number;
    p_alpha: number;
    data_provenance: number;
    expert_validation: number;
    is_valid: boolean;
  };
}

const AXIS_LABELS: Record<string, string> = {
  Technical: "기술성",
  Market: "시장성",
  Global: "글로벌",
  Moat: "경쟁지위",
  UnitEconomics: "단위경제",
  Regulatory: "규제환경",
  ESG: "ESG",
  UserAdoption: "사용자채택",
  Versatility: "범용성",
  FundingFit: "자금적합",
  Ecosystem: "생태계",
};

const AXIS_COLORS: Record<string, string> = {
  Technical: "bg-red-500",
  Market: "bg-green-500",
  Global: "bg-blue-500",
  Moat: "bg-purple-500",
  UnitEconomics: "bg-orange-500",
  Regulatory: "bg-yellow-500",
  ESG: "bg-teal-500",
  UserAdoption: "bg-pink-500",
  Versatility: "bg-indigo-500",
  FundingFit: "bg-amber-500",
  Ecosystem: "bg-cyan-500",
};

export default function ScoreBoard({ scores, quantumValidation }: ScoreBoardProps) {
  const avg = Math.round(
    Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length
  );

  return (
    <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-purple-600 text-sm font-bold mb-2">
          Z-SPI™ 성공 예측 지수
        </CardTitle>
        <div className="text-5xl font-bold text-purple-700">{avg}</div>
        <div className="text-sm text-gray-600">종합 점수 (100점 만점)</div>
        {quantumValidation && (
          <div className="mt-2 text-xs text-gray-500">
            SVI {quantumValidation.svi.toFixed(1)} | pα {quantumValidation.p_alpha.toFixed(4)}
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {Object.entries(scores).map(([key, value]) => (
          <div key={key} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">
                {AXIS_LABELS[key] || key}
              </span>
              <span className="text-sm font-bold text-gray-900">{value}점</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${AXIS_COLORS[key] || "bg-blue-500"} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
