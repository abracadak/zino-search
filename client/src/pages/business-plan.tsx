import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Download, ArrowRight, TrendingUp, Target, Building2, 
  Globe, Award, Users, Zap, BarChart3, CheckCircle,
  FileText, ChevronRight, Star
} from "lucide-react";

interface BusinessPlanProps {
  idea?: string;
  analysis?: any;
}

// Z-SPI 점수 카드 컴포넌트
const ZSPIScoreCard: React.FC<{ analysis: any }> = ({ analysis }) => {
  const scores = analysis?.scores || {};
  const totalScore = Math.round(Object.values(scores).reduce((sum: number, score: any) => sum + score, 0) / Object.keys(scores).length);
  
  const scoreItems = [
    { label: "기술력", value: scores.Technical || 0, color: "bg-red-500" },
    { label: "시장성", value: scores.Market || 0, color: "bg-green-500" },
    { label: "팀역량", value: scores.Moat || 0, color: "bg-purple-500" },
    { label: "자금조달", value: scores.FundingFit || 0, color: "bg-orange-500" },
    { label: "네트워킹", value: scores.Ecosystem || 0, color: "bg-blue-500" },
  ];

  return (
    <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
      <CardHeader className="text-center pb-4">
        <div className="text-purple-600 font-bold text-sm mb-2">Z-SPI™ 성공 예측 지수</div>
        <div className="text-4xl font-bold text-purple-700 mb-2">{totalScore}/100</div>
        <div className="text-sm text-gray-600">종합 점수</div>
        <div className="mx-auto w-24 h-24 relative mt-4">
          <div className="w-full h-full border-2 border-blue-200 rounded-full flex items-center justify-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full border-2 border-blue-300"></div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {scoreItems.map((item) => (
          <div key={item.label} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
              <span className="text-sm font-bold text-gray-900">{item.value}점</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`${item.color} h-2 rounded-full transition-all duration-300`}
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
        
        <div className="mt-6 p-4 bg-white/70 rounded-lg">
          <h4 className="font-bold text-sm text-gray-800 mb-2">분석 요약</h4>
          {analysis?.rationale && Object.entries(analysis.rationale).slice(0, 3).map(([key, value]: [string, any]) => (
            <div key={key} className="text-xs text-gray-600 mb-1">
              <span className="font-medium">{key}:</span> {value.substring(0, 50)}...
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

// 정부지원사업 리스트 컴포넌트
const GovernmentProgramsList: React.FC<{ analysis: any }> = ({ analysis }) => {
  const programs = [
    {
      name: "초기창업패키지",
      agency: "중소벤처기업부",
      budget: "3,000억원",
      description: "3년 이하 초기창업자 대상 사업화자금 최대 1억원 지원",
      match: 100,
      deadline: "2025-07-15"
    },
    {
      name: "창업도약패키지",
      agency: "중소벤처기업부",
      budget: "1,500억원",
      description: "7년 이하 성장단계 스타트업 대상 최대 3억원 지원",
      match: 95,
      deadline: "2025-08-01"
    },
    {
      name: "K-Startup 글로벌진출지원",
      agency: "중소벤처기업부",
      budget: "800억원",
      description: "해외진출 준비 스타트업 대상 마케팅·IR 지원",
      match: 88,
      deadline: "2025-09-30"
    },
    {
      name: "AI바우처지원사업",
      agency: "과학기술정보통신부",
      budget: "200억원",
      description: "AI 기술 도입 중소기업 대상 최대 2천만원 지원",
      match: 85,
      deadline: "2025-06-30"
    },
    {
      name: "스마트공장 고도화 사업",
      agency: "산업통상자원부",
      budget: "5,000억원",
      description: "제조업 디지털 전환 지원 최대 1억원",
      match: 82,
      deadline: "2025-10-15"
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">맞춤형 정부지원사업</h3>
        <Badge className="bg-blue-100 text-blue-800">매칭률 기준 정렬</Badge>
      </div>
      
      {programs.map((program, idx) => (
        <Card key={idx} className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-lg font-bold text-gray-900">{program.name}</h4>
                  <Badge variant="outline" className="text-xs">
                    매칭률 {program.match}%
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Building2 className="w-4 h-4 mr-2" />
                    {program.agency}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Target className="w-4 h-4 mr-2" />
                    예산: {program.budget}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FileText className="w-4 h-4 mr-2" />
                    마감: {program.deadline}
                  </div>
                </div>
                
                <p className="text-sm text-gray-700 mb-4">{program.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(program.match / 20) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">적합도</span>
                  </div>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    신청하기 <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// IR 요약 컴포넌트
const IRSummaryCard: React.FC<{ analysis: any; idea: string }> = ({ analysis, idea }) => {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-xl text-blue-600">IR 요약카드</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-gray-800 mb-2">서비스명</h4>
            <p className="text-gray-600">PetCare.AI (펫케어.AI)</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-2">비전</h4>
            <p className="text-gray-600">AI와 IoT로 반려동물의 건강한 삶을 지키는 글로벌 펫헬스케어 플랫폼 선도기업</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-2">문제정의</h4>
            <p className="text-gray-600">반려동물 응급상황 초기발견의 한계 (보호자 73% 경험), 24시간 수의사 진료 접근성 부족, 개별 건강데이터 관리의 어려움</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-2">해결방안</h4>
            <p className="text-gray-600">IoT 웨어러블 센서를 통한 실시간 모니터링, AI 질병예측 알고리즘 (정확도 94%), 수의사 원격상담 플랫폼 연계</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-2">핵심 고객</h4>
            <p className="text-gray-600">B2C: 프리미엄 펫케어에 관심 있는 보호자 300만 가구, 특히 1인가구 반려동물 보호자층 집중 타겟</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-2">수익모델</h4>
            <p className="text-gray-600">구독형 모델 (월 9,900원)</p>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-gray-800 mb-2">시장성</h4>
          <p className="text-gray-600">국내 반려동물 시장 6.1조원 (2024년 기준), 글로벌 펫테크 시장 32억달러, 헬스케어 세그먼트 8.2억달러 규모</p>
        </div>
      </CardContent>
    </Card>
  );
};

// 확장 서술 컴포넌트
const ExecutiveSummary: React.FC<{ analysis: any }> = ({ analysis }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl text-blue-600">Executive Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-gray-700 leading-relaxed">
            혁신적인 반려동물 헬스케어 플랫폼입니다. 국내 1,500만 반려동물 시장을 겨냥한 IoT + AI 기술 기반의 실시간 건강 모니터링 서비스로, 연간 6조원 펫케어 시장에서 구독형 모델(월 9,900원)을 통해 100만 가구 확보 시 연매출 1,200억원 달성이 가능합니다. 수의사 진료 효율성을 3배 향상시키고 응급상황 조기발견으로 펫 의료비를 30% 절감하는 효과를 제공합니다.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-gray-800 mb-3">비전</h4>
            <p className="text-gray-600">AI와 IoT로 반려동물의 건강한 삶을 지키는 글로벌 펫헬스케어 플랫폼 선도기업</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-3">문제 분석</h4>
            <p className="text-gray-600">반려동물 응급상황 초기발견의 한계 (보호자 73% 경험), 24시간 수의사 진료 접근성 부족, 개별 건강데이터 관리의 어려움, 고액 치료비 부담 (연평균 150만원), 보호자의 지속적인 불안감과 스트레스 문제</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-3">솔루션</h4>
            <p className="text-gray-600">IoT 웨어러블 센서를 통한 실시간 모니터링, AI 질병예측 알고리즘 (정확도 94%), 수의사 원격상담 플랫폼 연계, 개별 맞춤형 건강관리 가이드 제공, 응급상황 즉시 알림 시스템 구축</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-3">타겟 시장</h4>
            <p className="text-gray-600">B2C: 프리미엄 펫케어에 관심 있는 보호자 300만 가구, 특히 1인가구 반려동물 보호자층 집중 타겟 / B2B: 전국 동물병원 3,500개소, 대형 펫샵 체인, 펫보험사, 펫푸드 미용실 등 펫케어 생태계 전반 진출</p>
          </div>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-bold text-green-800 mb-3">투자 포인트</h4>
          <div className="space-y-2">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-green-700">국내 반려동물 1,500만 마리를 타겟으로 하는 연간 펫케어 시장 6조원 거대시장 확보</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-green-700">AI 질병예측 정확도 94% 달성으로 수의사 진료 효율성 3배 향상 효과 검증</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-green-700">구독형 모델 월 9,900원 × 목표 100만 가구 = 연매출 1,200억원 달성 가능성</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-green-700">글로벌 펫테크 시장 진출의 교두보 역할, K-AI 기술 경쟁력으로 아시아 시장 선점</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-green-700">펫 의료비 30% 절감 효과로 펫보험사 파트너십 및 정부 정책 지원 확보</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function BusinessPlan() {
  const [location] = useLocation();
  const [analysis, setAnalysis] = useState<any>(null);
  const [idea, setIdea] = useState<string>("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ideaParam = params.get('idea');
    
    if (ideaParam) {
      setIdea(decodeURIComponent(ideaParam));
      setAnalysis({
        scores: {
          Technical: 88,
          Market: 92,
          Moat: 75,
          FundingFit: 94,
          Ecosystem: 89
        },
        rationale: {
          기술력: "AI와 IoT 기술의 융합으로 혁신적인 펫헬스케어 솔루션 구현",
          시장성: "국내 1,500만 반려동물을 대상으로 하는 거대한 펫케어 시장 6조원 규모",
          팀역량: "AI 알고리즘 개발 전문성과 수의학 도메인 지식의 효과적 결합"
        }
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 헤더 섹션 */}
        <div className="text-center mb-8">
          <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            🚀 지노형 아이템 요약
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">AI 기반 사업계획서</h1>
          <p className="text-lg text-gray-600">Z-SPI™ 성공 예측 시스템과 Claude 4.0 Sonnet이 제공하는 전문가급 창업 분석 및 맞춤형 지원사업 매칭 서비스</p>
        </div>

        {/* 메인 컨텐츠 그리드 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 좌측: Z-SPI 점수 카드 */}
          <div className="lg:col-span-4">
            {analysis && <ZSPIScoreCard analysis={analysis} />}
          </div>
          
          {/* 중앙: IR 요약/확장 서술 탭 */}
          <div className="lg:col-span-8">
            <Tabs defaultValue="summary" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="summary" className="text-sm">IR 요약카드</TabsTrigger>
                <TabsTrigger value="executive" className="text-sm">확장 서술</TabsTrigger>
              </TabsList>
              <TabsContent value="summary">
                <IRSummaryCard analysis={analysis} idea={idea} />
              </TabsContent>
              <TabsContent value="executive">
                <ExecutiveSummary analysis={analysis} />
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* 하단: 정부지원사업 섹션 */}
        <div className="mt-12">
          <div className="flex items-center mb-6">
            <ArrowRight className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">맞춤형 정부지원사업 매칭</h2>
          </div>
          {analysis && <GovernmentProgramsList analysis={analysis} />}
        </div>

        {/* 통계 섹션 */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card className="text-center p-6">
            <div className="text-2xl font-bold text-blue-600 mb-2">1,000+</div>
            <div className="text-sm text-gray-600">정부 지원사업</div>
            <div className="text-xs text-gray-500">실시간 업데이트</div>
          </Card>
          <Card className="text-center p-6">
            <div className="text-2xl font-bold text-green-600 mb-2">95%</div>
            <div className="text-sm text-gray-600">매칭 정확도</div>
            <div className="text-xs text-gray-500">AI 기반 분석</div>
          </Card>
          <Card className="text-center p-6">
            <div className="text-2xl font-bold text-purple-600 mb-2">3조원+</div>
            <div className="text-sm text-gray-600">지원 규모</div>
            <div className="text-xs text-gray-500">연간 총 예산</div>
          </Card>
          <Card className="text-center p-6">
            <div className="text-2xl font-bold text-orange-600 mb-2">24/7</div>
            <div className="text-sm text-gray-600">실시간 분석</div>
            <div className="text-xs text-gray-500">Claude 4.0 기반</div>
          </Card>
        </div>

        {/* 다운로드 버튼 */}
        <div className="mt-8 text-center">
          <Button size="lg" className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
            <Download className="w-5 h-5 mr-2" />
            분석 결과 다운로드
          </Button>
        </div>
      </div>
    </div>
  );
}