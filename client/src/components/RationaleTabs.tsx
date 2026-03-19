import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

interface RationaleTabsProps {
  rationale: Record<string, string>;
  scores: Record<string, number>;
}

const AXIS_LABELS: Record<string, string> = {
  Technical: "기술성", Market: "시장성", Global: "글로벌", Moat: "경쟁지위",
  UnitEconomics: "단위경제", Regulatory: "규제환경", ESG: "ESG",
  UserAdoption: "사용자채택", Versatility: "범용성", FundingFit: "자금적합", Ecosystem: "생태계",
};

export default function RationaleTabs({ rationale, scores }: RationaleTabsProps) {
  const entries = Object.entries(rationale);
  const topKeys = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([k]) => k);

  return (
    <Card>
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-2 m-2">
          <TabsTrigger value="all">전체 근거</TabsTrigger>
          <TabsTrigger value="top3">상위 3축</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <CardContent className="space-y-4 pt-4">
            {entries.map(([key, text]) => (
              <div key={key} className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-800">
                    {AXIS_LABELS[key] || key}
                  </span>
                  <span className="text-sm font-bold text-blue-600">{scores[key]}점</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </CardContent>
        </TabsContent>
        <TabsContent value="top3">
          <CardContent className="space-y-4 pt-4">
            {entries
              .filter(([key]) => topKeys.includes(key))
              .map(([key, text]) => (
                <div key={key} className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-blue-800">
                      ⭐ {AXIS_LABELS[key] || key}
                    </span>
                    <span className="text-sm font-bold text-blue-600">{scores[key]}점</span>
                  </div>
                  <p className="text-sm text-blue-700 leading-relaxed">{text}</p>
                </div>
              ))}
          </CardContent>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
