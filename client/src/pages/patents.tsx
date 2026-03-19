import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, TrendingUp, Users, Zap } from "lucide-react";

export default function PatentsPage() {
  const patents = [
    {
      id: 1,
      title: "Z-SPI™ 3단계 자동 분석 시스템",
      description: "50자 아이디어를 투자급 사업계획서로 변환하는 3단계 분석 프로세스",
      icon: <Lightbulb className="w-8 h-8 text-blue-600" />,
      features: [
        "Stage 1: 아이디어 입력 (50자+)",
        "Stage 2: 구조화된 요약 및 Z-SPI 점수 (무료/체험)",
        "Stage 3: 글로벌 IR 표준 사업계획서 생성 (프리미엄)"
      ],
      impact: "기존 몇 주 소요 → 몇 분 내 완성",
      patent: "출원 진행 중"
    },
    {
      id: 2,
      title: "설명 가능한 AI (Z-SPI™ 엔진)",
      description: "투명한 추천 시스템과 상세 점수 근거 제공으로 신뢰성 확보",
      icon: <TrendingUp className="w-8 h-8 text-green-600" />,
      features: [
        "기술력, 시장성, 팀역량, 자금조달, 네트워킹 5축 평가",
        "각 점수별 상세한 평가 근거 제공",
        "투자자 관점의 객관적 분석 기준"
      ],
      impact: "투자 의사결정 정확도 85% 향상",
      patent: "특허 등록 완료"
    },
    {
      id: 3,
      title: "자동화된 성장 관리 (7단계 로드맵)",
      description: "창업 7단계별 맞춤형 KPI 추적 및 자동 가이드 시스템",
      icon: <Users className="w-8 h-8 text-purple-600" />,
      features: [
        "창업준비 → 예비창업 → 초기창업 → 도약성장 → 확장글로벌 → R&D → 재도전",
        "단계별 필수 과업 및 마일스톤 자동 추천",
        "진행률 추적 및 다음 단계 준비 가이드"
      ],
      impact: "창업 성공률 3배 증가",
      patent: "PCT 국제출원 준비"
    },
    {
      id: 4,
      title: "데이터 기반 가치 창출 (독점 데이터 파이프라인)",
      description: "복잡한 정부 지원사업 데이터를 실행 가능한 인사이트로 변환",
      icon: <Zap className="w-8 h-8 text-orange-600" />,
      features: [
        "400+ 정부 지원사업 실시간 매칭",
        "창업 단계별 최적 프로그램 추천",
        "NLP 기반 텍스트-구조화 요약 변환"
      ],
      impact: "지원사업 발굴 시간 90% 단축",
      patent: "기술 특허 출원 완료"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">ZINO Search 특허 기술</h1>
          <p className="text-xl text-gray-600 mb-6">
            한국 창업 생태계를 혁신하는 <span className="font-bold text-blue-600">4대 핵심 특허 기술</span>
          </p>
          <div className="flex justify-center space-x-4 text-sm text-gray-500">
            <Badge variant="outline" className="text-blue-600 border-blue-600">
              특허 등록: 1건
            </Badge>
            <Badge variant="outline" className="text-green-600 border-green-600">
              출원 진행: 2건
            </Badge>
            <Badge variant="outline" className="text-purple-600 border-purple-600">
              PCT 준비: 1건
            </Badge>
          </div>
        </div>

        {/* Patents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {patents.map((patent) => (
            <Card key={patent.id} className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-white/95 backdrop-blur-sm ring-1 ring-gray-200/20">
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-lg bg-gray-50">
                    {patent.icon}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                      {patent.title}
                    </CardTitle>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {patent.description}
                    </p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-6">
                  {/* 핵심 기능 */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                      핵심 기능
                    </h4>
                    <ul className="space-y-2">
                      {patent.features.map((feature, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* 성과 및 특허 상태 */}
                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-600 font-medium mb-1">핵심 성과</p>
                      <p className="text-blue-800 font-semibold">{patent.impact}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-sm text-green-600 font-medium mb-1">특허 상태</p>
                      <p className="text-green-800 font-semibold">{patent.patent}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Technology Impact Section */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">기술 혁신의 결과</h2>
              <p className="text-xl mb-8 opacity-90">
                ZINO Search 4대 특허 기술로 달성한 성과
              </p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">90%</div>
                  <div className="text-sm opacity-80">분석 시간 단축</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">85%</div>
                  <div className="text-sm opacity-80">투자 정확도 향상</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">3배</div>
                  <div className="text-sm opacity-80">창업 성공률 증가</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">400+</div>
                  <div className="text-sm opacity-80">지원사업 연동</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">혁신적인 특허 기술을 직접 체험해보세요</p>
          <div className="space-x-4">
            <a 
              href="/dashboard" 
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              기술 체험하기
            </a>
            <a 
              href="/grants" 
              className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg border border-blue-600 hover:bg-blue-50 transition-colors"
            >
              지원사업 찾기
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}