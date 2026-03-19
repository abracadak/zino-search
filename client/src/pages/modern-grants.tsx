import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, MapPin, Building2, Calendar, DollarSign,
  Users, Target, Clock, TrendingUp, Star, Filter,
  ChevronDown, ExternalLink
} from 'lucide-react';

interface Grant {
  id: string;
  name: string;
  agency: string;
  budget: number;
  budgetDisplay: string;
  supportContent: string;
  targetAudience: string;
  applicationStart: string;
  applicationEnd: string;
  startupStage: string;
  businessField: string;
  region: string;
  zpiScore: number;
}

const stages = [
  { id: 'all', name: '전체', count: 400 },
  { id: 'pre-startup', name: '창업준비', count: 85 },
  { id: 'early-startup', name: '예비창업자', count: 120 },
  { id: 'initial-growth', name: '초기창업', count: 95 },
  { id: 'scale-up', name: '도약성장', count: 60 },
  { id: 'global-expansion', name: '확장·글로벌', count: 25 },
  { id: 'rd-support', name: 'R&D지원', count: 45 },
  { id: 'restart', name: '재도전', count: 15 }
];

const regions = [
  '전국', '서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종',
  '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'
];

const businessFields = [
  '전체', 'ICT/소프트웨어', '바이오/헬스케어', '제조업', '서비스업', 
  '농업/식품', '에너지/환경', '문화/콘텐츠', '교육', '기타'
];

export default function ModernGrants() {
  const [grants, setGrants] = useState<Grant[]>([]);
  const [totalBudget, setTotalBudget] = useState(0);
  const [totalBudgetDisplay, setTotalBudgetDisplay] = useState('');
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedStage, setSelectedStage] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('전국');
  const [selectedField, setSelectedField] = useState('전체');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredGrants, setFilteredGrants] = useState<Grant[]>([]);

  useEffect(() => {
    fetchGrants();
  }, []);

  useEffect(() => {
    filterGrants();
  }, [grants, selectedStage, selectedRegion, selectedField, searchTerm]);

  const fetchGrants = async () => {
    try {
      const response = await fetch('/api/grants');
      const data = await response.json();
      
      if (data.grants) {
        setGrants(data.grants);
        setTotalBudget(data.totalBudget || 0);
        setTotalBudgetDisplay(data.totalBudgetDisplay || '');
        setTotalCount(data.count || 0);
      } else {
        setGrants(data);
        setTotalCount(data.length || 0);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching grants:', error);
      setLoading(false);
    }
  };

  const filterGrants = () => {
    let filtered = grants;

    if (selectedStage !== 'all') {
      filtered = filtered.filter(grant => 
        grant.startupStage === selectedStage
      );
    }

    if (selectedRegion !== '전국') {
      filtered = filtered.filter(grant => 
        grant.region === selectedRegion || grant.region === '전국'
      );
    }

    if (selectedField !== '전체') {
      filtered = filtered.filter(grant => 
        grant.businessField === selectedField
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(grant =>
        grant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        grant.agency.toLowerCase().includes(searchTerm.toLowerCase()) ||
        grant.supportContent.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredGrants(filtered);
  };

  const formatBudget = (budget: number) => {
    // budget은 백만원 단위로 저장됨
    const budgetInWon = budget * 1000000;
    if (budgetInWon >= 1000000000000) return `${(budgetInWon / 1000000000000).toFixed(1)}조원`;
    else if (budgetInWon >= 100000000000) return `${(budgetInWon / 100000000000).toFixed(1)}천억원`;
    else if (budgetInWon >= 100000000) return `${Math.round(budgetInWon / 100000000)}억원`;
    else return `${Math.round(budgetInWon / 10000)}만원`;
  };

  const getZpiColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 80) return 'bg-blue-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  const getStageColor = (stage: string) => {
    const colors = {
      'pre-startup': 'bg-purple-100 text-purple-800',
      'early-startup': 'bg-blue-100 text-blue-800',
      'initial-growth': 'bg-green-100 text-green-800',
      'scale-up': 'bg-orange-100 text-orange-800',
      'global-expansion': 'bg-red-100 text-red-800',
      'rd-support': 'bg-indigo-100 text-indigo-800',
      'restart': 'bg-gray-100 text-gray-800'
    };
    return colors[stage as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const calculatedTotalBudget = grants.reduce((sum, grant) => sum + grant.budget, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              🎯 정부 지원사업 매칭 서비스
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              400개 정부 지원사업
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                맞춤형 매칭 서비스
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              Z-SPI™ 알고리즘이 창업 단계와 사업 분야를 분석하여
              <br />
              최적의 정부 지원사업을 추천해드립니다
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  {totalBudgetDisplay || formatBudget(calculatedTotalBudget)}
                </div>
                <div className="text-sm text-gray-600">총 지원사업 규모</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{totalCount || grants.length}개</div>
                <div className="text-sm text-gray-600">지원사업 프로그램</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">95%</div>
                <div className="text-sm text-gray-600">매칭 정확도</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="지원사업명, 주관기관, 지원내용으로 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 text-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Stage Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">창업 단계별</h3>
            <div className="flex flex-wrap gap-2">
              {stages.map((stage) => (
                <Button
                  key={stage.id}
                  variant={selectedStage === stage.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStage(stage.id)}
                  className={`${
                    selectedStage === stage.id
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {stage.name}
                  <Badge variant="secondary" className="ml-2 text-xs">
                    {stage.count}
                  </Badge>
                </Button>
              ))}
            </div>
          </div>

          {/* Region and Field Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">지역별</h3>
              <div className="flex flex-wrap gap-2">
                {regions.slice(0, 9).map((region) => (
                  <Button
                    key={region}
                    variant={selectedRegion === region ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedRegion(region)}
                    className={`${
                      selectedRegion === region
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {region}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">사업 분야별</h3>
              <div className="flex flex-wrap gap-2">
                {businessFields.slice(0, 5).map((field) => (
                  <Button
                    key={field}
                    variant={selectedField === field ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedField(field)}
                    className={`${
                      selectedField === field
                        ? 'bg-purple-600 text-white hover:bg-purple-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {field}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              검색 결과 <span className="text-blue-600">{filteredGrants.length}개</span>
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                총 지원규모: <span className="font-bold text-blue-600">
                  {totalBudgetDisplay || formatBudget(filteredGrants.reduce((sum, grant) => sum + grant.budget, 0))}
                </span>
              </span>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="p-6 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGrants.map((grant) => (
                <Card key={grant.id} className="p-6 hover:shadow-lg transition-shadow bg-white border-0 shadow-md">
                  <CardContent className="p-0">
                    <div className="flex items-start justify-between mb-4">
                      <Badge className={`text-xs ${getStageColor(grant.startupStage)}`}>
                        {stages.find(s => s.id === grant.startupStage)?.name || grant.startupStage}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${getZpiColor(grant.zpiScore)}`}></div>
                        <span className="text-xs font-medium text-gray-600">{grant.zpiScore}%</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                      {grant.name}
                    </h3>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Building2 className="w-4 h-4" />
                        <span>{grant.agency}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        <span className="font-medium text-blue-600">{formatBudget(grant.budget)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{grant.region}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{grant.applicationStart} ~ {grant.applicationEnd}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {grant.supportContent}
                    </p>

                    <div className="flex items-center gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        자세히 보기
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="text-gray-600 hover:text-gray-900"
                      >
                        <Star className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {filteredGrants.length === 0 && !loading && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto mb-4" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">검색 결과가 없습니다</h3>
              <p className="text-gray-600 mb-6">다른 검색어나 필터를 사용해보세요</p>
              <Button 
                onClick={() => {
                  setSelectedStage('all');
                  setSelectedRegion('전국');
                  setSelectedField('전체');
                  setSearchTerm('');
                }}
                variant="outline"
              >
                필터 초기화
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">맞춤형 지원사업을 찾으셨나요?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Z-SPI™ 분석으로 더 정확한 매칭을 받아보세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ideas">
              <Button 
                size="lg" variant="secondary"
                className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-4 text-lg font-semibold"
              >
                아이디어 분석하기
              </Button>
            </Link>
            <Link href="/modern-dashboard">
              <Button 
                size="lg" variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold"
              >
                대시보드 보기
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}