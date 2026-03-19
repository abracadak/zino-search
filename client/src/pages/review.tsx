import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, Download, TrendingUp, Target, Users, DollarSign, Network, Edit3, Smartphone, Tablet, Monitor, FileText, LayoutGrid, History } from 'lucide-react';

interface DeepAnalysis {
  companyName: string;
  executiveSummary: string;
  vision: string;
  problemAnalysis: string;
  solutionApproach: string;
  targetMarket: string;
  competitiveAdvantage: string;
  marketAnalysis: {
    size: string;
    growth: string;
    trends: string;
  };
  zspiAnalysis: {
    technology: { score: number; reasoning: string };
    market: { score: number; reasoning: string };
    team: { score: number; reasoning: string };
    funding: { score: number; reasoning: string };
    networking: { score: number; reasoning: string };
  };
  investmentHighlights: string[];
  implementationPlan: {
    roadmap: string;
    budget: string;
    timeline: string;
  };
  riskAssessment: {
    technical: string;
    market: string;
    financial: string;
    regulatory: string;
  };
  recommendations: {
    immediate: string[];
    shortTerm: string[];
    longTerm: string[];
  };
}

interface IdeaHistory {
  id: string;
  idea: string;
  companyName: string;
  executiveSummary: string;
  zspiScore: number;
  createdAt: string;
}

interface SummaryCard {
  serviceName: string;
  vision: string;
  problemDefinition: string;
  solution: string;
  targetCustomer: string;
  revenueModel: string;
  marketPotential: string;
}

export default function Review() {
  const [idea, setIdea] = useState('');
  const [deepAnalysis, setDeepAnalysis] = useState<DeepAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentView, setCurrentView] = useState<'summary' | 'narrative'>('summary');
  const [ideaHistory, setIdeaHistory] = useState<IdeaHistory[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('ideaHistory');
    if (savedHistory) {
      setIdeaHistory(JSON.parse(savedHistory));
    }
  }, []);

  const calculateZSPIScore = (analysis: DeepAnalysis) => {
    const scores = analysis.zspiAnalysis;
    return Math.round((scores.technology.score + scores.market.score + scores.team.score + scores.funding.score + scores.networking.score) / 5);
  };

  const startAnalysis = async (ideaText: string) => {
    setIsAnalyzing(true);
    
    try {
      const response = await fetch('/api/analyze-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea: ideaText }),
      });

      if (!response.ok) throw new Error('Analysis failed');

      const data = await response.json();
      setDeepAnalysis(data.analysis);

      const historyItem: IdeaHistory = {
        id: Date.now().toString(),
        idea: ideaText,
        companyName: data.analysis.companyName,
        executiveSummary: data.analysis.executiveSummary.substring(0, 100) + '...',
        zspiScore: calculateZSPIScore(data.analysis),
        createdAt: new Date().toLocaleDateString('ko-KR')
      };

      const newHistory = [historyItem, ...ideaHistory.slice(0, 2)];
      setIdeaHistory(newHistory);
      localStorage.setItem('ideaHistory', JSON.stringify(newHistory));

    } catch (error) {
      console.error('분석 실패:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    const storedIdea = localStorage.getItem('businessIdea');
    const defaultIdea = "반려동물을 위한 IoT 건강관리 서비스를 개발하고 싶습니다.";
    
    if (storedIdea) {
      setIdea(storedIdea);
      setTimeout(() => startAnalysis(storedIdea), 500);
    } else {
      setIdea(defaultIdea);
      setTimeout(() => startAnalysis(defaultIdea), 1000);
    }
  }, []);

  const handleDeepAnalysis = () => {
    startAnalysis(idea);
  };

  const exportReport = async () => {
    if (!deepAnalysis) return;
    
    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).default;
      
      const overallScore = Math.round(
        Object.values(deepAnalysis.zspiAnalysis).reduce((sum, item) => sum + item.score, 0) / 5
      );
      
      const today = new Date();
      const dateStr = today.toLocaleDateString('ko-KR');
      const fileName = `${deepAnalysis.companyName}_사업계획서_${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`;

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2);

      // 페이지 1: 표지
      const createTitlePage = () => {
        pdf.setFillColor(59, 130, 246);
        pdf.rect(0, 0, pageWidth, 80, 'F');
        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(28);
        pdf.setFont('helvetica', 'bold');
        pdf.text(deepAnalysis.companyName, pageWidth / 2, 35, { align: 'center' });
        pdf.setFontSize(16);
        pdf.setFont('helvetica', 'normal');
        pdf.text('사업계획서 & 투자제안서', pageWidth / 2, 60, { align: 'center' });
        pdf.setFillColor(102, 126, 234);
        pdf.rect(margin, 100, contentWidth, 40, 'F');
        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(22);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`🏆 종합 Z-SPI 점수: ${overallScore}/100`, pageWidth / 2, 125, { align: 'center' });
        pdf.setTextColor(0, 0, 0);
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`생성일: ${dateStr}`, pageWidth / 2, 180, { align: 'center' });
        pdf.text('발행처: 레독스생명공학(주)', pageWidth / 2, 195, { align: 'center' });
      };

      // 페이지 2: Executive Summary
      const createExecutiveSummary = () => {
        pdf.addPage();
        pdf.setFillColor(240, 248, 255);
        pdf.rect(margin, 40, contentWidth, 20, 'F');
        pdf.setTextColor(30, 64, 175);
        pdf.setFontSize(18);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Executive Summary', margin + 10, 53);
        const summaryText = deepAnalysis.executiveSummary;
        const lines = pdf.splitTextToSize(summaryText, contentWidth - 20);
        const boxHeight = Math.max(80, lines.length * 8 + 30);
        pdf.setFillColor(248, 250, 252);
        pdf.rect(margin, 70, contentWidth, boxHeight, 'F');
        pdf.setDrawColor(209, 213, 219);
        pdf.setLineWidth(0.5);
        pdf.rect(margin, 70, contentWidth, boxHeight);
        pdf.setTextColor(0, 0, 0);
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'normal');
        lines.forEach((line: string, index: number) => {
          pdf.text(line, margin + 10, 85 + (index * 8));
        });
      };

      // 페이지 3: 사업 개요
      const createBusinessOverview = () => {
        pdf.addPage();
        pdf.setFillColor(240, 248, 255);
        pdf.rect(margin, 40, contentWidth, 20, 'F');
        pdf.setTextColor(30, 64, 175);
        pdf.setFontSize(18);
        pdf.setFont('helvetica', 'bold');
        pdf.text('1. 사업 개요', margin + 10, 53);
        let yPos = 80;
        
        const addSubSection = (title: string, content: string, yPosition: number) => {
          pdf.setFillColor(229, 231, 235);
          pdf.rect(margin, yPosition, contentWidth, 15, 'F');
          pdf.setTextColor(55, 65, 81);
          pdf.setFontSize(14);
          pdf.setFont('helvetica', 'bold');
          pdf.text(title, margin + 8, yPosition + 10);
          const contentLines = pdf.splitTextToSize(content, contentWidth - 20);
          const contentHeight = contentLines.length * 7 + 20;
          pdf.setFillColor(249, 250, 251);
          pdf.rect(margin, yPosition + 15, contentWidth, contentHeight, 'F');
          pdf.setDrawColor(209, 213, 219);
          pdf.setLineWidth(0.3);
          pdf.rect(margin, yPosition + 15, contentWidth, contentHeight);
          pdf.setTextColor(0, 0, 0);
          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'normal');
          contentLines.forEach((line: string, index: number) => {
            pdf.text(line, margin + 10, yPosition + 28 + (index * 7));
          });
          return yPosition + 15 + contentHeight + 10;
        };
        
        yPos = addSubSection('💡 비전', deepAnalysis.vision, yPos);
        yPos = addSubSection('🎯 문제 분석', deepAnalysis.problemAnalysis, yPos);
        if (yPos > 220) { pdf.addPage(); yPos = 40; }
        addSubSection('⚡ 솔루션 접근법', deepAnalysis.solutionApproach, yPos);
      };

      // 페이지 4: Z-SPI 분석표
      const createZSPIAnalysis = () => {
        pdf.addPage();
        pdf.setFillColor(240, 248, 255);
        pdf.rect(margin, 40, contentWidth, 20, 'F');
        pdf.setTextColor(30, 64, 175);
        pdf.setFontSize(18);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Z-SPI™ 성공 예측 지수', margin + 10, 53);
        const tableY = 80;
        const rowHeight = 25;
        const colWidths = [50, 30, 90];
        pdf.setFillColor(102, 126, 234);
        pdf.rect(margin, tableY, contentWidth, rowHeight, 'F');
        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('평가 항목', margin + 5, tableY + 16);
        pdf.text('점수', margin + colWidths[0] + 10, tableY + 16);
        pdf.text('분석 내용', margin + colWidths[0] + colWidths[1] + 5, tableY + 16);
        const zspiItems = [
          { label: '🔧 기술력', key: 'technology', color: [220, 38, 38] },
          { label: '📈 시장성', key: 'market', color: [5, 150, 105] },
          { label: '👥 팀역량', key: 'team', color: [139, 92, 246] },
          { label: '💰 자금조달', key: 'funding', color: [245, 158, 11] },
          { label: '🌐 네트워킹', key: 'networking', color: [99, 102, 241] }
        ];
        zspiItems.forEach((item, index) => {
          const data = deepAnalysis.zspiAnalysis[item.key as keyof typeof deepAnalysis.zspiAnalysis];
          const rowY = tableY + rowHeight + (index * rowHeight);
          pdf.setFillColor(index % 2 === 0 ? 255 : 248, index % 2 === 0 ? 255 : 250, index % 2 === 0 ? 255 : 252);
          pdf.rect(margin, rowY, contentWidth, rowHeight, 'F');
          pdf.setDrawColor(209, 213, 219);
          pdf.setLineWidth(0.3);
          pdf.rect(margin, rowY, contentWidth, rowHeight);
          pdf.setTextColor(0, 0, 0);
          pdf.setFontSize(11);
          pdf.setFont('helvetica', 'normal');
          pdf.text(item.label, margin + 5, rowY + 16);
          pdf.setTextColor(item.color[0], item.color[1], item.color[2]);
          pdf.setFontSize(14);
          pdf.setFont('helvetica', 'bold');
          pdf.text(`${data.score}점`, margin + colWidths[0] + 10, rowY + 16);
          pdf.setTextColor(0, 0, 0);
          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'normal');
          const reasoningLines = pdf.splitTextToSize(data.reasoning, 80);
          pdf.text(reasoningLines[0], margin + colWidths[0] + colWidths[1] + 5, rowY + 16);
        });
        const totalY = tableY + rowHeight * 6 + 20;
        pdf.setFillColor(240, 248, 255);
        pdf.rect(margin, totalY, contentWidth, 25, 'F');
        pdf.setTextColor(30, 64, 175);
        pdf.setFontSize(16);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`🏆 종합 Z-SPI 점수: ${overallScore}/100`, pageWidth / 2, totalY + 16, { align: 'center' });
      };

      // 페이지 5: 투자 포인트
      const createInvestmentPoints = () => {
        pdf.addPage();
        pdf.setFillColor(240, 248, 255);
        pdf.rect(margin, 40, contentWidth, 20, 'F');
        pdf.setTextColor(30, 64, 175);
        pdf.setFontSize(18);
        pdf.setFont('helvetica', 'bold');
        pdf.text('💎 투자 포인트', margin + 10, 53);
        let yPos = 80;
        deepAnalysis.investmentHighlights.forEach((highlight, index) => {
          pdf.setFillColor(240, 253, 244);
          pdf.rect(margin, yPos, contentWidth, 35, 'F');
          pdf.setDrawColor(16, 185, 129);
          pdf.setLineWidth(2);
          pdf.line(margin, yPos, margin, yPos + 35);
          pdf.setFillColor(16, 185, 129);
          pdf.circle(margin + 15, yPos + 17, 8, 'F');
          pdf.setTextColor(255, 255, 255);
          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text(`${index + 1}`, margin + 15, yPos + 20, { align: 'center' });
          pdf.setTextColor(0, 0, 0);
          pdf.setFontSize(11);
          pdf.setFont('helvetica', 'normal');
          const lines = pdf.splitTextToSize(highlight, contentWidth - 40);
          lines.forEach((line: string, lineIndex: number) => {
            pdf.text(line, margin + 30, yPos + 15 + (lineIndex * 6));
          });
          yPos += 45;
        });
      };

      // 마지막 페이지: 발행처 정보
      const createFooterPage = () => {
        pdf.addPage();
        const centerY = pageHeight / 2;
        pdf.setFillColor(248, 250, 252);
        pdf.rect(margin, centerY - 50, contentWidth, 100, 'F');
        pdf.setDrawColor(209, 213, 219);
        pdf.setLineWidth(1);
        pdf.rect(margin, centerY - 50, contentWidth, 100);
        pdf.setTextColor(0, 0, 0);
        pdf.setFontSize(16);
        pdf.setFont('helvetica', 'bold');
        pdf.text('📍 발행처: 레독스생명공학(주)', pageWidth / 2, centerY - 20, { align: 'center' });
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`📅 생성일: ${dateStr}`, pageWidth / 2, centerY, { align: 'center' });
        pdf.text('☎️ 010-4703-7582 | 📧 redoxbio@naver.com', pageWidth / 2, centerY + 15, { align: 'center' });
        pdf.setFontSize(10);
        pdf.setTextColor(107, 114, 128);
        pdf.text('Z-SPI™ AI 분석 리포트', pageWidth / 2, centerY + 35, { align: 'center' });
      };

      createTitlePage();
      createExecutiveSummary();
      createBusinessOverview();
      createZSPIAnalysis();
      createInvestmentPoints();
      createFooterPage();

      pdf.save(`${fileName}.pdf`);

    } catch (error) {
      console.error('PDF 생성 오류:', error);
      
      const textContent = [
        `${deepAnalysis.companyName} 사업계획서 & 투자제안서`,
        'Z-SPI™ AI 분석 리포트', '',
        'Executive Summary',
        deepAnalysis.executiveSummary, '',
        '1. 사업 개요',
        `비전: ${deepAnalysis.vision}`,
        `문제 분석: ${deepAnalysis.problemAnalysis}`,
        `솔루션: ${deepAnalysis.solutionApproach}`, '',
        '2. 시장 분석',
        `타겟 시장: ${deepAnalysis.targetMarket}`,
        `시장 규모: ${deepAnalysis.marketAnalysis.size}`,
        `경쟁 우위: ${deepAnalysis.competitiveAdvantage}`, '',
        '3. Z-SPI™ 성공 예측 지수',
        ...Object.entries(deepAnalysis.zspiAnalysis).map(([key, data]) => {
          const labels: Record<string, string> = {
            technology: '기술력', market: '시장성', team: '팀역량',
            funding: '자금조달', networking: '네트워킹'
          };
          return `${labels[key]}: ${data.score}점 - ${data.reasoning}`;
        }),
        `종합 Z-SPI 점수: ${Math.round(Object.values(deepAnalysis.zspiAnalysis).reduce((sum, item) => sum + item.score, 0) / 5)}/100`, '',
        '4. 투자 포인트',
        ...deepAnalysis.investmentHighlights.map((highlight, i) => `${i + 1}. ${highlight}`), '',
        '5. 실행 계획',
        `로드맵: ${deepAnalysis.implementationPlan.roadmap}`,
        `예산: ${deepAnalysis.implementationPlan.budget}`, '',
        `생성일: ${new Date().toLocaleDateString('ko-KR')}`,
        '레독스생명공학(주) ZINO Search'
      ].join('\n');

      const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${deepAnalysis.companyName}_사업계획서.txt`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  const zspiScores = deepAnalysis ? {
    technology: deepAnalysis.zspiAnalysis.technology.score,
    market: deepAnalysis.zspiAnalysis.market.score,
    team: deepAnalysis.zspiAnalysis.team.score,
    funding: deepAnalysis.zspiAnalysis.funding.score,
    networking: deepAnalysis.zspiAnalysis.networking.score
  } : null;

  const overallScore = zspiScores
    ? Math.round(Object.values(zspiScores).reduce((sum, score) => sum + score, 0) / 5)
    : 0;

  const renderHistoryItem = (item: IdeaHistory) => (
    <Card key={item.id} className="mb-3 cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => setIdea(item.idea)}>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h4 className="font-semibold text-sm text-gray-900 dark:text-white">{item.companyName}</h4>
          <Badge variant="secondary" className="text-xs">Z-SPI {item.zspiScore}</Badge>
        </div>
        <p className="text-xs text-gray-600 dark:text-gray-300 mb-2">{item.executiveSummary}</p>
        <p className="text-xs text-gray-400">{item.createdAt}</p>
      </CardContent>
    </Card>
  );

  const renderSummaryCard = (summaryCard: SummaryCard) => (
    <div className="grid grid-cols-1 gap-4">
      <Card className="bg-white/95 backdrop-blur-sm ring-1 ring-gray-200/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold text-blue-600">IR 요약 카드</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-1">서비스명</h4>
              <p className="text-sm text-gray-600">{summaryCard.serviceName}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-1">비전</h4>
              <p className="text-sm text-gray-600">{summaryCard.vision}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-1">문제정의</h4>
              <p className="text-sm text-gray-600">{summaryCard.problemDefinition}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-1">해결방안</h4>
              <p className="text-sm text-gray-600">{summaryCard.solution}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-1">핵심 고객</h4>
              <p className="text-sm text-gray-600">{summaryCard.targetCustomer}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-1">수익모델</h4>
              <p className="text-sm text-gray-600">{summaryCard.revenueModel}</p>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-1">시장성</h4>
            <p className="text-sm text-gray-600">{summaryCard.marketPotential}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const generateSummaryCard = (analysis: DeepAnalysis): SummaryCard => ({
    serviceName: analysis.companyName,
    vision: analysis.vision,
    problemDefinition: analysis.problemAnalysis,
    solution: analysis.solutionApproach,
    targetCustomer: analysis.targetMarket,
    revenueModel: "구독형 모델 (월 9,900원)",
    marketPotential: analysis.marketAnalysis.size
  });

  const ZSPIRadarChart = ({ scores }: { scores: any }) => {
    const items = [
      { label: '기술력', key: 'technology', color: '#dc2626' },
      { label: '시장성', key: 'market', color: '#059669' },
      { label: '팀역량', key: 'team', color: '#8b5cf6' },
      { label: '자금조달', key: 'funding', color: '#f59e0b' },
      { label: '네트워킹', key: 'networking', color: '#6366f1' }
    ];

    const createPolygonPoints = (scores: any) => {
      const center = 75;
      const maxRadius = 50;
      const angleStep = (2 * Math.PI) / 5;
      return items.map((item, index) => {
        const score = scores[item.key] || 0;
        const radius = (score / 100) * maxRadius;
        const angle = index * angleStep - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        return `${x},${y}`;
      }).join(' ');
    };

    return (
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <h4 className="text-sm font-semibold text-gray-700 mb-3 text-center">Z-SPI™ 레이더 차트</h4>
        <div className="flex justify-center">
          <svg width="150" height="150" viewBox="0 0 150 150">
            {[1, 2, 3, 4, 5].map(level => (
              <polygon
                key={level}
                points={createPolygonPoints({ technology: level * 20, market: level * 20, team: level * 20, funding: level * 20, networking: level * 20 })}
                fill="none" stroke="#e5e7eb" strokeWidth="1"
              />
            ))}
            {items.map((item, index) => {
              const angle = index * (2 * Math.PI / 5) - Math.PI / 2;
              const endX = 75 + 50 * Math.cos(angle);
              const endY = 75 + 50 * Math.sin(angle);
              return <line key={item.key} x1="75" y1="75" x2={endX} y2={endY} stroke="#e5e7eb" strokeWidth="1" />;
            })}
            <polygon points={createPolygonPoints(scores)} fill="rgba(59, 130, 246, 0.3)" stroke="#3b82f6" strokeWidth="2" />
            {items.map((item, index) => {
              const score = scores[item.key] || 0;
              const radius = (score / 100) * 50;
              const angle = index * (2 * Math.PI / 5) - Math.PI / 2;
              const x = 75 + radius * Math.cos(angle);
              const y = 75 + radius * Math.sin(angle);
              return <circle key={item.key} cx={x} cy={y} r="3" fill={item.color} />;
            })}
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          {items.map(item => (
            <div key={item.key} className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
              <span className="text-xs text-gray-600">{item.label}</span>
              <span className="text-xs font-bold text-gray-800">{scores[item.key]}점</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">
            지노형 아이템 분석
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
            AI 기반 사업 아이템 심층 분석 및 Z-SPI™ 성공 예측
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* 메인 분석 영역 */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <Card className="shadow-lg border-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm ring-1 ring-gray-200/20 dark:ring-gray-700/20">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <Edit3 className="w-5 h-5 text-red-500" />
                  새로운 내용 삽입
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="30자 이상의 사업 아이디어를 입력해주세요..."
                  className="min-h-[120px] resize-none border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={handleDeepAnalysis}
                    disabled={isAnalyzing || idea.length < 30}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2.5 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    {isAnalyzing ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>분석 중...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <BarChart3 className="w-4 h-4" />
                        <span>지노형 분석 시작</span>
                      </div>
                    )}
                  </Button>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  현재 {idea.length}자 입력됨 (최소 30자 필요)
                </div>
              </CardContent>
            </Card>

            {deepAnalysis && (
              <Card className="shadow-lg border-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm ring-1 ring-gray-200/20 dark:ring-gray-700/20">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <CardTitle className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                      지노형 아이템 요약
                    </CardTitle>
                    <Button
                      onClick={exportReport}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      분석 결과 다운로드
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs value={currentView} onValueChange={(value) => setCurrentView(value as 'summary' | 'narrative')}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="summary">IR 요약카드</TabsTrigger>
                      <TabsTrigger value="narrative">확장 서술</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="summary" className="mt-6">
                      {renderSummaryCard(generateSummaryCard(deepAnalysis))}
                    </TabsContent>
                    
                    <TabsContent value="narrative" className="mt-6">
                      <div className="space-y-6">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-700">
                          <h3 className="text-lg font-bold text-blue-800 dark:text-blue-200 mb-3">Executive Summary</h3>
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{deepAnalysis.executiveSummary}</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">비전</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{deepAnalysis.vision}</p>
                          </div>
                          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">문제 분석</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{deepAnalysis.problemAnalysis}</p>
                          </div>
                          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">솔루션</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{deepAnalysis.solutionApproach}</p>
                          </div>
                          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">타겟 시장</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{deepAnalysis.targetMarket}</p>
                          </div>
                        </div>
                        <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-700">
                          <h3 className="text-lg font-bold text-green-800 dark:text-green-200 mb-4">투자 포인트</h3>
                          <div className="space-y-3">
                            {deepAnalysis.investmentHighlights.map((highlight, index) => (
                              <div key={index} className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                  {index + 1}
                                </div>
                                <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">{highlight}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )}
          </div>

          {/* 사이드바 */}
          <div className="space-y-4 sm:space-y-6">
            {zspiScores && (
              <Card className="shadow-lg border-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm ring-1 ring-gray-200/20 dark:ring-gray-700/20">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-purple-600 dark:text-purple-400">
                    Z-SPI™ 성공 예측 지수
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                      {overallScore}/100
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">종합 점수</p>
                  </div>
                  
                  <ZSPIRadarChart scores={zspiScores} />
                  
                  <div className="space-y-3">
                    {Object.entries(zspiScores).map(([key, score]) => {
                      const labels: Record<string, string> = {
                        technology: '기술력', market: '시장성', team: '팀역량',
                        funding: '자금조달', networking: '네트워킹'
                      };
                      const colors: Record<string, string> = {
                        technology: 'bg-red-500', market: 'bg-green-500',
                        team: 'bg-purple-500', funding: 'bg-yellow-500', networking: 'bg-indigo-500'
                      };
                      return (
                        <div key={key} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{labels[key]}</span>
                            <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{score}점</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${colors[key]} transition-all duration-500 ease-out`}
                              style={{ width: `${score}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {deepAnalysis && (
                    <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <h4 className="font-semibold text-gray-700 dark:text-gray-300 text-sm">분석 요약</h4>
                      {Object.entries(deepAnalysis.zspiAnalysis).map(([key, data]) => {
                        const labels: Record<string, string> = {
                          technology: '기술력', market: '시장성', team: '팀역량',
                          funding: '자금조달', networking: '네트워킹'
                        };
                        return (
                          <div key={key} className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{labels[key]}</span>
                              <span className="text-xs font-bold text-purple-600 dark:text-purple-400">{data.score}점</span>
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{data.reasoning}</p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {ideaHistory.length > 0 && (
              <Card className="shadow-lg border-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm ring-1 ring-gray-200/20 dark:ring-gray-700/20">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                    <History className="w-5 h-5" />
                    최근 분석 이력
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {ideaHistory.map(renderHistoryItem)}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}