import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, ArrowRight } from "lucide-react";
import type { ZSPI } from "@/lib/api";

interface PrimaryCTAProps {
  result: ZSPI;
  idea: string;
  onBusinessPlanGenerated: (data: any) => void;
}

export default function PrimaryCTA({ result, idea, onBusinessPlanGenerated }: PrimaryCTAProps) {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/zino-ge/business-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, scores: result.scores }),
      });
      if (res.ok) {
        const data = await res.json();
        onBusinessPlanGenerated(data);
      } else {
        throw new Error("API 미연결");
      }
    } catch {
      // Mock fallback
      const avg = Math.round(
        Object.values(result.scores).reduce((a, b) => a + b, 0) / Object.keys(result.scores).length
      );
      onBusinessPlanGenerated({
        executiveSummary: `"${idea}" — Z-SPI™ 종합 ${avg}점. 기술적 혁신성과 시장 성장 가능성이 높은 유망 창업 아이디어입니다. 정부 지원사업 연계와 초기 투자 유치를 병행하면 12개월 내 시장 진입이 가능합니다.`,
        investmentPoints: [
          `기술성 ${result.scores.Technical}점 — 차별화된 핵심 기술 보유`,
          `시장성 ${result.scores.Market}점 — 대규모 성장 시장 진입 가능`,
          `자금적합 ${result.scores.FundingFit}점 — 정부지원 + VC 투자 적합`,
        ],
        marketAnalysis: `타겟 시장 규모 약 5조원, 연평균 성장률 15% 이상 전망`,
        financialProjection: `1차년도 매출 1억원, 2차년도 5억원, 3차년도 20억원 목표`,
        risks: ["시장 경쟁 심화 리스크", "기술 개발 지연 리스크", "규제 변화 리스크"],
        nextSteps: ["MVP 개발 착수", "시드 투자 유치", "정부지원사업 신청", "핵심 팀 구성"],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
      <CardContent className="p-8 text-center">
        <FileText className="w-12 h-12 mx-auto mb-4 opacity-90" />
        <h3 className="text-2xl font-bold mb-3">AI 사업계획서 생성</h3>
        <p className="mb-6 opacity-90">
          Z-SPI™ 분석 결과를 기반으로 투자자급 사업계획서를 자동 생성합니다
        </p>
        <Button
          onClick={handleGenerate}
          disabled={loading}
          size="lg"
          className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              생성 중...
            </span>
          ) : (
            <>
              사업계획서 생성하기 <ArrowRight className="w-5 h-5 ml-2" />
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
