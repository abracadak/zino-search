import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, ArrowRight } from "lucide-react";

interface BusinessPlanPanelProps {
  idea: string;
  scores: Record<string, number>;
  planData: any;
  onDownloadPDF?: () => void;
}

export default function BusinessPlanPanel({ idea, scores, planData, onDownloadPDF }: BusinessPlanPanelProps) {
  if (!planData) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Badge className="bg-green-600 text-white">AI 생성 완료</Badge>
        <h2 className="text-2xl font-bold text-gray-900">사업계획서</h2>
      </div>

      {/* Executive Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-blue-600">Executive Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-gray-700 leading-relaxed">{planData.executiveSummary}</p>
          </div>
        </CardContent>
      </Card>

      {/* 투자 포인트 */}
      {planData.investmentPoints && (
        <Card>
          <CardHeader>
            <CardTitle className="text-green-600">투자 포인트</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {planData.investmentPoints.map((point: string, i: number) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">{point}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* 시장 분석 & 재무 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-lg">시장 분석</CardTitle></CardHeader>
          <CardContent>
            <p className="text-gray-600">{planData.marketAnalysis}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-lg">재무 전망</CardTitle></CardHeader>
          <CardContent>
            <p className="text-gray-600">{planData.financialProjection}</p>
          </CardContent>
        </Card>
      </div>

      {/* 리스크 */}
      {planData.risks && (
        <Card>
          <CardHeader><CardTitle className="text-orange-600">리스크 분석</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {planData.risks.map((risk: string, i: number) => (
                <div key={i} className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">{risk}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* 다음 단계 */}
      {planData.nextSteps && (
        <Card>
          <CardHeader><CardTitle className="text-purple-600">실행 로드맵</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {planData.nextSteps.map((step: string, i: number) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-gray-700">{step}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
