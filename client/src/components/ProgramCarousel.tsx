import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Calendar, ArrowRight } from "lucide-react";

interface Program {
  name: string;
  budget: string;
  agency: string;
  match_score: number;
  deadline: string;
}

interface ProgramCarouselProps {
  programs: Program[];
}

export default function ProgramCarousel({ programs }: ProgramCarouselProps) {
  if (!programs || programs.length === 0) return null;

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        매칭된 정부 지원사업
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {programs.map((p, i) => (
          <Card key={i} className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-gray-900">{p.name}</h4>
                <Badge className="bg-blue-100 text-blue-800">
                  매칭 {p.match_score}%
                </Badge>
              </div>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  <span>{p.agency}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>마감: {p.deadline}</span>
                </div>
                <div className="font-semibold text-blue-600">
                  예산: {p.budget}
                </div>
              </div>
              <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">
                자세히 보기 <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
