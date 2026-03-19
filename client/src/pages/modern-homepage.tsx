import React, { Suspense, lazy } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, Target, Zap, Shield, Globe,
  Smartphone, Users, TrendingUp, Award,
  CheckCircle, Star, Heart
} from 'lucide-react';

// Lazy load components for performance
const LazyHeroVideo = lazy(() => import('../components/ui/hero-video'));
const LazyTestimonials = lazy(() => import('../components/ui/testimonials'));

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

function FeatureCard({ icon, title, description, badge }: FeatureCardProps) {
  return (
    <Card className="elevation-2 state-layer h-full group hover:elevation-3 transition-all duration-300 gpu-accelerated">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white">
            {icon}
          </div>
          {badge && (
            <Badge variant="secondary" className="text-xs">
              {badge}
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg font-bold group-hover:text-blue-600 transition-colors leading-tight">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
      </CardContent>
    </Card>
  );
}

export default function ModernHomepage() {
  const features = [
    {
      icon: <Target className="w-6 h-6" aria-hidden="true" />,
      title: "데이터+AI 기반 성공 분석",
      description: "BigQuery 실시간 시장·특허·규제 데이터를 숫자로 계산한 뒤 Z-SPI™ 알고리즘(11축, 0-100점)으로 분석합니다. AI 해석·리포트 생성에만 사용됩니다.",
      badge: "특허 기술"
    },
    {
      icon: <Zap className="w-6 h-6" aria-hidden="true" />,
      title: "정부지원·정책 매칭 엔진",
      description: "K-Startup·산업부 RIPS·지자체 Biz-OK API를 1시간 주기로 크롤링(현재 420+ 개 과제) — 아이디어 키워드 & Z-SPI™ 점수와 벡터매칭해 추천합니다.",
      badge: "NEW"
    },
    {
      icon: <Shield className="w-6 h-6" aria-hidden="true" />,
      title: "Explainable AI & RAG",
      description: "LangChain + Pinecone로 시장 보고서 PDF 근거 문장을 인용하며, 각 축 점수 계산식·데이터 출처를 투명하게 제시합니다.",
      badge: "독점 기술"
    },
    {
      icon: <Globe className="w-6 h-6" aria-hidden="true" />,
      title: "창업전주기 성장 가이드",
      description: "초기 아이디어 구상부터 글로벌 진출까지, 창업자의 단계별 상태에 맞춰 Z-SPI™ 점수 기반 성장 전략과 정부지원 연계 과제를 제안합니다."
    },
    {
      icon: <Smartphone className="w-6 h-6" aria-hidden="true" />,
      title: "멀티 디바이스 환경 대응",
      description: "모든 기능은 PC, 태블릿, 모바일에서 동일하게 제공되며, Z-SPI™ 점수 확인·매칭 결과·보고서 다운로드까지 올인원 환경에서 구현됩니다."
    },
    {
      icon: <Users className="w-6 h-6" aria-hidden="true" />,
      title: "실전 창업자 커넥트",
      description: "Z-SPI™ 분석 결과를 바탕으로 유사 아이템·공통 과제에 도전 중인 창업자와 자동 연결되고, 협업 기회·성장 노하우를 공유할 수 있는 커뮤니티가 제공됩니다."
    }
  ];

  const stats = [
    { number: "420+", label: "지원사업", description: "정부 창업지원사업" },
    { number: "3조 7,121억원", label: "총 지원규모", description: "2025년 예산" },
    { number: "95%", label: "성공률", description: "Z-SPI 예측 정확도" },
    { number: "24/7", label: "실시간 지원", description: "언제든지 이용 가능" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Skip to main content for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50 elevation-3"
      >
        메인 콘텐츠로 건너뛰기
      </a>

      {/* Hero Section */}
      <main id="main-content" role="main">
        <section 
          className="relative overflow-hidden py-20 lg:py-32"
          aria-labelledby="hero-title"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Hero Content */}
              <div className="text-center lg:text-left">
                <Badge 
                  className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0"
                  aria-label="특허 기술 4개 보유"
                >
                  🚀 특허 기술 4개 보유
                </Badge>
                
                <h1 
                  id="hero-title"
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
                  aria-level={1}
                >
                  AI가 분석하는
                  <br />
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    창업 성공 확률
                  </span>
                </h1>
                
                <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  반짝 아이디어 입력만으로 Z-SPI™ 성공 예측 시스템이 
                  BigQuery 실시간 데이터 기반 창업용 사업계획서를 자동 생성합니다.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link href="/ideas">
                    <Button 
                      size="lg" 
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold state-layer elevation-2 w-full sm:w-auto"
                      aria-label="무료로 아이디어 분석하기"
                    >
                      AI로 즉시 분석하기
                      <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
                    </Button>
                  </Link>
                  
                  <Link href="/modern-dashboard">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="px-8 py-4 text-lg font-semibold state-layer border-2 hover:bg-gray-50 w-full sm:w-auto"
                      aria-label="서비스 데모 보기"
                    >
                      데모 보기
                    </Button>
                  </Link>
                </div>

                {/* Social Proof */}
                <div className="mt-12 flex items-center justify-center lg:justify-start gap-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">1,000+</div>
                    <div className="text-sm text-gray-600">창업자가 선택</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">98%</div>
                    <div className="text-sm text-gray-600">만족도</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">4.9</div>
                    <div className="text-sm text-gray-600 flex items-center gap-1">
                      평점
                      <Star className="w-4 h-4 text-yellow-400 fill-current" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero Visual - 클릭하면 /ideas로 이동 */}
              <div className="relative">
                <div 
                  className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 elevation-3 cursor-pointer hover:shadow-3xl transition-shadow duration-300 state-layer"
                  onClick={() => window.location.href = '/ideas'}
                  role="button"
                  tabIndex={0}
                  aria-label="지노형 첨삭 시작하기"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      window.location.href = '/ideas';
                    }
                  }}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-colors"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-600 transition-colors"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-600 transition-colors"></div>
                      <span className="text-sm text-gray-500 ml-2">ZINO Search AI</span>
                    </div>
                  
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-2">아이디어 입력:</p>
                      <p className="font-medium">"발가락 무좀 치료제 개발"</p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4">
                      <p className="text-sm text-blue-600 mb-2">Z-SPI™ 분석 결과:</p>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>기술력: <span className="font-bold text-blue-600">85점</span></div>
                        <div>시장성: <span className="font-bold text-green-600">92점</span></div>
                        <div>팀역량: <span className="font-bold text-purple-600">78점</span></div>
                        <div>자금조달: <span className="font-bold text-orange-600">88점</span></div>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-4">
                      <p className="text-sm text-green-600 mb-2">추천 지원사업:</p>
                      <p className="font-medium text-green-800">바이오헬스 R&D 지원사업 (50억원)</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full opacity-30 animate-bounce"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white" aria-labelledby="stats-title">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="stats-title" className="sr-only">플랫폼 통계</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-lg font-semibold text-blue-600 mb-1">{stat.label}</div>
                  <div className="text-sm text-gray-600">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50" aria-labelledby="features-title">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4" variant="secondary">핵심 기능</Badge>
              <h2 
                id="features-title"
                className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
                aria-level={2}
              >
                왜 ZINO Search를 선택해야 할까요?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                최신 AI 기술과 정부 지원사업 빅데이터를 결합하여 
                창업자에게 최적의 성공 경로를 제시합니다.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <FeatureCard key={index} {...feature} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white" aria-labelledby="cta-title">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 id="cta-title" className="text-3xl lg:text-4xl font-bold mb-6" aria-level={2}>
              지금 시작하세요!
            </h2>
            <p className="text-xl mb-8 opacity-90">
              50자만 입력하면 AI가 분석하는 창업 성공 확률을 확인해보세요.
              투자자급 사업계획서까지 무료로 생성됩니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/ideas">
                <Button 
                  size="lg" variant="secondary"
                  className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold state-layer elevation-2 w-full sm:w-auto"
                  aria-label="무료 체험 시작하기"
                >
                  무료 체험 시작
                  <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/grants">
                <Button 
                  size="lg" variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold state-layer w-full sm:w-auto"
                  aria-label="지원사업 찾기"
                >
                  지원사업 찾기
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Lazy loaded components */}
        <Suspense fallback={
          <div className="py-20 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        }>
          <LazyTestimonials />
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16" role="contentinfo" aria-label="사이트 푸터">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">ZINO Search</h3>
              <p className="text-gray-400 mb-4">AI 기반 스타트업 성공 운영 시스템</p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2" aria-label="페이스북 팔로우">
                  <Heart className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2" aria-label="트위터 팔로우">
                  <Globe className="w-5 h-5" />
                </Button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">서비스</h4>
              <ul className="space-y-2" role="list">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">아이디어 분석</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">사업계획서 생성</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">지원사업 매칭</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">성장 로드맵</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">지원</h4>
              <ul className="space-y-2" role="list">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">도움말</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">문의하기</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">API 문서</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">개발자 가이드</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">연락처</h4>
              <div className="space-y-2 text-gray-400">
                <p>이메일: contact@zinosearch.co.kr</p>
                <p>전화: 1588-0000</p>
                <p>주소: 서울시 강남구 테헤란로 123</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 레독스생명공학(주). All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">이용약관</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">개인정보처리방침</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">쿠키 정책</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}