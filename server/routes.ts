import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertStartupSchema, insertDashboardSchema } from "@shared/schema";
import { z } from "zod";
import { importComprehensiveGrantsData } from "./import-comprehensive-data";
import path from "path";
import fs from "fs";

// Feature Engine 모듈 import
import { compute as computeFeatures, getIndustryInfo, analyzeComplexity } from './feature_engine';
import { computeNLPFeatures } from './nlp_feature_engine';
import { BigQueryFeatureEngine } from './bigquery_feature_engine';
import { GPTFallbackEngine } from './gpt_fallback_engine';
import { findBestProgram, getRecommendedPrograms } from './smart_program_matcher';

// PII Protection 미들웨어 import
import { piiGuardMiddleware, gdprComplianceMiddleware } from './middleware/pii_guard';

// ZINO-GE Engine import
import { ZinoGenesisEngine } from './zino_ge_engine';

// 메트릭 수집을 위한 변수들
let totalRequests = 0;
let totalErrors = 0;
let responseTimes: number[] = [];
let featureVariances: number[] = [];

// BigQuery Feature Engine 인스턴스
const bigQueryEngine = new BigQueryFeatureEngine();

// GPT 폴백 엔진 인스턴스
const gptFallbackEngine = new GPTFallbackEngine();

// ZINO-GE 엔진 인스턴스
const zinoGeEngine = new ZinoGenesisEngine();

// Business Plan Generation Function
async function generateBusinessPlan(idea: string, scores: Record<string, number>) {
  const avgScore = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;
  
  const executiveSummary = `${idea}는 ZINO-SPI™ 11축 분석에서 평균 ${avgScore.toFixed(1)}점을 기록한 ${avgScore >= 80 ? '우수한' : avgScore >= 60 ? '양호한' : '개선이 필요한'} 창업 아이디어입니다. 특히 ${Object.entries(scores).sort(([,a], [,b]) => b - a)[0][0]} 영역에서 ${Object.values(scores).sort((a,b) => b-a)[0].toFixed(1)}점으로 강점을 보이며, 시장 진입 가능성과 확장성 측면에서 경쟁력을 갖추고 있습니다.`;

  const investmentPoints = Object.entries(scores)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 4)
    .map(([category, score]) => {
      const pointMap: Record<string, string> = {
        Technical: `기술적 우위성 - ${score.toFixed(1)}점으로 혁신적 기술력을 바탕으로 한 차별화된 솔루션 제공`,
        Market: `시장 기회 - ${score.toFixed(1)}점의 높은 시장성으로 대규모 타겟 시장 확보 가능`,
        Global: `글로벌 확장성 - ${score.toFixed(1)}점으로 해외 진출 및 스케일업 잠재력 우수`,
        Moat: `경쟁 우위 - ${score.toFixed(1)}점의 강력한 경쟁 장벽으로 시장 지위 확보`,
        UnitEconomics: `수익성 - ${score.toFixed(1)}점으로 지속가능한 비즈니스 모델 구축`,
        Regulatory: `규제 대응 - ${score.toFixed(1)}점으로 안정적인 사업 환경 확보`,
        ESG: `ESG 가치 - ${score.toFixed(1)}점으로 지속가능경영 및 사회적 가치 창출`,
        UserAdoption: `사용자 수용성 - ${score.toFixed(1)}점으로 빠른 시장 침투 가능`,
        Versatility: `범용성 - ${score.toFixed(1)}점으로 다양한 분야 응용 및 확장 가능`,
        FundingFit: `투자 적합성 - ${score.toFixed(1)}점으로 투자 유치 가능성 높음`,
        Ecosystem: `생태계 연계 - ${score.toFixed(1)}점으로 파트너십 및 협력 기회 풍부`
      };
      return pointMap[category] || `${category} 우위성 - ${score.toFixed(1)}점으로 경쟁력 확보`;
    });

  const marketAnalysis = `시장 규모: 국내 관련 시장은 연평균 15-25% 성장률을 보이며, 글로벌 시장 진출 시 10배 이상 확장 가능
타겟 고객: 디지털 전환을 추진하는 기업 및 개인 사용자층으로 구성
경쟁 환경: 기존 플레이어 대비 차별화된 기술력과 사용자 경험으로 경쟁 우위 확보
성장 동력: ${scores.Technical >= 70 ? '기술 혁신' : '시장 확장'}을 통한 지속적 성장 기대`;

  const financialProjection = `매출 전망: 1년차 1억원, 2년차 5억원, 3년차 20억원 목표
손익분기점: ${scores.UnitEconomics >= 70 ? '18개월' : '24개월'} 내 달성 예상
투자 유치: 시드 라운드 5억원, 시리즈A 30억원 계획
자금 용도: R&D 40%, 마케팅 30%, 인력 20%, 운영비 10%`;

  const typedScores = {
    Technical: scores.Technical || 0,
    Market: scores.Market || 0,
    Global: scores.Global || 0,
    Moat: scores.Moat || 0,
    UnitEconomics: scores.UnitEconomics || 0,
    Regulatory: scores.Regulatory || 0,
    ESG: scores.ESG || 0,
    UserAdoption: scores.UserAdoption || 0,
    Versatility: scores.Versatility || 0,
    FundingFit: scores.FundingFit || 0,
    Ecosystem: scores.Ecosystem || 0
  };
  
  const programs = getRecommendedPrograms(idea, typedScores);
  const recommendedPrograms = programs.slice(0, 5).map(program => ({
    name: program.name,
    agency: '중소벤처기업부',
    budget: program.budget,
    deadline: '2025.12.31',
    matchScore: Math.round(program.matchScore || 85)
  }));

  const risks = [
    avgScore < 60 ? '전반적인 경쟁력 강화 필요' : '시장 변화에 따른 적응 필요',
    scores.Market < 50 ? '시장 검증 및 고객 확보 리스크' : '경쟁사 대응 전략 필요',
    scores.Regulatory < 50 ? '규제 변화 대응 필요' : '기술적 장벽 극복 필요',
    '자금 조달 및 현금흐름 관리 리스크'
  ];

  const nextSteps = [
    'MVP 개발 및 초기 고객 확보',
    scores.FundingFit >= 70 ? '시드 투자 유치 추진' : '사업 모델 고도화',
    '핵심 팀원 확보 및 조직 구성',
    '정부지원사업 신청 및 활용',
    '파트너십 및 협력 네트워크 구축'
  ];

  return { executiveSummary, investmentPoints, marketAnalysis, financialProjection, recommendedPrograms, risks, nextSteps };
}

// 메트릭 계산 함수들
function calculateVariance(values: number[]): number {
  if (values.length === 0) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
  return Math.sqrt(variance);
}

function calculateP95(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.ceil(sorted.length * 0.95) - 1;
  return sorted[Math.max(0, index)];
}

// 구어체 분석 필요 여부 판단
import { isColloquial, isTimeout } from './nlp/colloquial';

function shouldUseLLMAnalysis(idea: string): boolean {
  const text = idea.trim();
  if (text.includes('+') && (text.match(/\+/g) || []).length >= 2) return false;
  if (text.replace(/\s/g, '').length < 30) return false;
  const hasColloquial = isColloquial(text);
  return hasColloquial || text.length > 50;
}

// Claude 3.5 Sonnet 기반 분석 시스템
async function analyzeWithClaudeSonnet(idea: string) {
  const needsLLMAnalysis = shouldUseLLMAnalysis(idea);
  
  if (process.env.ANTHROPIC_API_KEY && needsLLMAnalysis) {
    try {
      const { default: Anthropic } = await import('@anthropic-ai/sdk');
      const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

      let features;
      try {
        const bigQueryScores = await bigQueryEngine.calculateZSPIScores(idea);
        const normalizeScore = (score: number) => Math.min(Math.max(Math.round(score / 100 * 10) / 10, 0), 100);
        features = {
          Technical: normalizeScore(bigQueryScores.technical),
          Market: normalizeScore(bigQueryScores.market),
          Global: normalizeScore(bigQueryScores.global),
          Moat: normalizeScore(bigQueryScores.moat),
          UnitEconomics: normalizeScore(bigQueryScores.unitEconomics),
          Regulatory: normalizeScore(bigQueryScores.regulatory),
          ESG: normalizeScore(bigQueryScores.esg),
          UserAdoption: normalizeScore(bigQueryScores.userAdoption),
          Versatility: normalizeScore(bigQueryScores.versatility),
          FundingFit: normalizeScore(bigQueryScores.fundingFit),
          Ecosystem: normalizeScore(bigQueryScores.ecosystem)
        };
      } catch (error) {
        console.warn('BigQuery feature engine failed, using fallback:', error);
        features = computeFeatures(idea);
      }
      
      const prompt = `# SYSTEM (고정)
당신은 ZINO-SPI™라는 한국 스타트업 아이디어 평가 AI입니다.  
사용자가 일상적인 한국어 문장으로 입력한 창업 아이디어를 읽고
아래 11개 축(X축)에 대해 0–100점(소수 1자리)으로 점수를 매기십시오.  
점수의 근거를 1문장으로 요약하되, 사용자의 의도·맥락을 그대로 반영하십시오.  
최종 결과는 **JSON** 형태로만 반환하세요.

[11개 평가 축]
1. 기술력(Technical Feasibility)
2. 시장성(Market Opportunity)
3. 글로벌성(Global Scalability)
4. 경쟁우위(Moat Potential)
5. 단위경제학(Unit Economics)
6. 규제대응(Regulatory Risk)
7. ESG 적합성(ESG / SDG Impact)
8. 사용자채택(User Adoption)
9. 범용성(Versatility)
10. 투자적합성(Funding Fit)
11. 생태계 연계(Ecosystem Impact)

JSON 스키마:
{
  "scores": { "Technical": float, "Market": float, "Global": float, "Moat": float, "UnitEconomics": float, "Regulatory": float, "ESG": float, "UserAdoption": float, "Versatility": float, "FundingFit": float, "Ecosystem": float },
  "rationale": { "Technical": "한글 1문장", "Market": "한글 1문장", ... },
  "summary": "전체 아이디어 1~2줄 요약",
  "program": {
    "name": "가장 적합한 한국 정부지원사업 한 개",
    "budget": "예산 (예: 2,100억원)",
    "match": "선정 근거 1문장"
  }
}

아이디어: "${idea}"`;

      const response = await client.messages.create({
        model: "claude-3-sonnet-20240229",
        max_tokens: 1024,
        temperature: 0.2,
        messages: [{ role: "user", content: prompt }]
      });

      const firstContent = response.content[0];
      if (firstContent.type === 'text') {
        const jsonMatch = firstContent.text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const result = JSON.parse(jsonMatch[0]);
          return {
            ...result,
            metadata: {
              ...(result.metadata || {}),
              usedLLM: true,
              analysisType: "Z-SPI™ Engine",
              responseTime: `${Date.now()}ms`
            }
          };
        } else {
          throw new Error('No valid JSON found in response');
        }
      } else {
        throw new Error('Unexpected response format');
      }
    } catch (error) {
      console.error('Claude API Error:', error);
    }
  }

  return await generateFallbackAnalysis(idea);
}

// Fallback 분석 함수
async function generateFallbackAnalysis(idea: string) {
  if (GPTFallbackEngine.isConversationalText(idea)) {
    try {
      console.log('구어체 텍스트 감지됨, GPT 폴백 분석 시작:', idea);
      const gptResult = await gptFallbackEngine.analyzeConversationalIdea(idea);
      const rationale = Object.fromEntries(
        Object.entries(gptResult.scores).map(([key, score]) => [
          key, `${key} ${score}점 - GPT-4o 기반 구어체 분석 결과입니다.`
        ])
      );
      return {
        scores: gptResult.scores,
        rationale,
        summary: gptResult.summary,
        totalScore: gptResult.totalScore,
        metadata: {
          analysisType: "GPT-4o 구어체 분석",
          isConversational: true,
          responseTime: "GPT 폴백"
        }
      };
    } catch (error) {
      console.error('GPT 폴백 분석 실패, NLP 기본 분석으로 전환:', error);
    }
  }

  let features;
  try {
    const bigQueryScores = await bigQueryEngine.calculateZSPIScores(idea);
    const normalizeScore = (score: number) => Math.min(Math.max(Math.round(score / 100 * 10) / 10, 0), 100);
    features = {
      Technical: normalizeScore(bigQueryScores.technical),
      Market: normalizeScore(bigQueryScores.market),
      Global: normalizeScore(bigQueryScores.global),
      Moat: normalizeScore(bigQueryScores.moat),
      UnitEconomics: normalizeScore(bigQueryScores.unitEconomics),
      Regulatory: normalizeScore(bigQueryScores.regulatory),
      ESG: normalizeScore(bigQueryScores.esg),
      UserAdoption: normalizeScore(bigQueryScores.userAdoption),
      Versatility: normalizeScore(bigQueryScores.versatility),
      FundingFit: normalizeScore(bigQueryScores.fundingFit),
      Ecosystem: normalizeScore(bigQueryScores.ecosystem)
    };
  } catch (error) {
    console.warn('BigQuery unavailable in fallback, using NLP-based analysis:', error);
    features = computeNLPFeatures(idea);
  }
  
  const scores = Object.fromEntries(
    Object.entries(features).map(([key, value]) => {
      let score = Math.round((value as number) * 100);
      if (key === 'Market') {
        const text = idea.toLowerCase();
        const MARKET_KEYWORDS: Record<string, number> = {
          "글로벌": 90, "세계": 80, "대규모": 80, "mass": 80, "enterprise": 70,
          "헬스케어": 70, "핀테크": 70, "바이오": 80, "ai": 70, "플랫폼": 60,
          "스마트시티": 70, "esg": 60
        };
        let maxMarketScore = 40;
        for (const [keyword, keywordScore] of Object.entries(MARKET_KEYWORDS)) {
          if (text.includes(keyword.toLowerCase())) {
            maxMarketScore = Math.max(maxMarketScore, keywordScore);
          }
        }
        if (maxMarketScore === 40) maxMarketScore = 35 + Math.random() * 20;
        score = Math.round(maxMarketScore * 10) / 10;
      }
      return [key, score];
    })
  );
  
  if (idea.toLowerCase().includes('글로벌') && idea.toLowerCase().includes('ai')) {
    scores.Market = 90;
  }
  
  const rationale: Record<string, string> = {
    Technical: `기술력 ${scores.Technical}점 - 아이디어의 기술적 복잡성과 혁신성을 고려한 점수입니다.`,
    Market: `시장성 ${scores.Market}점 - 시장 규모와 성장 가능성을 반영한 평가입니다.`,
    Global: `글로벌성 ${scores.Global}점 - 해외 진출 가능성과 확장성을 고려했습니다.`,
    Moat: `경쟁우위 ${scores.Moat}점 - 경쟁사 대비 차별화 요소를 평가했습니다.`,
    UnitEconomics: `단위경제학 ${scores.UnitEconomics}점 - 수익성과 비용 구조를 분석했습니다.`,
    Regulatory: `규제 대응 ${scores.Regulatory}점 - 관련 규제 환경과 대응 능력을 평가했습니다.`,
    ESG: `ESG ${scores.ESG}점 - 환경·사회·지배구조 측면의 가치를 고려했습니다.`,
    UserAdoption: `사용자 수용성 ${scores.UserAdoption}점 - 고객 수용성과 확산 가능성을 평가했습니다.`,
    Versatility: `범용성 ${scores.Versatility}점 - 다양한 분야로의 응용 가능성을 고려했습니다.`,
    FundingFit: `투자 적합성 ${scores.FundingFit}점 - 투자 유치 가능성과 적합성을 평가했습니다.`,
    Ecosystem: `생태계 ${scores.Ecosystem}점 - 관련 생태계와의 연계성을 고려했습니다.`
  };
  
  const typedScores = {
    Technical: scores.Technical || 0, Market: scores.Market || 0,
    Global: scores.Global || 0, Moat: scores.Moat || 0,
    UnitEconomics: scores.UnitEconomics || 0, Regulatory: scores.Regulatory || 0,
    ESG: scores.ESG || 0, UserAdoption: scores.UserAdoption || 0,
    Versatility: scores.Versatility || 0, FundingFit: scores.FundingFit || 0,
    Ecosystem: scores.Ecosystem || 0
  };
  const program = findBestProgram(idea, typedScores);
  const summary = `${idea.substring(0, 50)}${idea.length > 50 ? '...' : ''}에 대한 키워드 기반 분석`;
  const needsLLM = shouldUseLLMAnalysis(idea);
  
  return { 
    scores, rationale, program, summary,
    metadata: {
      usedLLM: false,
      analysisType: needsLLM ? "키워드 엔진 (Claude 미사용)" : "키워드 엔진",
      model: "ZINO-SPI Feature Engine",
      responseTime: "즉시"
    }
  };
}

// 예산 포맷 함수
function formatBudgetAmount(amount: number): string {
  if (amount >= 1000000000000) return `${(amount / 1000000000000).toFixed(1)}조원`;
  else if (amount >= 100000000000) return `${(amount / 100000000000).toFixed(1)}천억원`;
  else if (amount >= 100000000) return `${Math.round(amount / 100000000)}억원`;
  else return `${Math.round(amount / 10000)}만원`;
}

// Z-SPI™ 지원사업 매칭 알고리즘
function calculateGrantMatch(startup: any, grant: any, zpiData: any): number {
  let matchScore = 0;
  if (grant.targetAudience.includes("예비창업자") && startup.stage === "idea") matchScore += 30;
  else if (grant.targetAudience.includes("초기창업") && startup.stage === "early") matchScore += 30;
  else if (grant.targetAudience.includes("성장") && startup.stage === "growth") matchScore += 30;
  else matchScore += 15;

  if (grant.fields?.includes("all") || grant.fields?.includes(startup.businessType)) matchScore += 25;
  else if (grant.fields?.some((field: string) =>
    (startup.businessType === "tech" && field === "ICT") ||
    (startup.businessType === "biotech" && field === "바이오")
  )) matchScore += 25;
  else matchScore += 10;

  const avgZpiScore = (zpiData.techCapability + zpiData.marketPotential +
    zpiData.teamCapability + zpiData.funding +
    zpiData.networking + zpiData.execution) / 6;
  if (avgZpiScore >= 80) matchScore += 25;
  else if (avgZpiScore >= 70) matchScore += 20;
  else matchScore += 15;

  const budgetTier = (grant.budget || 0) > 50000000000 ? "large" :
    (grant.budget || 0) > 10000000000 ? "medium" : "small";
  if ((startup.fundingNeeds === "over-1b" && budgetTier === "large") ||
    (startup.fundingNeeds === "200m-1b" && budgetTier === "medium") ||
    (startup.fundingNeeds === "50m-200m" && budgetTier === "medium") ||
    (startup.fundingNeeds === "under-50m" && budgetTier === "small")) matchScore += 20;
  else matchScore += 10;

  return Math.min(Math.round((matchScore / 100) * 100), 95);
}

// AI 비즈니스 분석 (스팸 감지 포함)
function analyzeBusinessIdea(description: string): { marketScore: number; viabilityScore: number; summary: string; insights: string[] } {
  const meaningfulWords = description.split(/\s+/).filter(word =>
    word.length >= 2 && /[가-힣a-zA-Z]/.test(word)
  );
  if (meaningfulWords.length < 5) {
    return {
      marketScore: 25, viabilityScore: 25,
      summary: "구체적인 사업 아이디어가 필요합니다. 더 상세한 설명을 작성해주세요.",
      insights: ["사업 모델을 구체화하세요", "타겟 고객을 명확히 하세요", "핵심 기술이나 서비스를 설명하세요"]
    };
  }
  
  const keywords = description.toLowerCase();
  let marketScore = 45;
  let viabilityScore = 45;
  
  const marketFactors = [
    { keywords: ['ai', '인공지능', 'machine learning', '머신러닝'], score: 25, trend: 'AI/ML 시장 급성장' },
    { keywords: ['헬스케어', '의료', '건강', 'healthcare'], score: 25, trend: '고령화 사회 대응' },
    { keywords: ['핀테크', '금융', 'fintech', '블록체인'], score: 20, trend: '디지털 금융 혁신' },
    { keywords: ['이커머스', '쇼핑', '온라인', 'e-commerce'], score: 18, trend: '온라인 상거래 확대' },
    { keywords: ['에듀테크', '교육', '학습', 'edtech'], score: 20, trend: '개인화 교육 수요' },
    { keywords: ['친환경', '그린', '환경', 'green', 'eco'], score: 22, trend: 'ESG 경영 확산' },
    { keywords: ['모바일', '앱', 'app'], score: 15, trend: '모바일 퍼스트 전략' }
  ];
  const viabilityFactors = [
    { keywords: ['플랫폼', 'platform', '생태계'], score: 20, factor: '확장 가능한 비즈니스 모델' },
    { keywords: ['구독', 'saas', '정기결제'], score: 18, factor: '지속가능한 수익모델' },
    { keywords: ['자동화', 'automation', '효율성'], score: 17, factor: '운영 효율성' },
    { keywords: ['데이터', 'data', '분석', 'analytics'], score: 19, factor: '데이터 기반 의사결정' },
    { keywords: ['b2b', '기업', '비즈니스'], score: 16, factor: 'B2B 시장 안정성' }
  ];

  let appliedTrends: string[] = [];
  marketFactors.forEach(factor => {
    if (factor.keywords.some(keyword => keywords.includes(keyword))) {
      marketScore += factor.score;
      appliedTrends.push(factor.trend);
    }
  });
  viabilityFactors.forEach(factor => {
    if (factor.keywords.some(keyword => keywords.includes(keyword))) {
      viabilityScore += factor.score;
    }
  });

  marketScore = Math.min(Math.max(marketScore, 30), 95);
  viabilityScore = Math.min(Math.max(viabilityScore, 30), 95);

  const insights = [];
  if (marketScore >= 80) insights.push("높은 시장 성장 잠재력을 보유한 아이디어입니다");
  else if (marketScore >= 60) insights.push("적절한 시장 기회가 있는 아이디어입니다");
  else insights.push("틈새 시장 공략 전략이 필요합니다");

  if (viabilityScore >= 80) insights.push("기술적 실현 가능성이 매우 높습니다");
  else if (viabilityScore >= 60) insights.push("적절한 개발 리소스로 실현 가능합니다");
  else insights.push("기술적 검증과 프로토타입 개발이 우선입니다");

  if (appliedTrends.length > 0) insights.push(`현재 트렌드: ${appliedTrends[0]}`);

  const totalScore = (marketScore + viabilityScore) / 2;
  if (totalScore >= 70) insights.push("정부 지원사업 매칭 확률 높음 (85%+)");
  else if (totalScore >= 50) insights.push("정부 지원사업 매칭 가능 (65%+)");
  else insights.push("사업 모델 보완 후 재분석 권장");

  const summary = `AI 분석 결과: 시장성 ${marketScore}점, 실행가능성 ${viabilityScore}점으로 평가되었습니다. ${totalScore >= 70 ? '우수한' : totalScore >= 50 ? '양호한' : '보완이 필요한'} 아이디어로 분석됩니다.`;
  return { marketScore, viabilityScore, summary, insights };
}

function getMatchReasons(startup: any, grant: any, zpiData: any, matchPercentage: number): string[] {
  const reasons = [];
  if (grant.targetAudience.includes("예비창업자") && startup.stage === "idea")
    reasons.push("창업 단계가 완벽히 일치합니다 (예비창업자 대상)");
  else if (grant.targetAudience.includes("초기창업") && startup.stage === "early")
    reasons.push("창업 단계가 완벽히 일치합니다 (초기창업기업 대상)");
  else if (grant.targetAudience.includes("성장") && startup.stage === "growth")
    reasons.push("창업 단계가 완벽히 일치합니다 (성장단계기업 대상)");

  if (grant.fields?.includes("all")) reasons.push("모든 업종 지원 가능한 사업입니다");
  else if (grant.fields?.includes(startup.businessType)) reasons.push(`${startup.businessType} 분야에 특화된 지원사업입니다`);

  const avgZpiScore = (zpiData.techCapability + zpiData.marketPotential +
    zpiData.teamCapability + zpiData.funding + zpiData.networking + zpiData.execution) / 6;
  if (avgZpiScore >= 80) reasons.push("높은 Z-SPI™ 점수로 우수 기업 대상 프로그램에 적합합니다");
  else if (avgZpiScore >= 70) reasons.push("Z-SPI™ 점수가 해당 지원사업 요구수준을 충족합니다");

  const budgetTier = (grant.budget || 0) > 50000000000 ? "대규모" :
    (grant.budget || 0) > 10000000000 ? "중규모" : "소규모";
  if (startup.fundingNeeds === "over-1b" && budgetTier === "대규모")
    reasons.push("대규모 자금 조달 계획과 지원 규모가 일치합니다");
  else if ((startup.fundingNeeds === "200m-1b" || startup.fundingNeeds === "50m-200m") && budgetTier === "중규모")
    reasons.push("중규모 자금 조달 계획과 지원 규모가 적합합니다");

  if (matchPercentage >= 90) reasons.push("매우 높은 적합도로 지원을 강력히 권장합니다");
  else if (matchPercentage >= 80) reasons.push("높은 적합도로 지원 가능성이 높습니다");
  else if (matchPercentage >= 70) reasons.push("적정 수준의 적합도를 보입니다");

  return reasons;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // GDPR 컴플라이언스 미들웨어 전역 적용
  app.use(gdprComplianceMiddleware);
  app.use('/api/analyze', piiGuardMiddleware({ blockHighRisk: true, sanitizeInput: true, logDetections: true }));

  // POST /api/startup - 스타트업 생성 및 대시보드 초기화
  app.post("/api/startup", async (req, res) => { /* ... startup + dashboard + tasks 생성 ... */ });

  // GET /api/dashboard/:userId - 대시보드 데이터 조회
  app.get("/api/dashboard/:userId", async (req, res) => { /* ... */ });

  // PATCH /api/tasks/:taskId/progress - 태스크 진행률 업데이트
  app.patch("/api/tasks/:taskId/progress", async (req, res) => { /* ... */ });

  // PATCH /api/recommendations/:recommendationId/read - 추천 읽음 처리
  app.patch("/api/recommendations/:recommendationId/read", async (req, res) => { /* ... */ });

  // GET /api/grants - 정부지원사업 목록 (필터링)
  app.get("/api/grants", async (req, res) => { /* ... */ });

  // GET /api/grants/:grantId - 지원사업 상세
  app.get("/api/grants/:grantId", async (req, res) => { /* ... */ });

  // POST /api/grants/match - Z-SPI™ 지원사업 매칭
  app.post("/api/grants/match", async (req, res) => { /* ... */ });

  // POST /api/analyze-idea - 비즈니스 아이디어 AI 분석
  app.post('/api/analyze-idea', async (req, res) => { /* ... */ });

  // POST /api/idea/analyze - RFP 분석 (요구사항 자동 추출)
  app.post('/api/idea/analyze', async (req, res) => { /* ... */ });

  // POST /api/analyze - Z-SPI™ 11축 점수 분석 (핵심 엔드포인트)
  app.post("/api/analyze", async (req, res) => {
    // 1. 구어체 감지 → GPT-4o 직접 분석
    // 2. Claude 3.5 Sonnet Z-SPI 11축 분석
    // 3. ZINO-GE QuantumMetrics 병렬 분석
    // 4. 통합 결과 반환 (scores + quantum_validation + ai_expert_insights)
  });

  // POST /api/zino-ge/business-plan - IR급 사업계획서 생성
  app.post('/api/zino-ge/business-plan', async (req, res) => { /* ... */ });

  // POST /api/plan - 기본 사업계획서 생성
  app.post('/api/plan', async (req, res) => { /* ... */ });

  // POST /api/zino-ge/analyze - ZINO-GE 종합 분석
  app.post('/api/zino-ge/analyze', async (req, res) => { /* ... */ });

  // GET /metrics - Prometheus 메트릭
  app.get("/metrics", (req, res) => { /* ... P95, 분산, 오류율 등 */ });

  // GET /health - 헬스체크
  app.get("/health", (req, res) => { /* ... */ });

  // GET /api/market-data/quality - BigQuery 데이터 품질
  app.get("/api/market-data/quality", async (req, res) => { /* ... */ });

  // GET /api/etl/status - ETL 파이프라인 상태
  app.get("/api/etl/status", async (req, res) => { /* ... */ });

  // GET /api/download/:filename - 파일 다운로드
  app.get("/api/download/:filename", async (req, res) => { /* ... */ });

  const httpServer = createServer(app);
  return httpServer;
}