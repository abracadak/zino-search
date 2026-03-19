export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">창업자들의 후기</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "김대표", role: "AI 스타트업 대표", text: "Z-SPI™ 분석으로 투자유치에 성공했습니다. 사업계획서 자동 생성이 정말 편리해요." },
            { name: "이대표", role: "바이오 스타트업 대표", text: "정부 지원사업 매칭 기능 덕분에 3억원 R&D 자금을 확보했습니다." },
            { name: "박대표", role: "핀테크 스타트업 대표", text: "11축 분석이 투자자 미팅에서 큰 설득력을 발휘했습니다." },
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-6 text-left">
              <p className="text-gray-600 mb-4">"{item.text}"</p>
              <div className="font-semibold text-gray-900">{item.name}</div>
              <div className="text-sm text-gray-500">{item.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
