import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export function UnifiedHeader() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getActiveClass = (path: string) => {
    return location === path
      ? 'text-blue-600 font-medium'
      : 'text-gray-600 hover:text-gray-900 transition-colors';
  };

  return (
    <header 
      className="bg-white border-b border-gray-200 elevation-1 state-layer" 
      role="banner"
      aria-label="메인 헤더"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-center">
          {/* 로고 섹션 */}
          <div className="absolute left-6 flex items-center gap-3">
            <Link href="/">
              <h1 className="text-2xl font-bold text-black" aria-level={1}>
                ZINO Search
              </h1>
            </Link>
            <span className="text-sm text-gray-700 font-medium" aria-label="플랫폼 설명">
              AI 기반 스타트업 성공 운영 시스템
            </span>
          </div>
          
          {/* Desktop Navigation - 중앙정렬 */}
          <nav 
            className="hidden md:flex items-center justify-center gap-6"
            role="navigation"
            aria-label="메인 네비게이션"
          >
            <Button 
              variant="ghost" 
              className="state-layer"
              aria-label="지원사업 찾기"
              asChild
            >
              <Link href="/grants">지원사업 찾기</Link>
            </Button>
            
            <Button 
              variant="ghost" 
              className="state-layer"
              aria-label="대시보드"
              asChild
            >
              <Link href="/modern-dashboard">대시보드</Link>
            </Button>
            
            <Button 
              className="bg-blue-600 hover:bg-blue-700"
              aria-label="무료 체험 시작"
              asChild
            >
              <Link href="/ideas">무료 체험</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden absolute right-6"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="메뉴 열기/닫기"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-100">
            <nav className="flex flex-col gap-2" role="navigation" aria-label="모바일 네비게이션">
              <Button 
                variant="ghost" 
                className="justify-start"
                onClick={() => setIsMenuOpen(false)}
                asChild
              >
                <Link href="/grants">지원사업 찾기</Link>
              </Button>
              
              <Button 
                variant="ghost" 
                className="justify-start"
                onClick={() => setIsMenuOpen(false)}
                asChild
              >
                <Link href="/modern-dashboard">대시보드</Link>
              </Button>
              
              <Button 
                className="bg-blue-600 hover:bg-blue-700 justify-start mt-2"
                onClick={() => setIsMenuOpen(false)}
                asChild
              >
                <Link href="/ideas">무료 체험</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}