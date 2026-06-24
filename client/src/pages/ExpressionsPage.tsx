/*
 * 수다English 표현 사전 페이지
 * 에듀마가진 스타일: 카드 그리드 + 카테고리 필터
 * 전 카드의 expressions를 모아 검색·분류 가능한 어휘장으로 제공
 */
import { useState } from "react";
import { Search, Zap } from "lucide-react";
import Layout from "@/components/Layout";
import { trendExpressionsTyped as trendExpressions, type TrendExpression, categories } from "@/lib/data";
import { cn } from "@/lib/utils";

function ExpressionCard({ expr }: { expr: TrendExpression }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="card-flip-container h-48 cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div className={cn("card-flip-inner", flipped && "flipped")}>
        {/* 앞면 */}
        <div className="card-front bg-white rounded-2xl border border-border p-5 flex flex-col justify-between suda-card">
          <div>
            <div className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border mb-3 bg-muted text-muted-foreground">
              {expr.category}
            </div>
            <div className="text-2xl font-bold es-text mb-1" style={{ color: "oklch(0.25 0.07 255)" }}>
              {expr.word}
            </div>
            {expr.reading && (
              <div className="text-sm text-muted-foreground">{expr.reading}</div>
            )}
          </div>
          <div className="text-xs text-muted-foreground text-right">탭하여 뒤집기 →</div>
        </div>

        {/* 뒷면 */}
        <div
          className="card-back rounded-2xl p-5 flex flex-col justify-between"
          style={{ backgroundColor: "oklch(0.25 0.07 255)" }}
        >
          <div>
            <div className="text-white/60 text-xs mb-2">뜻</div>
            <p className="text-white font-semibold text-base mb-3">{expr.meaning}</p>
            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-white/90 text-sm es-text mb-1">{expr.example}</p>
              <p className="text-white/60 text-xs">{expr.translation}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExpressionsPage() {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("전체");

  const catOptions = ["전체", ...categories.map((c) => c.id)];

  const filtered = trendExpressions.filter((expr) => {
    const q = search.toLowerCase();
    const matchSearch = search === "" ||
      expr.word.toLowerCase().includes(q) ||
      expr.meaning.includes(search) ||
      expr.reading.toLowerCase().includes(q);
    const matchCat = filterCategory === "전체" || expr.category === filterCategory;
    return matchSearch && matchCat;
  });

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-4 lg:p-6">
        {/* 헤더 */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "oklch(0.49 0.15 64 / 0.15)" }}
            >
              <Zap className="w-5 h-5" style={{ color: "oklch(0.46 0.20 22)" }} />
            </div>
            <div>
              <h1 className="text-xl font-bold">표현 사전</h1>
              <p className="text-sm text-muted-foreground">Expression Dictionary</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            전체 카드에서 뽑은 실전 영어 표현 모음입니다. 카드를 탭하면 뜻과 예문을 확인할 수 있어요.
          </p>
        </div>

        {/* 검색 & 필터 */}
        <div className="bg-white rounded-2xl border border-border p-4 mb-6">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="표현 검색... (예: catch up, 약속)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2"
              style={{ "--tw-ring-color": "oklch(0.25 0.07 255 / 0.3)" } as React.CSSProperties}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {catOptions.map((c) => (
              <button
                key={c}
                onClick={() => setFilterCategory(c)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150",
                  filterCategory === c
                    ? "text-white"
                    : "bg-muted text-muted-foreground hover:bg-secondary"
                )}
                style={filterCategory === c ? { backgroundColor: "oklch(0.25 0.07 255)" } : {}}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* 카드 그리드 */}
        <div className="text-sm text-muted-foreground mb-3">{filtered.length}개 표현</div>
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-4xl mb-3">🔍</p>
            <p>검색 결과가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((expr, i) => (
              <div key={`${expr.word}-${i}`} className={cn("animate-float-in", `stagger-${Math.min(i + 1, 5)}`)}>
                <ExpressionCard expr={expr} />
              </div>
            ))}
          </div>
        )}

        {/* 사용 팁 */}
        <div
          className="mt-8 rounded-2xl p-5"
          style={{ background: "linear-gradient(135deg, oklch(0.25 0.07 255 / 0.06) 0%, oklch(0.49 0.15 64 / 0.06) 100%)", border: "1px solid oklch(0.25 0.07 255 / 0.1)" }}
        >
          <h3 className="font-semibold mb-3">💡 표현 학습 팁</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
            <div>
              <strong className="text-foreground">예문과 함께 통째로 외우기</strong>
              <p>단어 하나가 아니라 예문 전체를 입에 붙이면 실전에서 바로 나옵니다.</p>
            </div>
            <div>
              <strong className="text-foreground">발음기호 확인</strong>
              <p>IPA 표기를 보고 정확한 발음으로 연습하세요.</p>
            </div>
            <div>
              <strong className="text-foreground">카테고리별 묶어 학습</strong>
              <p>같은 주제의 표현을 모아서 보면 맥락이 잡힙니다.</p>
            </div>
            <div>
              <strong className="text-foreground">직역 vs 자연스러운 표현</strong>
              <p>한국어 직역이 아닌 영어다운 표현 방식에 주목하세요.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
