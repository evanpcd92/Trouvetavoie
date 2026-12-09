// Vidéo « Réorientation » v2 (TikTok, 1080×1920) en motion design, voix E3.
// Zones laissées libres pour TikTok : en haut (~170 px), en bas (légende, ~380 px) et à droite (boutons, ~150 px).
import React from "react";
import { AbsoluteFill, Audio, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { cube } from "@remotion/transitions/cube";
import { iris } from "@remotion/transitions/iris";
import { pushCut } from "@remotion/transitions/push-cut";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { Mascot, Pose } from "./Mascot";
import { Background, BODY, C, Logo, TITLE, useIn } from "./ui";
import { Burst, Chip, clamp, Confetti, ease, Phone, shake, Title } from "./fx";
import { REORIENTATION2 } from "./reorientation2-texte";

export { REORIENTATION2 };
export type R2Voice = { key: string; scenes?: { file: string; dur: number }[]; segs: Record<string, { dur: number; env: number[] }> };
const FPS = 30, T = 16, LEAD = 8, W = 1080, H = 1920, BOTTOM = 1540;
const TAIL = [30, 40, 40, 44, 50, 80];

export function reo2Timeline(v?: R2Voice | null) {
  const voice = v && v.key === "reorientation2" ? v : null;
  const lens = REORIENTATION2.map((t, i) => Math.ceil(FPS * (voice?.segs[`r${i}`]?.dur ?? t.split(" ").length * 0.33)));
  const durs = lens.map((l, i) => LEAD + l + TAIL[i]);
  const starts: number[] = [];
  let acc = 0;
  durs.forEach((d, i) => { starts.push(acc); acc += d - (i < durs.length - 1 ? T : 0); });
  return { voice, lens, durs, starts, total: acc };
}

type SP = { len: number };
const at = (len: number, r: number) => LEAD + Math.round(len * r);
const VoixCtx = React.createContext<{ v: R2Voice | null; i: number }>({ v: null, i: 0 });

const Lui: React.FC<{ pose: Pose; x?: number; size?: number; delay?: number; look?: number; seed?: number }> = ({ pose, x = 40, size = 360, delay = 4, look = 0.6, seed = 0 }) => {
  const p = useIn(delay, 13);
  const frame = useCurrentFrame();
  const { v, i } = React.useContext(VoixCtx);
  const e = v?.segs[`r${i}`]?.env;
  const k = frame - LEAD;
  const mouth = e && k >= 0 && k < e.length ? e[k] : 0;
  return (
    <div style={{ position: "absolute", left: x, top: BOTTOM - size, transform: `translateY(${(1 - p) * 520}px)` }}>
      <Mascot pose={pose} size={size} lookX={look} seed={seed} mouth={mouth} />
    </div>
  );
};

const Stamp: React.FC<{ at: number; text: string; color?: string; style?: React.CSSProperties; size?: number }> = ({ at: a, text, color = C.pink, style, size = 80 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - a, fps, config: { damping: 10, mass: 0.6 } });
  if (frame < a) return null;
  return <div style={{ position: "absolute", border: `9px solid ${color}`, color, borderRadius: 20, padding: "6px 28px", fontFamily: TITLE, fontWeight: 800, fontSize: size, letterSpacing: 2, background: "rgba(255,255,255,0.96)", transform: `rotate(-10deg) scale(${3 - 2 * p})`, opacity: Math.min(1, p * 2), whiteSpace: "nowrap", boxShadow: "0 20px 50px rgba(0,0,0,0.4)", ...style }}>{text}</div>;
};

/* 0. Accroche : les formations qui défilent, tampon « PAS POUR MOI ? » */
const S0: React.FC<SP> = ({ len }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = ["🎓 Licence 1", "📘 BTS", "📐 Prépa", "🧪 BUT"];
  const hit = at(len, 0.62);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #2A2350 0%, #0B1128 60%, #04060F 100%)" }}>
      {Array.from({ length: 12 }).map((_, i) => {
        const r = random(`q${i}`);
        const y = ((r * 2000 - frame * (2 + r * 3)) % 2100 + 2100) % 2100 - 100;
        return <div key={i} style={{ position: "absolute", left: random(`x${i}`) * 960, top: y, fontFamily: TITLE, fontWeight: 800, fontSize: 50 + r * 90, color: i % 2 ? C.gold : C.pink, opacity: 0.16 + r * 0.15, transform: `rotate(${(r - 0.5) * 50}deg)` }}>?</div>;
      })}
      <AbsoluteFill style={{ transform: shake(frame, [hit], 22) }}>
        <Title text="Pas à ta place ?" hl={["place"]} at={LEAD} size={104} top={230} />
        {cards.map((t, k) => {
          const p = spring({ frame: frame - (LEAD + 6 + k * 5), fps, config: { damping: 12 } });
          const wob = Math.sin(frame / 10 + k) * 3;
          return (
            <div key={k} style={{ position: "absolute", left: 70 + k * 40, top: 470 + k * 120, width: 560, background: C.white, color: C.navy, borderRadius: 30, padding: "26px 34px", fontFamily: TITLE, fontWeight: 800, fontSize: 54, boxShadow: "0 24px 60px rgba(0,0,0,0.4)", transform: `translateX(${(1 - p) * 900}px) rotate(${-6 + k * 4 + wob}deg)` }}>{t}</div>
          );
        })}
        <Stamp at={hit} text="PAS POUR MOI ?" style={{ left: 120, top: 640 }} size={78} />
      </AbsoluteFill>
      <Lui pose="think" x={640} size={340} look={-0.6} />
    </AbsoluteFill>
  );
};

/* 1. Bonne nouvelle : le calendrier se retourne sur les dates */
const S1: React.FC<SP> = ({ len }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flip = spring({ frame: frame - at(len, 0.5), fps, config: { damping: 11 } });
  const rot = 180 * (1 - flip);
  return (
    <AbsoluteFill>
      <Background accent={C.mint} accent2={C.blue} />
      <Title text="Bonne nouvelle" hl={["nouvelle"]} at={LEAD} size={96} top={220} />
      <Chip at={at(len, 0.3)} text="✅ Mêmes dates que les terminales" bg={C.mint} from="left" size={38} style={{ left: 70, top: 380 }} />
      <div style={{ position: "absolute", left: 70, top: 500, width: 720, height: 520, perspective: 1600 }}>
        <div style={{ width: "100%", height: "100%", position: "relative", transform: `rotateX(${rot}deg)`, transformStyle: "preserve-3d", transformOrigin: "50% 0%" }}>
          {rot < 90 ? (
            <div style={{ position: "absolute", inset: 0, background: C.white, borderRadius: 34, overflow: "hidden", boxShadow: "0 40px 90px rgba(0,0,0,0.45)" }}>
              <div style={{ background: C.pink, color: C.white, fontFamily: TITLE, fontWeight: 800, fontSize: 44, padding: "22px 36px" }}>📅 Vœux Parcoursup 2027</div>
              <div style={{ padding: "26px 36px", fontFamily: TITLE, color: C.navy }}>
                <div style={{ fontSize: 34, fontWeight: 600, color: C.ink2 }}>du</div>
                <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1 }}>18 janvier</div>
                <div style={{ fontSize: 34, fontWeight: 600, color: C.ink2, marginTop: 10 }}>au</div>
                <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1, color: C.pink }}>11 mars</div>
              </div>
            </div>
          ) : (
            <div style={{ position: "absolute", inset: 0, background: "#E9ECF5", borderRadius: 34, display: "grid", placeItems: "center", fontSize: 200, transform: "rotateX(180deg)" }}>📅</div>
          )}
        </div>
      </div>
      <Burst at={at(len, 0.5) + 10} x={430} y={760} n={14} len={260} />
      <Lui pose="talk" x={640} size={320} look={-0.6} />
    </AbsoluteFill>
  );
};

/* 2. Tu continues ton année : une barre de progression qui continue + cadenas */
const S2: React.FC<SP> = ({ len }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = interpolate(frame, [LEAD, LEAD + len + 20], [0.35, 0.78], clamp);
  const lock = spring({ frame: frame - at(len, 0.55), fps, config: { damping: 9 } });
  return (
    <AbsoluteFill>
      <Background accent={C.gold} accent2={C.blue} />
      <Title text="Tu continues ton année" hl={["continues"]} at={LEAD} size={84} top={220} />
      <div style={{ position: "absolute", left: 70, right: 150, top: 480, background: C.white, color: C.navy, borderRadius: 34, padding: "34px 36px", boxShadow: "0 30px 70px rgba(0,0,0,0.4)", transform: `translateY(${(1 - useIn(LEAD, 13)) * 400}px)` }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 30, color: C.ink2, letterSpacing: 1 }}>TA FORMATION ACTUELLE</div>
        <div style={{ fontFamily: TITLE, fontWeight: 800, fontSize: 56, marginTop: 6 }}>Année en cours</div>
        <div style={{ marginTop: 26, height: 30, borderRadius: 15, background: "#E4E7EF", overflow: "hidden" }}>
          <div style={{ width: `${prog * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.mint}, ${C.green})`, borderRadius: 15 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink2, marginTop: 12 }}><span>Septembre</span><span>Juin</span></div>
        <div style={{ position: "absolute", right: -30, top: -50, width: 150, height: 150, borderRadius: "50%", background: C.gold, display: "grid", placeItems: "center", fontSize: 80, transform: `scale(${lock}) rotate(${(1 - lock) * -60}deg)`, boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }}>🔒</div>
      </div>
      <Chip at={at(len, 0.62)} text="Rien ne change tant que tu n’as pas accepté autre chose" bg={C.white} size={30} from="left" style={{ left: 70, top: 900, whiteSpace: "normal", maxWidth: 820, borderRadius: 28, lineHeight: 1.25 }} />
      <Lui pose="point" x={40} size={320} />
    </AbsoluteFill>
  );
};

/* 3. Plusieurs solutions : trois chemins qui partent d'un point */
const S3: React.FC<SP> = ({ len }) => {
  const frame = useCurrentFrame();
  const items: [string, string, number][] = [["⏩ Changer en cours d’année", C.gold, 0.05], ["2️⃣ Entrer en 2e année", C.mint, 0.3], ["⏸️ Faire une pause", C.pink, 0.55]];
  const ox = 140, oy = 760;
  return (
    <AbsoluteFill>
      <Background accent={C.pink} accent2={C.gold} />
      <Title text="Plusieurs solutions" hl={["solutions"]} at={LEAD} size={92} top={220} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {items.map(([, col, r], k) => {
          const ty = 470 + k * 230 + 40;
          const d = interpolate(frame, [at(len, r) - 6, at(len, r) + 10], [0, 1], { ...clamp, easing: ease });
          return <path key={k} d={`M ${ox} ${oy} C ${ox + 120} ${oy}, ${ox + 60} ${ty}, ${ox + 220} ${ty}`} fill="none" stroke={col} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />;
        })}
        <circle cx={ox} cy={oy} r={22} fill={C.white} />
      </svg>
      {items.map(([t, col, r], k) => (
        <Chip key={k} at={at(len, r) + 8} text={t} bg={col} size={42} from="right" style={{ left: 360, top: 470 + k * 230 }} />
      ))}
      <Burst at={at(len, 0.55) + 12} x={620} y={1000} n={12} len={200} color={C.pink} />
      <Lui pose={frame > at(len, 0.6) ? "cheer" : "talk"} x={40} size={300} />
    </AbsoluteFill>
  );
};

/* 4. Le quiz : on coche « je me réoriente » */
const S4: React.FC<SP> = ({ len }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 2, fps, config: { damping: 14 } });
  const tap = at(len, 0.42);
  const pw = 440, k = (pw - 28) / 780;
  const y = 1533;
  const p = interpolate(frame, [tap, tap + 6], [0, 1], clamp);
  const come = interpolate(frame, [tap - 14, tap], [1, 0], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Background accent={C.gold} accent2={C.blue} />
      <div style={{ position: "absolute", left: 70, top: 210 }}><Logo size={50} /></div>
      <Title text="Choisis « je me réoriente »" hl={["réoriente »"]} at={LEAD} size={76} top={300} />
      <div style={{ position: "absolute", inset: 0, perspective: 1600 }}>
        <Phone src="quiz1" width={pw} glare={interpolate(frame, [10, 50], [0, 1], clamp)} style={{ left: 520 + (1 - enter) * 700, top: 480, transform: `rotateY(${-14 + Math.sin(frame / 22) * 3}deg) rotateX(5deg)` }}>
          {p > 0 ? <div style={{ position: "absolute", left: 36 * k, top: (y - 56) * k, width: 708 * k, height: 112 * k, borderRadius: 14, border: `4px solid ${C.navy}`, background: "rgba(255,201,60,0.3)", opacity: p }} /> : null}
          {frame > tap - 14 && frame < tap + 24 ? <div style={{ position: "absolute", left: 540 * k, top: (y - 10) * k, fontSize: 70, transform: `translate(${come * 80}px, ${come * 120}px)` }}>👆</div> : null}
        </Phone>
      </div>
      <Chip at={at(len, 0.2)} text="✅ Quiz gratuit" bg={C.mint} from="left" size={40} style={{ left: 70, top: 560 }} />
      <Chip at={at(len, 0.7)} text="✨ Tes métiers" bg={C.pink} fg={C.white} from="left" size={40} style={{ left: 70, top: 680 }} />
      <Burst at={tap} x={760} y={1080} n={12} len={160} />
      <Lui pose="point" x={40} size={300} />
    </AbsoluteFill>
  );
};

/* 5. Fin */
const S5: React.FC<SP> = ({ len }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = at(len, 0.5);
  const btn = spring({ frame: frame - b, fps, config: { damping: 9, mass: 0.7 } });
  const pulse = 1 + Math.sin(frame / 5) * 0.035;
  const shine = ((((frame - b) % 45) + 45) % 45) / 45;
  return (
    <AbsoluteFill>
      <Background accent={C.gold} accent2={C.pink} />
      <Confetti at={0} rain n={44} />
      <div style={{ position: "absolute", left: 70, top: 200, transform: `scale(${useIn(2, 10)})`, transformOrigin: "left center" }}><Logo size={56} /></div>
      <Title text="Ne subis pas ta voie." hl={["subis"]} at={LEAD} size={100} top={320} />
      <div style={{ position: "absolute", left: 70, top: 720, transform: `scale(${btn * pulse})`, transformOrigin: "left center", background: C.gold, color: C.navy, borderRadius: 999, padding: "28px 52px", fontFamily: TITLE, fontWeight: 800, fontSize: 66, boxShadow: "0 0 90px rgba(255,201,60,0.55)", overflow: "hidden", whiteSpace: "nowrap" }}>
        Lien en bio 👆
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, transparent ${shine * 160 - 40}%, rgba(255,255,255,0.7) ${shine * 160 - 25}%, transparent ${shine * 160 - 10}%)` }} />
      </div>
      <Burst at={b} x={330} y={790} n={16} len={300} />
      <Chip at={b + 10} text="trouvetavoie.pages.dev/#reorientation" size={32} style={{ left: 70, top: 900 }} />
      <Lui pose="wave" x={600} size={400} look={-0.5} delay={6} />
    </AbsoluteFill>
  );
};

export type R2Props = { voice?: R2Voice | null };

export const Reorientation2Video: React.FC<R2Props> = ({ voice }) => {
  const { voice: v, lens, durs, starts, total } = reo2Timeline(voice);
  const S = [S0, S1, S2, S3, S4, S5];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tr: any[] = [pushCut({ flashColor: C.pink, flashOpacity: 0.85 }), cube({ direction: "from-right" }), iris({ width: W, height: H }), wipe({ direction: "from-left" }), clockWipe({ width: W, height: H })];
  const A = (i: number, r: number) => starts[i] + at(lens[i], r);
  const sfx: [string, number, number][] = [
    ["whoosh", 0, 0.4], ...[0, 1, 2, 3].map((k) => ["pop", starts[0] + LEAD + 6 + k * 5, 0.3] as [string, number, number]), ["boom", A(0, 0.62), 0.55],
    ["whoosh", starts[1] - 2, 0.4], ["pop", A(1, 0.3), 0.4], ["whoosh", A(1, 0.5) - 6, 0.3], ["ding", A(1, 0.5) + 8, 0.5],
    ["whoosh", starts[2] - 2, 0.4], ["boom", A(2, 0.55), 0.35], ["pop", A(2, 0.62), 0.4],
    ["whoosh", starts[3] - 2, 0.4], ...[0.05, 0.3, 0.55].map((r) => ["pop", A(3, r) + 8, 0.45] as [string, number, number]), ["ding", A(3, 0.55) + 12, 0.4],
    ["whoosh", starts[4] - 2, 0.4], ["pop", A(4, 0.2), 0.4], ["pop", A(4, 0.42), 0.5], ["ding", A(4, 0.42) + 4, 0.4], ["pop", A(4, 0.7), 0.4],
    ["whoosh", starts[5] - 2, 0.45], ["boom", A(5, 0.5), 0.45], ["ding", A(5, 0.5) + 4, 0.5],
  ];
  return (
    <AbsoluteFill style={{ background: C.navy, fontFamily: BODY }}>
      <Audio src={staticFile("audio/music.wav")} volume={(f) => (f > total - 45 ? 0.14 * Math.max(0, (total - f) / 45) : 0.11)} />
      {v
        ? REORIENTATION2.map((_, i) => (
            <Sequence key={i} from={starts[i] + LEAD} durationInFrames={lens[i] + 12} layout="none">
              <Audio src={staticFile(`voice-reorientation2/scene${i}.wav`)} volume={1} />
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
              <Comp len={lens[i]} />
            </VoixCtx.Provider>
          </TransitionSeries.Sequence>,
          ...(i < S.length - 1 ? [<TransitionSeries.Transition key={`t${i}`} presentation={tr[i]} timing={linearTiming({ durationInFrames: T })} />] : []),
        ])}
      </TransitionSeries>
    </AbsoluteFill>
  );
};

/** Miniature de la vidéo Réorientation v2 */
export const MiniReorientation2: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, #2A2350 0%, ${C.navy} 60%, #070B1C 100%)`, fontFamily: TITLE, color: C.white }}>
    <div style={{ position: "absolute", left: 70, top: 220, background: C.gold, color: C.navy, fontWeight: 800, fontSize: 44, padding: "12px 30px", borderRadius: 999, letterSpacing: 1.5 }}>RÉORIENTATION</div>
    <div style={{ position: "absolute", left: 70, right: 130, top: 330, fontSize: 112, fontWeight: 800, lineHeight: 1.02, textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
      PAS À TA PLACE EN <span style={{ color: C.gold }}>1RE ANNÉE&nbsp;?</span>
    </div>
    <div style={{ position: "absolute", left: 90, top: 900, background: C.white, color: C.navy, borderRadius: 26, padding: "24px 40px", fontWeight: 800, fontSize: 56, transform: "rotate(-3deg)" }}>🎓 Licence 1</div>
    <div style={{ position: "absolute", left: 300, top: 1010, border: `9px solid ${C.pink}`, color: C.pink, borderRadius: 20, padding: "6px 24px", fontWeight: 800, fontSize: 56, background: "rgba(255,255,255,0.96)", transform: "rotate(-10deg)", whiteSpace: "nowrap" }}>PAS POUR MOI ?</div>
    <div style={{ position: "absolute", left: 560, top: 1120 }}><Mascot pose="think" size={420} lookX={-0.6} /></div>
    <div style={{ position: "absolute", left: 70, top: 1220, background: C.mint, color: C.navy, fontWeight: 800, fontSize: 40, padding: "14px 28px", borderRadius: 999 }}>Tu peux changer de voie</div>
    <div style={{ position: "absolute", left: 70, top: 1360 }}><Logo size={40} /></div>
  </AbsoluteFill>
);
