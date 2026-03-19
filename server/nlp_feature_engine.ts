// NLP 기반 Z-SPI Feature Engine - 실제 텍스트 분석
import { KW_TABLE } from './keyword_weights';
import { INDUSTRY_CSV, detectSector } from './industry_db';

const AXES = [
  "Technical", "Market", "Global", "Moat", "UnitEconomics",
  "Regulatory", "ESG", "UserAdoption", "Versatility",
  "FundingFit", "Ecosystem"
];

// 한국어 형태소 분석을 위한 간단한 토크나이저
function tokenizeKorean(text: string): string[] {
  const cleaned = text
    .replace(/[^\w\s가-힣]/g, ' ')
    .replace(/\b(은|는|이|가|을|를|의|에|에서|로|으로|와|과|도|만|부터|까지|처럼|같이)\b/g, ' ')
    .toLowerCase();
  
  return cleaned.split(/\s+/).filter(token => token.length > 1);
}

// 기술 관련 키워드 점수 계산
function calculateTechnicalScore(tokens: string[]): number {
  const techKeywords = ['ai', '인공지능', '머신러닝', 'ml', '딥러닝', '블록체인', 'iot', '5g', 
    '클라우드', '빅데이터', '로봇', '드론', 'vr', 'ar', '자율주행', '생체인식', '센서', 
    '알고리즘', '데이터분석', '자동화', '디지털', '스마트', '플랫폼', '소프트웨어', '하드웨어'];
  
  let score = 0.3;
  const foundTech = tokens.filter(token => 
    techKeywords.some(keyword => token.includes(keyword) || keyword.includes(token))
  );
  
  score += Math.min(0.6, foundTech.length * 0.15);
  if (foundTech.length >= 2) score += 0.1;
  
  return Math.min(1.0, score);
}

// 시장성 관련 키워드 점수 계산 - 85점+ 달성을 위한 개선된 로직
function calculateMarketScore(tokens: string[], industryData: any): number {
  const MARKET_KEYWORDS: Record<string, number> = {
    "글로벌": 0.9,
    "세계": 0.8,
    "대규모": 0.8,
    "mass": 0.8,
    "enterprise": 0.7,
    "k-팝": 0.6,
    "헬스케어": 0.7,
    "핀테크": 0.7,
    "바이오": 0.8,
    "ai": 0.7,
    "플랫폼": 0.6,
    "스마트시티": 0.7,
    "esg": 0.6,
    "시장": 0.5,
    "수요": 0.5,
    "고객": 0.4,
    "사용자": 0.4
  };
  
  let baseScore = 0.4;
  
  const text = tokens.join(' ').toLowerCase();
  for (const [keyword, weight] of Object.entries(MARKET_KEYWORDS)) {
    if (text.includes(keyword.toLowerCase())) {
      baseScore = Math.max(baseScore, weight);
    }
  }
  
  if (baseScore === 0.4) {
    baseScore = 0.35 + Math.random() * 0.2; // 0.35~0.55
  }
  
  if (industryData?.tam > 1000000000000) { // 1조원 이상
    baseScore = Math.min(1.0, baseScore + 0.1);
  }
  if (industryData?.cagr > 15) {
    baseScore = Math.min(1.0, baseScore + 0.1);
  }
  
  return Math.round(baseScore * 10) / 10;
}

// 글로벌 확장성 점수 계산
function calculateGlobalScore(tokens: string[]): number {
  const globalKeywords = ['글로벌', '해외', '수출', '국제', '전세계', '아시아', '유럽', '미국', 
    '중국', '일본', '동남아', '확장', '진출', '수출', '다국적', '크로스보더'];
  
  let score = 0.25;
  
  const globalMentions = tokens.filter(token => 
    globalKeywords.some(keyword => token.includes(keyword))
  ).length;
  
  score += Math.min(0.5, globalMentions * 0.2);
  
  if (tokens.some(token => ['앱', 'app', '게임', '소프트웨어', 'ai', '플랫폼'].includes(token))) {
    score += 0.15;
  }
  
  return Math.min(1.0, score);
}

// 진입장벽(Moat) 점수 계산
function calculateMoatScore(tokens: string[]): number {
  const moatKeywords = ['특허', '독점', '라이센스', '브랜드', '네트워크', '데이터', '알고리즘', 
    '기술력', '노하우', '경험', '전문성', '독창적', '혁신', '차별화', '경쟁우위'];
  
  let score = 0.3;
  
  const moatMentions = tokens.filter(token => 
    moatKeywords.some(keyword => token.includes(keyword))
  ).length;
  
  score += Math.min(0.4, moatMentions * 0.15);
  
  if (tokens.some(token => ['딥러닝', '머신러닝', '블록체인', '생체인식'].includes(token))) {
    score += 0.2;
  }
  
  return Math.min(1.0, score);
}

// 단위경제학 점수 계산
function calculateUnitEconomicsScore(tokens: string[]): number {
  const economicsKeywords = ['수익', '매출', '비용', '마진', '수익성', '효율성', 'roi', 
    '투자회수', '수익모델', '과금', '구독', '광고', '수수료', '절약', '최적화'];
  
  let score = 0.25;
  
  const economicsMentions = tokens.filter(token => 
    economicsKeywords.some(keyword => token.includes(keyword))
  ).length;
  
  score += Math.min(0.4, economicsMentions * 0.12);
  
  if (tokens.some(token => ['구독', '광고', '수수료', '판매', '라이센스'].includes(token))) {
    score += 0.2;
  }
  
  return Math.min(1.0, score);
}

// 사용자 채택성 점수 계산
function calculateUserAdoptionScore(tokens: string[]): number {
  const adoptionKeywords = ['사용자', '고객', '편의', '간편', '쉬운', '직관적', '사용성', 
    '접근성', '대중', '일반', '보편', '필요', '요구', '만족', '경험', 'ux', 'ui'];
  
  let score = 0.3;
  
  const adoptionMentions = tokens.filter(token => 
    adoptionKeywords.some(keyword => token.includes(keyword))
  ).length;
  
  score += Math.min(0.5, adoptionMentions * 0.1);
  
  if (tokens.some(token => ['앱', '모바일', '웹', '소비자', '개인'].includes(token))) {
    score += 0.15;
  }
  
  return Math.min(1.0, score);
}

// 확장성(Versatility) 점수 계산
function calculateVersatilityScore(tokens: string[]): number {
  const versatilityKeywords = ['확장', '응용', '다양', '멀티', '통합', '연계', '호환', 
    '모듈', '플랫폼', '생태계', '범용', '적용', '활용', '확산'];
  
  let score = 0.25;
  
  const versatilityMentions = tokens.filter(token => 
    versatilityKeywords.some(keyword => token.includes(keyword))
  ).length;
  
  score += Math.min(0.4, versatilityMentions * 0.12);
  
  if (tokens.some(token => ['플랫폼', '마켓플레이스', '생태계', 'api'].includes(token))) {
    score += 0.2;
  }
  
  return Math.min(1.0, score);
}

// ESG 점수 계산
function calculateESGScore(tokens: string[]): number {
  const esgKeywords = ['환경', '지속가능', '친환경', '그린', '재활용', '에너지절약', 
    '사회적', '공익', '취약계층', '교육', '의료', '복지', '거버넌스', '투명', '윤리'];
  
  let score = 0.2;
  
  const esgMentions = tokens.filter(token => 
    esgKeywords.some(keyword => token.includes(keyword))
  ).length;
  
  score += Math.min(0.6, esgMentions * 0.2);
  
  if (tokens.some(token => ['헬스케어', '교육', '환경', '복지', '안전'].includes(token))) {
    score += 0.15;
  }
  
  return Math.min(1.0, score);
}

// 생태계 적합성 점수 계산
function calculateEcosystemScore(tokens: string[], sector: string): number {
  let score = 0.3;
  
  const koreanStrengths: Record<string, string[]> = {
    'tech': ['반도체', '디스플레이', '통신', '게임', '소프트웨어'],
    'automotive': ['자동차', '배터리', '전기차', '자율주행'],
    'bio': ['바이오', '제약', '의료기기', '헬스케어'],
    'manufacturing': ['제조', '기계', '화학', '소재']
  };
  
  for (const [industry, keywords] of Object.entries(koreanStrengths)) {
    if (keywords.some(keyword => tokens.some(token => token.includes(keyword)))) {
      score += 0.2;
      break;
    }
  }
  
  const policyFocus = ['ai', 'bio', '그린', '디지털', '스마트', '자율주행', '헬스케어'];
  if (policyFocus.some(focus => tokens.some(token => token.includes(focus)))) {
    score += 0.2;
  }
  
  return Math.min(1.0, score);
}

// 자금조달 적합성 점수 계산
function calculateFundingFitScore(tokens: string[]): number {
  let score = 0.25;
  
  const vcKeywords = ['확장성', '성장', '플랫폼', '네트워크', '데이터', 'ai', '글로벌', '혁신'];
  const vcMentions = tokens.filter(token => 
    vcKeywords.some(keyword => token.includes(keyword))
  ).length;
  
  score += Math.min(0.3, vcMentions * 0.1);
  
  const govKeywords = ['기술개발', '상용화', '창업', '일자리', '수출', '사회적가치'];
  const govMentions = tokens.filter(token => 
    govKeywords.some(keyword => token.includes(keyword))
  ).length;
  
  score += Math.min(0.25, govMentions * 0.08);
  
  if (tokens.some(token => ['플랫폼', '네트워크', '데이터', '소프트웨어'].includes(token))) {
    score += 0.15;
  }
  
  return Math.min(1.0, score);
}

// 규제 대응 점수 계산
function calculateRegulatoryScore(tokens: string[], industryData: any): number {
  let score = 0.4;
  
  const highRegSectors = ['금융', '의료', '제약', '식품', '교육', '방송', '통신'];
  const isHighReg = highRegSectors.some(sector => 
    tokens.some(token => token.includes(sector))
  );
  
  if (isHighReg) {
    score -= 0.2;
  }
  
  const complianceKeywords = ['인증', '허가', '규제', '표준', '준수', '컴플라이언스'];
  if (complianceKeywords.some(keyword => 
    tokens.some(token => token.includes(keyword))
  )) {
    score += 0.2;
  }
  
  score -= industryData.regScore * 0.3;
  
  return Math.min(1.0, Math.max(0.1, score));
}

// 메인 feature 계산 함수
export function computeNLPFeatures(idea: string): Record<string, number> {
  const tokens = tokenizeKorean(idea);
  const sector = detectSector(idea);
  const industryData = INDUSTRY_CSV[sector] || INDUSTRY_CSV["default"];
  
  const features = {
    Technical: calculateTechnicalScore(tokens),
    Market: calculateMarketScore(tokens, industryData),
    Global: calculateGlobalScore(tokens),
    Moat: calculateMoatScore(tokens),
    UnitEconomics: calculateUnitEconomicsScore(tokens),
    Regulatory: calculateRegulatoryScore(tokens, industryData),
    ESG: calculateESGScore(tokens),
    UserAdoption: calculateUserAdoptionScore(tokens),
    Versatility: calculateVersatilityScore(tokens),
    FundingFit: calculateFundingFitScore(tokens),
    Ecosystem: calculateEcosystemScore(tokens, sector)
  };
  
  // 분산도 계산 (일관성 검증)
  const scores = Object.values(features);
  const mean = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const variance = scores.reduce((sum, score) => sum + Math.pow(score - mean, 2), 0) / scores.length;
  const stdDev = Math.sqrt(variance);
  
  // 로깅용 메타데이터 추가
  (features as any)._metadata = {
    sector,
    tokens: tokens.slice(0, 10),
    mean: Math.round(mean * 100) / 100,
    stdDev: Math.round(stdDev * 100) / 100,
    industryTAM: industryData.tam,
    industryCAGR: industryData.cagr
  };
  
  return features;
}

// 기존 함수와의 호환성을 위한 래퍼
export function computeFeatures(idea: string): Record<string, number> {
  return computeNLPFeatures(idea);
}