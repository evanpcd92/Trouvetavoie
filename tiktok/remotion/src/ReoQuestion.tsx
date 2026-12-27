// Série « La question réorientation » (TikTok, 1080×1920), en motion design.
// Scènes : question, réponse courte, 3 points, fin. Voix E3 (scripts/make_voice_cbx.py).
import React from "react";
import { AbsoluteFill, Audio, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { cube } from "@remotion/transitions/cube";
import { iris } from "@remotion/transitions/iris";
import { pushCut } from "@remotion/transitions/push-cut";
import { slide } from "@remotion/transitions/slide";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { Mascot, Pose } from "./Mascot";
import { Background, BODY, C, Logo, TITLE, useIn } from "./ui";
import { Burst, Chip, clamp, Confetti, shake, Title } from "./fx";
import { Episode, EPISODES, episodeTous, voixEpisode } from "./reo-episodes";

export type QVoice = { key: string; scenes?: { file: string; dur: number }[]; segs: Record<string, { dur: number; env: number[] }> };
const FPS = 30, T = 14, LEAD = 8, W = 1080, H = 1920, BOTTOM = 1540;
const TAIL = [26, 34, 44, 44, 44, 80];
const COUL = { pink: C.pink, mint: C.mint, gold: C.gold, blue: C.blue };

export const episodeDe = (id: string) => episodeTous(id) ?? EPISODES[0];

export function reoQTimeline(id: string, v?: QVoice | null) {
  const e = episodeDe(id);
  const voice = v && v.key === `reo-${e.id}` ? v : null;
  const lens = voixEpisode(e).map((t, i) => Math.ceil(FPS * (voice?.segs[`q${i}`]?.dur ?? t.split(" ").length * 0.33)));
  const durs = lens.map((l, i) => LEAD + l + TAIL[i]);
  const starts: number[] = [];
  let acc = 0;
  durs.forEach((d, i) => { starts.push(acc); acc += d - (i < durs.length - 1 ? T : 0); });
  return { e, voice, lens, durs, starts, total: acc };
}

const at = (len: number, r: number) => LEAD + Math.round(len * r);
const VoixCtx = React.createContext<{ v: QVoice | null; i: number }>({ v: null, i: 0 });

const Lui: React.FC<{ pose: Pose; x?: number; size?: number; delay?: number; look?: number; seed?: number }> = ({ pose, x = 40, size = 320, delay = 4, look = 0.6, seed = 0 }) => {
  const p = useIn(delay, 13);
  const frame = useCurrentFrame();
  const { v, i } = React.useContext(VoixCtx);
  const e = v?.segs[`q${i}`]?.env;
  const k = frame - LEAD;
  const mouth = e && k >= 0 && k < e.length ? e[k] : 0;
  return (
    <div style={{ position: "absolute", left: x, top: BOTTOM - size, transform: `translateY(${(1 - p) * 520}px)` }}>
      <Mascot pose={pose} size={size} lookX={look} seed={seed} mouth={mouth} />
    </div>
  );
};

const Badge: React.FC<{ e?: Episode }> = ({ e }) => {
  const p = useIn(2, 11);
  return <div style={{ position: "absolute", left: 70, top: 200, display: "flex", gap: 10, alignItems: "center", transform: `scale(${p})`, transformOrigin: "left center" }}>
    <span style={{ background: C.gold, color: C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 28, padding: "8px 18px", borderRadius: 999, letterSpacing: 1.5 }}>{e?.badge?.[0] ?? "RÉORIENTATION"}</span>
    <span style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 28, color: "#D7DCEB", letterSpacing: 1 }}>{e?.badge?.[1] ?? "TES QUESTIONS"}</span>
  </div>;
};

type SP = { e: Episode; len: number };

/* 0. La question, comme un message reçu */
const S0: React.FC<SP> = ({ e, len }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bub = spring({ frame: frame - LEAD, fps, config: { damping: 12 } });
  const words = e.question.split(" ");
  const typed = interpolate(frame, [LEAD + 4, LEAD + len * 0.85], [0, words.length], clamp);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #2A2350 0%, #0B1128 60%, #04060F 100%)" }}>
      {Array.from({ length: 12 }).map((_, i) => {
        const r = random(`q${i}`);
        const y = ((r * 2000 - frame * (2 + r * 3)) % 2100 + 2100) % 2100 - 100;
        return <div key={i} style={{ position: "absolute", left: random(`x${i}`) * 960, top: y, fontFamily: TITLE, fontWeight: 800, fontSize: 50 + r * 90, color: i % 2 ? C.gold : C.pink, opacity: 0.15 + r * 0.15, transform: `rotate(${(r - 0.5) * 50}deg)` }}>?</div>;
      })}
      <Badge e={e} />
      <div style={{ position: "absolute", left: 70, right: 150, top: 340, background: C.white, color: C.navy, borderRadius: "40px 40px 40px 10px", padding: "40px 44px", boxShadow: "0 30px 70px rgba(0,0,0,0.45)", transform: `scale(${bub})`, transformOrigin: "left bottom" }}>
        <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink2, marginBottom: 10 }}>{e.badge ? "🗓️ La question du moment :" : "📩 Un abonné demande :"}</div>
        <div style={{ fontFamily: TITLE, fontWeight: 800, fontSize: e.question.length > 44 ? 66 : 76, lineHeight: 1.12 }}>
          {words.map((w, i) => <span key={i} style={{ opacity: typed > i ? 1 : 0.12 }}>{w} </span>)}
        </div>
      </div>
      <Lui pose="think" x={640} size={340} look={-0.6} delay={0} />
    </AbsoluteFill>
  );
};

/* 1. La réponse courte, en grand */
const S1: React.FC<SP> = ({ e, len }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hit = LEAD + 2;
  const p = spring({ frame: frame - hit, fps, config: { damping: 8, mass: 0.7 } });
  const col = COUL[e.couleur];
  return (
    <AbsoluteFill>
      <Background accent={col} accent2={C.blue} />
      <div style={{ position: "absolute", left: W / 2 - 700, top: 760 - 700, width: 1400, height: 1400, borderRadius: "50%", background: `repeating-conic-gradient(from 0deg, ${col}2E 0deg 9deg, transparent 9deg 22deg)`, transform: `rotate(${frame * 0.5}deg) scale(${0.6 + 0.4 * Math.min(1, p)})`, maskImage: "radial-gradient(circle, #000 0%, transparent 65%)" }} />
      <AbsoluteFill style={{ transform: shake(frame, [hit], 26) }}>
        <Badge e={e} />
        <div style={{ position: "absolute", left: 70, top: 380, fontFamily: TITLE, fontWeight: 700, fontSize: 48, color: "#D7DCEB" }}>La réponse courte :</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", fontFamily: TITLE, fontWeight: 800, fontSize: e.verdict.length > 9 ? 140 : 210, color: col, lineHeight: 1, transform: `scale(${2.4 - 1.4 * Math.min(1.2, p)})`, opacity: Math.min(1, p * 2), textShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>{e.verdict}</div>
        <Burst at={hit} x={540} y={620} n={18} len={380} color={col} />
        {e.verdict === "NON" || e.verdict.startsWith("PAS") ? null : <Confetti at={hit} x={540} y={620} n={36} spread={600} />}
      </AbsoluteFill>
      <Lui pose="cheer" x={40} size={340} />
      <Chip at={at(len, 0.5)} text="Et voilà pourquoi 👇" size={40} style={{ left: 420, top: 1150 }} />
    </AbsoluteFill>
  );
};

/* 2-4. Les trois points */
const Point: React.FC<SP & { n: number }> = ({ e, len, n }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pt = e.points[n];
  const col = [C.gold, C.mint, C.pink][n];
  const ic = spring({ frame: frame - LEAD, fps, config: { damping: 9 } });
  const card = spring({ frame: frame - (LEAD + 6), fps, config: { damping: 13 } });
  const txt = interpolate(frame, [LEAD + 10, LEAD + 24], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Background accent={col} accent2={C.blue} />
      <Badge e={e} />
      <div style={{ position: "absolute", left: 70, top: 300, display: "flex", gap: 14 }}>
        {[0, 1, 2].map((k) => <div key={k} style={{ width: 90, height: 12, borderRadius: 6, background: k <= n ? col : "rgba(255,255,255,0.2)" }} />)}
      </div>
      <div style={{ position: "absolute", left: 70, top: 370, width: 180, height: 180, borderRadius: 50, background: col, display: "grid", placeItems: "center", fontSize: 100, transform: `scale(${ic}) rotate(${(1 - ic) * -120}deg)`, boxShadow: "0 24px 60px rgba(0,0,0,0.4)" }}>{pt.icone}</div>
      <div style={{ position: "absolute", left: 280, top: 400, fontFamily: TITLE, fontWeight: 800, fontSize: 130, color: "rgba(255,255,255,0.12)" }}>{n + 1}</div>
      <div style={{ position: "absolute", left: 70, right: 150, top: 600, background: C.white, color: C.navy, borderRadius: 36, padding: "36px 40px", boxShadow: "0 30px 70px rgba(0,0,0,0.45)", transform: `translateY(${(1 - card) * 500}px) rotate(${(1 - card) * 6}deg)`, opacity: Math.min(1, card * 2) }}>
        <div style={{ fontFamily: TITLE, fontWeight: 800, fontSize: pt.titre.length > 28 ? 54 : 62, lineHeight: 1.1 }}>{pt.titre}</div>
        <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 38, lineHeight: 1.35, color: C.ink2, marginTop: 18, opacity: txt, transform: `translateY(${(1 - txt) * 20}px)` }}>{pt.ecran}</div>
      </div>
      <Lui pose={n === 1 ? "point" : "talk"} x={n === 1 ? 640 : 40} size={300} look={n === 1 ? -0.6 : 0.6} seed={n} />
    </AbsoluteFill>
  );
};
const S2: React.FC<SP> = (p) => <Point {...p} n={0} />;
const S3: React.FC<SP> = (p) => <Point {...p} n={1} />;
const S4: React.FC<SP> = (p) => <Point {...p} n={2} />;

/* 5. Fin */
const S5: React.FC<SP> = ({ e, len }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = at(len, 0.55);
  const btn = spring({ frame: frame - b, fps, config: { damping: 9, mass: 0.7 } });
  const pulse = 1 + Math.sin(frame / 5) * 0.035;
  const shine = ((((frame - b) % 45) + 45) % 45) / 45;
  return (
    <AbsoluteFill>
      <Background accent={C.gold} accent2={C.pink} />
      <Confetti at={0} rain n={40} />
      <div style={{ position: "absolute", left: 70, top: 200, transform: `scale(${useIn(2, 10)})`, transformOrigin: "left center" }}><Logo size={56} /></div>
      <Title text={e.titreFin ?? (e.badge ? "Toutes les dates et un quiz gratuit" : "Toutes les solutions pour te réorienter")} hl={e.hlFin ?? (e.badge ? ["dates"] : ["réorienter"])} at={LEAD} size={80} top={320} />
      <div style={{ position: "absolute", left: 70, top: 760, transform: `scale(${btn * pulse})`, transformOrigin: "left center", background: C.gold, color: C.navy, borderRadius: 999, padding: "28px 52px", fontFamily: TITLE, fontWeight: 800, fontSize: 66, boxShadow: "0 0 90px rgba(255,201,60,0.55)", overflow: "hidden", whiteSpace: "nowrap" }}>
        Lien en bio 👆
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, transparent ${shine * 160 - 40}%, rgba(255,255,255,0.7) ${shine * 160 - 25}%, transparent ${shine * 160 - 10}%)` }} />
      </div>
      <Burst at={b} x={330} y={830} n={16} len={300} />
      <Chip at={b + 10} text="🔔 Abonne-toi pour la suite" bg={C.pink} fg={C.white} size={36} style={{ left: 70, top: 950 }} />
      <Lui pose="wave" x={600} size={380} look={-0.5} delay={6} />
    </AbsoluteFill>
  );
};

export type QProps = { id: string; voice?: QVoice | null };

export const ReoQuestionVideo: React.FC<QProps> = ({ id, voice }) => {
  const { e, voice: v, lens, durs, starts, total } = reoQTimeline(id, voice);
  const S = [S0, S1, S2, S3, S4, S5];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tr: any[] = [pushCut({ flashColor: COUL[e.couleur], flashOpacity: 0.85 }), iris({ width: W, height: H }), cube({ direction: "from-right" }), slide({ direction: "from-bottom" }), clockWipe({ width: W, height: H })];
  const A = (i: number, r: number) => starts[i] + at(lens[i], r);
  const sfx: [string, number, number][] = [
    ["whoosh", 0, 0.4], ["pop", LEAD, 0.45], ["ding", LEAD + 2, 0.3],
    ["whoosh", starts[1] - 2, 0.45], ["boom", starts[1] + LEAD + 2, 0.6], ["pop", A(1, 0.5), 0.4],
    ...[2, 3, 4].flatMap((i) => [["whoosh", starts[i] - 2, 0.4], ["pop", starts[i] + LEAD, 0.45], ["pop", starts[i] + LEAD + 6, 0.3]] as [string, number, number][]),
    ["whoosh", starts[5] - 2, 0.45], ["boom", A(5, 0.55), 0.45], ["ding", A(5, 0.55) + 4, 0.5], ["pop", A(5, 0.55) + 10, 0.4],
  ];
  return (
    <AbsoluteFill style={{ background: C.navy, fontFamily: BODY }}>
      <Audio src={staticFile("audio/music.wav")} volume={(f) => (f > total - 45 ? 0.14 * Math.max(0, (total - f) / 45) : 0.11)} />
      {v
        ? voixEpisode(e).map((_, i) => (
            <Sequence key={i} from={starts[i] + LEAD} durationInFrames={lens[i] + 12} layout="none">
              <Audio src={staticFile(`voice-reo-${e.id}/scene${i}.wav`)} volume={1} />
            </Sequence>
          ))
        : null}
      {sfx.map(([n, t, vol], i) => (
        <Sequence key={i} from={Math.max(0, t)} durationInFrames={40} layout="none">
          <Audio src={staticFile(`audio/${n}.wav`)} volume={vol} />
        </Sequence>
      ))}
      <TransitionSeries>
        {S.flatMap((Comp, i) => [
          <TransitionSeries.Sequence key={`s${i}`} durationInFrames={durs[i]}>
            <VoixCtx.Provider value={{ v, i }}>
              <Comp e={e} len={lens[i]} />
            </VoixCtx.Provider>
          </TransitionSeries.Sequence>,
          ...(i < S.length - 1 ? [<TransitionSeries.Transition key={`t${i}`} presentation={tr[i]} timing={linearTiming({ durationInFrames: T })} />] : []),
        ])}
      </TransitionSeries>
    </AbsoluteFill>
  );
};

/** Miniature d'un épisode */
export const MiniReoQuestion: React.FC<{ id: string }> = ({ id }) => {
  const e = episodeDe(id);
  const col = COUL[e.couleur];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, #2A2350 0%, ${C.navy} 60%, #070B1C 100%)`, fontFamily: TITLE, color: C.white }}>
      <div style={{ position: "absolute", left: 70, top: 220, background: C.gold, color: C.navy, fontWeight: 800, fontSize: 40, padding: "12px 28px", borderRadius: 999, letterSpacing: 1.5 }}>{e.badge?.[0] ?? "RÉORIENTATION"}</div>
      <div style={{ position: "absolute", left: 70, right: 130, top: 330, fontSize: e.question.length > 44 ? 92 : 104, fontWeight: 800, lineHeight: 1.04, textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>{e.question.toUpperCase()}</div>
      <div style={{ position: "absolute", left: 90, top: 1040, border: `10px solid ${col}`, color: col, borderRadius: 22, padding: "6px 30px", fontWeight: 800, fontSize: e.verdict.length > 9 ? 74 : 110, background: "rgba(255,255,255,0.97)", transform: "rotate(-8deg)" }}>{e.verdict}</div>
      <div style={{ position: "absolute", left: 600, top: 1120 }}><Mascot pose="think" size={400} lookX={-0.6} /></div>
      <div style={{ position: "absolute", left: 70, top: 1360 }}><Logo size={40} /></div>
    </AbsoluteFill>
  );
};
