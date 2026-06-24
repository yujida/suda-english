/*
 * 수다English 발음 클리닉 페이지 (/pronunciation)
 * 한국인이 어려워하는 영어 소리(R/L, F/P·V/B, TH, 모음 길이 등)를
 * 발음클리닉 카드의 pronunciationDrill 데이터로 정리한 인터랙티브 레퍼런스
 */
import { useState } from "react";
import { Link } from "wouter";
import { Volume2, ArrowRight, Check, X } from "lucide-react";
import Layout from "@/components/Layout";
import { cards, type Card, type MinimalPair } from "@/lib/data";
import { cn } from "@/lib/utils";

const BRAND = "oklch(0.25 0.07 255)";
const ACCENT = "oklch(0.46 0.20 22)";

// 발음클리닉 카드 중 실제 드릴 데이터가 있는 것만
const clinicCards: Card[] = cards.filter(
  (c) => c.category === "발음클리닉" && c.pronunciationDrill
);

// 한국인이 특히 어려워하는 대표 소리 (인트로용 요약)
const focusSounds = [
  { pair: "R / L", desc: "rice vs lice — 혀의 위치가 완전히 다릅니다. R은 혀가 입천장에 닿지 않고, L은 윗니 뒤에 닿아요." },
  { pair: "F / P · V / B", desc: "fan vs pan — F·V는 윗니로 아랫입술을 뭅니다. P·B는 두 입술을 터뜨려요." },
  { pair: "TH", desc: "think, this — 혀끝을 윗니와 아랫니 사이에 살짝 내밀어요. ㅅ·ㄷ로 대체하면 어색해요." },
  { pair: "긴 / 짧은 모음", desc: "sheep vs ship — 길이만이 아니라 입 긴장도가 달라요. 한국어엔 없는 구분입니다." },
];

function MinimalPairQuiz({ pairs }: { pairs: MinimalPair[] }) {
  const [picked, setPicked] = useState<Record<number, "A" | "B">>({});

  return (
    <div className="space-y-2">
      {pairs.map((q, i) => {
        const choice = picked[i];
        const correct = choice && choice === q.answer;
        return (
          <div
            key={i}
            className="rounded-xl p-3"
            style={{ backgroundColor: "oklch(0.25 0.07 255 / 0.05)", border: "1px solid oklch(0.25 0.07 255 / 0.12)" }}
          >
            <div className="flex gap-2">
              {(["A", "B"] as const).map((opt) => {
                const text = opt === "A" ? q.optionA : q.optionB;
                const isPicked = choice === opt;
                const showCorrect = choice && opt === q.answer;
                return (
                  <button
                    key={opt}
                    onClick={() => setPicked((p) => ({ ...p, [i]: opt }))}
                    className={cn(
                      "flex-1 py-2 px-3 rounded-lg text-sm font-semibold es-text border transition-all",
                      showCorrect
                        ? "border-green-400 bg-green-50 text-green-700"
                        : isPicked
                        ? "border-red-300 bg-red-50 text-red-600"
                        : "border-border bg-white hover:bg-muted"
                    )}
                  >
                    {text}
                    {showCorrect && <Check className="inline w-3.5 h-3.5 ml-1" />}
                    {isPicked && !showCorrect && <X className="inline w-3.5 h-3.5 ml-1" />}
                  </button>
                );
              })}
            </div>
            {choice && (
              <p className={cn("text-xs mt-2", correct ? "text-green-600" : "text-muted-foreground")}>
                💡 {q.hint}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ClinicCard({ card }: { card: Card }) {
  const drill = card.pronunciationDrill!;
  return (
    <div className="bg-white rounded-2xl border border-border overflow-hidden suda-card">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="font-bold text-base" style={{ color: BRAND }}>{card.titleKo}</h3>
            <p className="text-xs text-muted-foreground es-text">{card.titleEn}</p>
          </div>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-muted text-muted-foreground shrink-0">
            {card.level}
          </span>
        </div>

        {/* 타깃 소리 */}
        {drill.targetSounds && drill.targetSounds.length > 0 && (
          <div className="mb-4">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">🎯 소리 만드는 법</div>
            <div className="space-y-2">
              {drill.targetSounds.map((s, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="es-text font-bold text-sm shrink-0 w-12" style={{ color: ACCENT }}>{s.symbol}</span>
                  <div className="min-w-0">
                    <span className="text-sm font-medium">{s.label}</span>
                    <p className="text-xs text-muted-foreground">{s.howTo}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 최소 대립쌍 퀴즈 */}
        {drill.minimalPairQuiz && drill.minimalPairQuiz.length > 0 && (
          <div className="mb-4">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">🎧 최소 대립쌍 — 들리는 단어를 고르세요</div>
            <MinimalPairQuiz pairs={drill.minimalPairQuiz} />
          </div>
        )}

        {/* 잰말놀이 */}
        {drill.tongueTwisters && drill.tongueTwisters.length > 0 && (
          <div className="mb-4">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">👅 잰말놀이로 연습</div>
            <ul className="space-y-1">
              {drill.tongueTwisters.map((t, i) => (
                <li key={i} className="text-sm es-text rounded-lg px-3 py-2" style={{ backgroundColor: "oklch(0.49 0.15 64 / 0.08)" }}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link href={`/topic/${card.id}`}>
          <button className="text-xs font-medium flex items-center gap-1 hover:gap-2 transition-all" style={{ color: BRAND }}>
            이 주제 카드로 연습하기 <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </Link>
      </div>
    </div>
  );
}

export default function PronunciationPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-4 lg:p-6">
        {/* 헤더 */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.49 0.15 64 / 0.15)" }}>
              <Volume2 className="w-5 h-5" style={{ color: ACCENT }} />
            </div>
            <div>
              <h1 className="text-xl font-bold">발음 클리닉</h1>
              <p className="text-sm text-muted-foreground">Pronunciation Clinic</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            영어는 철자와 소리가 다릅니다. 한국인이 특히 헷갈리는 소리를 집중적으로 교정해 보세요.
          </p>
        </div>

        {/* 핵심 소리 요약 */}
        <div className="rounded-2xl p-5 mb-8 text-white" style={{ background: `linear-gradient(135deg, ${BRAND} 0%, oklch(0.28 0.07 255) 100%)` }}>
          <h2 className="font-bold mb-3">⚡ 먼저 잡아야 할 소리</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {focusSounds.map((f) => (
              <div key={f.pair} className="bg-white/10 rounded-xl p-3">
                <div className="font-bold es-text mb-0.5">{f.pair}</div>
                <p className="text-white/70 text-xs">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 클리닉 카드 목록 */}
        <div className="text-sm text-muted-foreground mb-3">{clinicCards.length}개 발음 주제</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {clinicCards.map((card) => (
            <ClinicCard key={card.id} card={card} />
          ))}
        </div>

        {/* 학습 팁 */}
        <div
          className="mt-8 rounded-2xl p-5"
          style={{ background: "linear-gradient(135deg, oklch(0.25 0.07 255 / 0.06) 0%, oklch(0.49 0.15 64 / 0.06) 100%)", border: "1px solid oklch(0.25 0.07 255 / 0.1)" }}
        >
          <h3 className="font-semibold mb-3">🌱 발음 연습 루틴</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><span className="font-bold text-foreground">1.</span> 소리 만드는 법(입·혀 위치)을 먼저 이해하세요.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground">2.</span> 최소 대립쌍 퀴즈로 귀를 먼저 훈련하세요.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground">3.</span> 잰말놀이를 천천히 → 빠르게 반복하세요.</li>
            <li className="flex gap-2"><span className="font-bold text-foreground">4.</span> 주제 카드의 대화문에서 그 소리를 직접 써보세요.</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
