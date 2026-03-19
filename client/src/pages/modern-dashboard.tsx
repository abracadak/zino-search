import React from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Target, Users, Zap, ArrowRight } from "lucide-react";

export default function ModernDashboard() {
  const metrics = [
    { label: "Z-SPI™ 종합점수", value: "82", icon: <Target className="w-5 h-5" />, color: "text-blue-600" },
    { label: "매칭 지원사업", value: "12건", icon: <Zap className="w-5 h-5" />, color: "text-green-600" },
    { label: "사업계획서", value: "3건", icon: <TrendingUp className="w-5 h-5" />, color: "text-purple-600" },
    { label: "분석 이력", value: "8건", icon: <Users className="w-5 h-5" />, color: "text-orange-600" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            대시보드
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ZINO Search 대시보드</h1>
          <p className="text-gray-600">AI 기반 창업 성공 분석 현황을 한눈에 확인하세요</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((m, i) => (
            <Card key={i} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 rounded-lg bg-gray-50 ${m.color}`}>{m.icon}</div>
                </div>
                <div className={`text-3xl font-bold ${m.color} mb-1`}>{m.value}</div>
                <div className="text-sm text-gray-600">{m.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>빠른 실행</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/ideas">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 justify-between">
                  새 아이디어 분석하기 <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/grants">
                <Button variant="outline" className="w-full justify-between">
                  지원사업 찾기 <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/business-plan">
                <Button variant="outline" className="w-full justify-between">
                  사업계획서 보기 <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>최근 분석 이력</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { idea: "IoT 반려동물 헬스케어 플랫폼", score: 85, date: "2026-03-19" },
                  { idea: "AI 기반 맞춤형 교육 서비스", score: 78, date: "2026-03-18" },
                  { idea: "친환경 패키징 소재 개발", score: 72, date: "2026-03-17" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{item.idea}</p>
                      <p className="text-xs text-gray-500">{item.date}</p>
                    </div>
                    <Badge variant="secondary">{item.score}점</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
