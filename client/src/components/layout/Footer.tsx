import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-800 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-6 h-6 text-blue-400" />
            <span className="text-xl font-bold">ZINO Search</span>
          </div>
          
          <p className="text-gray-300 leading-relaxed mb-6 max-w-4xl mx-auto">
            창업은 재미있고 의미 있는 도전이어야 합니다.<br />
            정부의 창업지원 정책자금을 몰라 어려움을 겪었던 경험에서 출발한 지노서치는<br />
            여러분의 창업 아이디어가 성공적인 비즈니스로 성장할 수 있도록<br />
            창업 8단계에 걸쳐 최적의 로드맵과 맞춤형 지원 방안을 제안합니다.
          </p>
          
          <div className="flex justify-center space-x-6 text-sm text-gray-400 mb-6">
            <a href="#" className="hover:text-white transition-colors">고객센터</a>
            <span>ㅣ</span>
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            <span>ㅣ</span>
            <a href="#" className="hover:text-white transition-colors">회사소개</a>
          </div>
          
          <p className="text-sm text-gray-400 leading-relaxed">
            © 2026 세계미래전략연구소. 모든 권리 보유. Made with ❤️ for Korean startups.<br />
            창조지노 이진호 | 070-4042-5634 | benba@naer.com
          </p>
        </div>
      </div>
    </footer>
  );
}