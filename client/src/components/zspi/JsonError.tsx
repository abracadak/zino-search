import React from "react";

interface JsonErrorProps {
  error: string;
}

export function JsonError({ error }: JsonErrorProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-red-600 font-semibold">분석 오류</span>
      </div>
      <p className="text-red-700 text-sm">{error}</p>
      <p className="text-red-500 text-xs mt-2">
        다시 시도하거나, 아이디어를 좀 더 구체적으로 작성해 주세요.
      </p>
    </div>
  );
}
