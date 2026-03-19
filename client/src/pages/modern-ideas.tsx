import { useState } from "react";
import HeroInput from "@/components/HeroInput";
import ScoreBoard from "@/components/ScoreBoard";
import RationaleTabs from "@/components/RationaleTabs";
import ProgramCarousel from "@/components/ProgramCarousel";
import PrimaryCTA from "@/components/PrimaryCTA";
import BusinessPlanPanel from "@/components/BusinessPlanPanel";
import { JsonError } from "@/components/zspi/JsonError";
import { analyzeIdea, ZSPI } from "@/lib/api";

/**
 * 📄 한 화면에서 완료되는 ZINO‑SPI™ 분석 플로우
 *
 * 1. HeroInput – 사용자가 창업 아이디어(구어체 포함) 입력 → analyzeIdea() 호출
 * 2. 실시간 결과 패널
 *    ├─ 좌측 ½ : ScoreBoard (11축 점수)
 *    └─ 우측 ½ : RationaleTabs (Claude/GPT 근거 문장 · 레이더 차트)
 * 3. 하단 전역 : 프로그램 추천 캐러셀 + "전문가용 사업계획서 생성" CTA
 *
 * Tailwind 그리드 + 반응형
 *  • md 이상 → 2 칼럼 (1/2 | 1/2)
 *  • sm 이하 → 1 칼럼 스택
 */
export default function ModernIdeasPage() {
  const [result, setResult] = useState<ZSPI | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentIdea, setCurrentIdea] = useState<string>("");
  const [businessPlan, setBusinessPlan] = useState<any>(null);

  // 아이디어 제출 핸들러
  const onSubmit = async (idea: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setBusinessPlan(null);
    setCurrentIdea(idea);
    
    try {
      const data = await analyzeIdea(idea);
      setResult(data);
    } catch (err) {
      console.error("Analysis error:", err);
      setError(err instanceof Error ? err.message : "분석 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  // 사업계획서 생성 핸들러
  const handleBusinessPlanGenerated = (planData: any) => {
    setBusinessPlan(planData);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {/* 상단 헤더 */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">
            ZINO-SPI™ 11축 성공 예측 시스템
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            ZINO-SPI™ 프라임워크로 반짝 아이디어를 
            11축 성공 예측 지수와 전문 분석 리포트로 변환합니다
          </p>
        </div>

        {/* 입력 영역 */}
        <HeroInput onSubmit={onSubmit} loading={loading} />

        {/* 에러 표시 */}
        {error && (
          <div className="max-w-4xl mx-auto">
            <JsonError error={error} />
          </div>
        )}

        {/* 결과 패널 */}
        {result && (
          <section id="result-panel" className="max-w-6xl mx-auto space-y-8">
            <div className="grid md:grid-cols-[560px_1fr] gap-8">
              {/* 좌측 : 점수 보드 */}
              <ScoreBoard 
                scores={result.scores} 
                quantumValidation={result.quantum_validation}
              />

              {/* 우측 : 근거/레이더 탭 */}
              <RationaleTabs rationale={result.rationale} scores={result.scores} />
            </div>

            {/* 하단 : 추천 프로그램 + CTA */}
            <div className="space-y-6">
              <ProgramCarousel programs={result.programs} />
              <PrimaryCTA 
                result={result} 
                idea={currentIdea}
                onBusinessPlanGenerated={handleBusinessPlanGenerated}
              />
            </div>

            {/* 인라인 사업계획서 패널 */}
            {businessPlan && (
              <BusinessPlanPanel
                idea={currentIdea}
                scores={result.scores}
                planData={businessPlan}
                onDownloadPDF={() => {
                  console.log('PDF 다운로드 구현 예정');
                }}
              />
            )}
          </section>
        )}
      </div>
    </main>
  );
}