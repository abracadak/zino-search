import React, { useState } from "react";
import { Button } from "@/components/ui/button";

interface HeroInputProps {
  onSubmit: (idea: string) => void;
  loading: boolean;
}

export default function HeroInput({ onSubmit, loading }: HeroInputProps) {
  const [idea, setIdea] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (idea.trim().length >= 10) {
      onSubmit(idea.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          창업 아이디어를 입력하세요 (최소 10자)
        </label>
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="예: 반려동물 건강을 실시간 모니터링하는 IoT 웨어러블 디바이스를 개발하고 싶습니다..."
          className="w-full min-h-[120px] p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
          disabled={loading}
        />
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-gray-500">
            {idea.length}자 입력됨 {idea.length < 10 && "(최소 10자 필요)"}
          </span>
          <Button
            type="submit"
            disabled={loading || idea.trim().length < 10}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                분석 중...
              </span>
            ) : (
              "Z-SPI™ 분석 시작"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
