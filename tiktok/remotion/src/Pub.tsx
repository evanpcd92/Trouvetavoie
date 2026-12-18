// Pubs Facebook (1080×1350, format 4:5 du fil) : « PubEleves » et « PubParents ».
// Vraies captures du site (public/pub/*.png, iPhone 390×844 @3x) dans un téléphone animé.
// Chiffres réels uniquement (84 métiers, prix des offres). Pas de faux avis, pas de fausses écoles.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { Mascot, Pose } from "./Mascot";
import { Background, C, Emoji, Floaters, Logo, TITLE, useIn, Words } from "./ui";
import { Cible, PUB } from "./pub-texte";

export type PubVoice = { key: string; segs: Record<string, { dur: number; env: number[] }> };
export type PubProps = { cible: Cible; voice?: PubVoice | null };

export const FPS = 30, T = 12, LEAD = 8;
const TAIL = [22, 18, 22, 24, 30, 75];

export function pubTimeline(cible: Cible, v?: PubVoice | null) {
  const voice = v && v.key === `pub-${cible}` ? v : null;
  const lens = PUB[cible].lu.map((t, i) => Math.ceil(FPS * (voice?.segs[`p${i}`]?.dur ?? t.split(" ").length * 0.3)));
  const durs = lens.map((l, i) => LEAD + l + TAIL[i]);
  const starts: number[] = [];
  let acc = 0;
  durs.forEach((d, i) => { starts.push(acc); acc += d - (i < durs.length - 1 ? T : 0); });
  return { voice, lens, durs, starts, total: acc };
}

type SP = { cible: Cible; v: PubVoice | null; len: number; i: number };

export const mouth = (v: PubVoice | null, i: number, f: number) => {
  const e = v?.segs[`p${i}`]?.env;
  const k = f - LEAD;
  if (!e) return k >= 0 && k < 60 ? 0.5 + 0.5 * Math.abs(Math.sin(k * 0.9)) : 0;
  return k >= 0 && k < e.length ? e[k] : 0;
};

// ---------- téléphone ----------
const SCREEN_W = 470;
const K = SCREEN_W / 1170; // échelle des captures (1170 px de large)
export type Shot = { img: string; y: number; at: number }; // à la fraction `at` de la scène, montrer `img` à la hauteur `y` (px de la capture)

export const Phone: React.FC<{ shots: Shot[]; len: number; x: number; y: number; tilt?: number; delay?: number; scale?: number }> = ({ shots, len, x, y, tilt = -4, delay = 0, scale = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = spring({ frame: frame - delay, fps, config: { damping: 14, mass: 0.9 } });
  const t = (frame - LEAD) / Math.max(1, len);
  // image courante = dernier repère atteint dont l'image diffère ; défilement entre repères de la même image
  let cur = shots[0];
  let next: Shot | null = null;
  for (let k = 0; k < shots.length; k++) {
    if (t >= shots[k].at) { cur = shots[k]; next = shots[k + 1] ?? null; }
  }
  let scroll = cur.y;
  if (next && next.img === cur.img) {
    const a = next.at - Math.min(0.22, (next.at - cur.at) * 0.7);
    scroll = interpolate(t, [a, next.at], [cur.y, next.y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  }
  const swapFrom = shots.findIndex((s) => s === cur);
  const prev = swapFrom > 0 && shots[swapFrom - 1].img !== cur.img ? shots[swapFrom - 1] : null;
  const swapP = prev ? interpolate(t, [cur.at, cur.at + 0.08], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const float = Math.sin(frame / 22) * 8;
  const H = 1060;
  return (
    <div style={{ position: "absolute", left: x, top: y + (1 - inP) * 700 + float, width: SCREEN_W + 28, height: H, transform: `rotate(${tilt + (1 - inP) * 8}deg) scale(${scale})`, transformOrigin: scale === 1 ? "50% 100%" : "50% 0%" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 64, background: "#0B0F1F", boxShadow: "0 40px 90px rgba(0,0,0,0.55), inset 0 0 0 3px #3A4266" }} />
      <div style={{ position: "absolute", left: 14, top: 14, width: SCREEN_W, height: H - 28, borderRadius: 52, overflow: "hidden", background: "#fff" }}>
        {prev ? (
          <Img src={staticFile(`pub/${prev.img}.png`)} style={{ position: "absolute", left: 0, top: 46 - prev.y * K, width: SCREEN_W, opacity: 1 - swapP }} />
        ) : null}
        <Img src={staticFile(`pub/${cur.img}.png`)} style={{ position: "absolute", left: 0, top: 46 - scroll * K, width: SCREEN_W, opacity: swapP, transform: `translateX(${(1 - swapP) * 60}px)` }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: SCREEN_W, height: 46, background: "#fff" }} />
        <div style={{ position: "absolute", left: "50%", top: 12, width: 120, height: 34, marginLeft: -60, borderRadius: 20, background: "#0B0F1F" }} />
      </div>
    </div>
  );
};

/** étiquette qui surgit à côté du téléphone */
export const Chip: React.FC<{ at: number; len: number; color: string; dark?: boolean; icon?: string; children: React.ReactNode; size?: number }> = ({ at, len, color, dark, icon, children, size = 44 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - (LEAD + Math.round(len * at)), fps, config: { damping: 11, mass: 0.6 } });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, alignSelf: "flex-start", background: color, color: dark ? C.navy : C.white, fontFamily: TITLE, fontWeight: 800, fontSize: size, padding: "14px 28px 14px 18px", borderRadius: 999, boxShadow: "0 14px 36px rgba(0,0,0,0.35)", transform: `scale(${p}) translateX(${(1 - p) * -80}px)`, transformOrigin: "left center", opacity: Math.min(1, p * 1.5), whiteSpace: "nowrap" }}>
      {icon ? <Emoji name={icon} size={size * 1.05} /> : <span style={{ width: size * 0.45, height: size * 0.45, borderRadius: "50%", background: dark ? C.navy : C.white, opacity: 0.85, marginLeft: 8 }} />}
      {children}
    </div>
  );
};

/** squelette commun : fond, sous-titre en haut, contenu, logo */
export const Frame: React.FC<SP & { accent: string; accent2: string; pose?: Pose; mascot?: number; children?: React.ReactNode; textW?: number; perK?: number }> = ({ cible, v, len, i, accent, accent2, pose, mascot = 400, children, textW = 952, perK = 0.5 }) => {
  const frame = useCurrentFrame();
  const P = PUB[cible];
  const words = P.ecrit[i].split(" ").length;
  const m = useIn(4, 13);
  return (
    <AbsoluteFill>
      <Background accent={accent} accent2={accent2} />
      <Floaters color={accent} />
      {children}
      <div style={{ position: "absolute", left: 64, top: 96, width: textW }}>
        <Words text={P.ecrit[i]} delay={LEAD} per={Math.max(2, (len * perK) / words)} style={{ fontFamily: TITLE, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: C.white, textShadow: "0 6px 24px rgba(0,0,0,0.45)" }} highlight={P.hl} />
      </div>
      {pose ? (
        <div style={{ position: "absolute", right: 24, top: 1350 - mascot - 10, transform: `translateY(${(1 - m) * 450}px)` }}>
          <Mascot pose={pose} mouth={mouth(v, i, frame)} size={mascot} lookX={-0.6} seed={i} />
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 64, bottom: 46 }}><Logo size={36} /></div>
    </AbsoluteFill>
  );
};

// 0. Accroche : la date d'ouverture des vœux
const S0: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tag = useIn(0, 12);
  const cal = spring({ frame: frame - (LEAD + Math.round(p.len * 0.25)), fps, config: { damping: 10 } });
  const q = spring({ frame: frame - (LEAD + Math.round(p.len * 0.7)), fps, config: { damping: 7, mass: 0.8 } });
  const shake = Math.sin(frame / 3) * 3 * Math.min(1, q);
  return (
    <Frame {...p} accent={C.pink} accent2={C.blue} pose="think" mascot={470}>
      <div style={{ position: "absolute", left: 64, top: 32, transform: `scale(${tag})`, transformOrigin: "left center", background: C.gold, color: C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 30, letterSpacing: 2, padding: "6px 24px", borderRadius: 999 }}>
        {p.cible === "parents" ? "PARENTS DE LYCÉENS" : "TERMINALE ? LIS ÇA"}
      </div>
      <div style={{ position: "absolute", left: 64, top: 420, width: 600, transform: `scale(${cal}) rotate(${(1 - cal) * -12 - 3}deg)`, transformOrigin: "left top", background: C.white, borderRadius: 34, overflow: "hidden", boxShadow: "0 26px 70px rgba(0,0,0,0.45)" }}>
        <div style={{ background: C.pink, color: C.white, fontFamily: TITLE, fontWeight: 800, fontSize: 36, padding: "16px 32px" }}>Parcoursup 2027</div>
        <div style={{ padding: "18px 32px 26px", fontFamily: TITLE, color: C.navy }}>
          <div style={{ fontSize: 32, fontWeight: 700, color: C.ink2 }}>Ouverture des vœux</div>
          <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1 }}>18</div>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1, color: C.pink }}>janvier</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 600, top: 470, fontFamily: TITLE, fontWeight: 800, fontSize: 260, color: C.gold, transform: `scale(${q}) rotate(${12 + shake}deg)`, textShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>?</div>
    </Frame>
  );
};

// 1. Élèves : le quiz
const S1E: React.FC<SP> = (p) => (
  <Frame {...p} accent={C.mint} accent2={C.blue}>
    <Phone shots={[{ img: "quiz", y: 192, at: 0 }, { img: "quiz", y: 420, at: 0.9 }]} len={p.len} x={540} y={330} delay={2} />
    <div style={{ position: "absolute", left: 64, top: 420, display: "flex", flexDirection: "column", gap: 26 }}>
      <Chip at={0.3} len={p.len} color={C.gold} dark icon="_jour">5 minutes</Chip>
      <Chip at={0.42} len={p.len} color={C.mint} dark icon="_check">Gratuit</Chip>
      <Chip at={0.7} len={p.len} color={C.pink} icon="_star">Des métiers</Chip>
      <Chip at={0.8} len={p.len} color={C.white} dark icon="_spark">pour toi</Chip>
    </div>
  </Frame>
);

// 1. Parents : le brouillard des questions
const S1P: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qs = ["Licence ?", "BTS ?", "BUT ?", "École privée ?", "Combien ça coûte ?", "Quelles chances ?", "Quel métier ?"];
  const pos = [[64, 360], [430, 330], [740, 430], [64, 520], [420, 620], [64, 760], [120, 920]];
  const fog = interpolate(frame, [LEAD + p.len * 0.6, LEAD + p.len * 0.95], [0, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Frame {...p} accent={C.blue} accent2={C.pink} pose="think" mascot={380}>
      {qs.map((q, k) => {
        const s = spring({ frame: frame - (LEAD + 3 + k * 5), fps, config: { damping: 9, mass: 0.6 } });
        const dx = Math.sin(frame / 14 + k) * 14, dy = Math.cos(frame / 17 + k * 2) * 12;
        return (
          <div key={k} style={{ position: "absolute", left: pos[k][0], top: pos[k][1], transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(${Math.sin(k * 3) * 6}deg)`, background: k % 3 === 0 ? C.gold : k % 3 === 1 ? C.white : C.pink, color: k % 3 === 2 ? C.white : C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 50, padding: "16px 32px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: "0 14px 40px rgba(0,0,0,0.3)", filter: `blur(${fog * 9}px)` }}>{q}</div>
        );
      })}
      <AbsoluteFill style={{ background: "#AAB3CF", opacity: fog * 0.3, mixBlendMode: "screen", pointerEvents: "none" }} />
    </Frame>
  );
};

export const Count: React.FC<{ to: number; at: number }> = ({ to, at }) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [at, at + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <>{Math.round(to * (1 - Math.pow(1 - k, 3)))}</>;
};

// 2. Les fiches métiers (élèves) / quiz + 84 métiers (parents)
const S2: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const E = p.cible === "eleves";
  const shots: Shot[] = E
    ? [{ img: "fiche", y: 192, at: 0 }, { img: "fiche", y: 2050, at: 0.14 }, { img: "fiche", y: 2700, at: 0.32 }, { img: "fiche", y: 4550, at: 0.48 }, { img: "fiche", y: 7300, at: 0.66 }]
    : [{ img: "quiz", y: 192, at: 0 }, { img: "fiche", y: 192, at: 0.45 }, { img: "fiche", y: 2050, at: 0.95 }];
  return (
    <Frame {...p} accent={C.gold} accent2={C.blue}>
      <Phone shots={shots} len={p.len} x={540} y={300} delay={0} tilt={3} />
      <div style={{ position: "absolute", left: 64, top: 400, display: "flex", flexDirection: "column", gap: 24 }}>
        {E ? (
          <>
            <Chip at={0.12} len={p.len} color={C.gold} dark icon="_sal">Salaire</Chip>
            <Chip at={0.3} len={p.len} color={C.mint} dark icon="_book">Études</Chip>
            <Chip at={0.45} len={p.len} color={C.white} dark icon="_qual">Matières</Chip>
            <Chip at={0.62} len={p.len} color={C.pink} icon="_but">Tous les chemins</Chip>
          </>
        ) : (
          <>
            <Chip at={0.2} len={p.len} color={C.mint} dark icon="_check">Quiz : 0 €</Chip>
            <div style={{ marginTop: 18, fontFamily: TITLE, color: C.white, opacity: interpolate(frame, [LEAD + p.len * 0.45, LEAD + p.len * 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
              <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 1, color: C.gold }}><Count to={84} at={LEAD + Math.round(p.len * 0.5)} /></div>
              <div style={{ fontSize: 44, fontWeight: 700 }}>métiers expliqués</div>
              <div style={{ fontSize: 32, fontWeight: 600, color: "#D7DCEB", marginTop: 8 }}>études · salaire · chemins</div>
            </div>
          </>
        )}
      </div>
    </Frame>
  );
};

// 3. Le plan Parcoursup
const S3: React.FC<SP> = (p) => {
  const E = p.cible === "eleves";
  const shots: Shot[] = E
    ? [{ img: "plan", y: 192, at: 0 }, { img: "plan", y: 10000, at: 0.32 }, { img: "plan", y: 15700, at: 0.6 }, { img: "plan", y: 13450, at: 0.86 }]
    : [{ img: "plan", y: 192, at: 0 }, { img: "plan", y: 10000, at: 0.38 }, { img: "plan", y: 10950, at: 0.5 }, { img: "plan", y: 11650, at: 0.62 }, { img: "plan", y: 15700, at: 0.85 }];
  const chips: [string, string, boolean, string, number][] = E
    ? [["Tes vœux", C.gold, true, "_but", 0.3], ["Ton calendrier", C.mint, true, "_jour", 0.6], ["Ton projet motivé", C.pink, false, "_book", 0.85]]
    : [["Ambitieux", C.pink, false, "_fire", 0.38], ["Réalistes", C.gold, true, "_check", 0.5], ["Plan B", C.white, true, "_star", 0.62], ["Calendrier", C.mint, true, "_jour", 0.85]];
  return (
    <Frame {...p} accent={C.mint} accent2={C.blue}>
      <Phone shots={shots} len={p.len} x={540} y={300} tilt={-3} />
      <div style={{ position: "absolute", left: 64, top: 420, display: "flex", flexDirection: "column", gap: 24 }}>
        {chips.map(([t, col, dark, ic, at], k) => <Chip key={k} at={at} len={p.len} color={col} dark={dark} icon={ic}>{t}</Chip>)}
      </div>
    </Frame>
  );
};

// 4. Le prix
const S4: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const E = p.cible === "eleves";
  const price = spring({ frame: frame - (LEAD + Math.round(p.len * (E ? 0.35 : 0.05))), fps, config: { damping: 8, mass: 0.7 } });
  const rows: [string, string, number][] = E
    ? [["Quiz + fiches métiers", "gratuit", 0.15], ["Tout débloquer", "9,99 €", 0.7]]
    : [["Quiz + fiches métiers", "gratuit", 0.2], ["Offre complète", "9,99 €", 0.45], ["Abonnement", "aucun", 0.75]];
  return (
    <Frame {...p} accent={C.gold} accent2={C.pink} pose="cheer" mascot={400}>
      <div style={{ position: "absolute", left: 64, top: E ? 300 : 300, width: 600, background: C.white, borderRadius: 36, padding: "30px 34px", textAlign: "center", transform: `scale(${price}) rotate(-3deg)`, boxShadow: "0 26px 70px rgba(0,0,0,0.45)" }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 36, color: C.goldD }}>Plan Parcoursup d’un métier</div>
        <div style={{ fontFamily: TITLE, fontWeight: 800, fontSize: 230, lineHeight: 1, color: C.navy }}>1 €</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 32, color: C.ink2 }}>paiement unique</div>
      </div>
      <div style={{ position: "absolute", left: 64, top: 790, display: "flex", flexDirection: "column", gap: 18, width: 560 }}>
        {rows.map(([a, b, at], k) => {
          const s = spring({ frame: frame - (LEAD + Math.round(p.len * at)), fps, config: { damping: 12 } });
          return (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.1)", border: `3px solid ${[C.mint, C.gold, C.pink][k]}`, borderRadius: 24, padding: "14px 26px", fontFamily: TITLE, color: C.white, opacity: s, transform: `translateX(${(1 - s) * -80}px)` }}>
              <span style={{ fontSize: 34, fontWeight: 700 }}>{a}</span>
              <span style={{ fontSize: 40, fontWeight: 800, color: [C.mint, C.gold, C.pink][k] }}>{b}</span>
            </div>
          );
        })}
      </div>
    </Frame>
  );
};

// 5. Appel à l'action
const S5: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const pill = useIn(LEAD + Math.round(p.len * 0.45), 11);
  const btn = useIn(LEAD + 4, 12);
  const pulse = 1 + Math.sin(frame / 5) * 0.035;
  return (
    <Frame {...p} accent={C.gold} accent2={C.blue} textW={560}>
      <Phone shots={[{ img: "accueil", y: 192, at: 0 }]} len={p.len} x={560} y={260} tilt={4} />
      <div style={{ position: "absolute", left: 64, top: 520, display: "flex", flexDirection: "column", gap: 30, alignItems: "flex-start" }}>
        <div style={{ background: C.mint, color: C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 40, padding: "16px 30px", borderRadius: 999, transform: `scale(${btn})`, transformOrigin: "left center" }}>Quiz gratuit · 5 min</div>
        <div style={{ background: C.gold, color: C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 40, padding: "22px 30px", borderRadius: 28, transform: `scale(${pill * pulse})`, transformOrigin: "left center", boxShadow: "0 0 80px rgba(255,201,60,0.5)" }}>trouvetavoie.pages.dev</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 36, color: "#D7DCEB", opacity: pill, maxWidth: 440 }}>{p.cible === "parents" ? "Sans inscription, sur téléphone ou ordinateur" : "Sans inscription, direct sur ton tel"}</div>
      </div>
    </Frame>
  );
};

export const PubVideo: React.FC<PubProps> = ({ cible, voice }) => {
  const { voice: v, lens, durs, starts, total } = pubTimeline(cible, voice);
  const S = [S0, cible === "eleves" ? S1E : S1P, S2, S3, S4, S5];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tr: any[] = [slide({ direction: "from-right" }), wipe({ direction: "from-left" }), slide({ direction: "from-bottom" }), slide({ direction: "from-right" }), fade()];
  const at = (i: number, r: number) => starts[i] + LEAD + Math.round(lens[i] * r);
  const sfx: [string, number, number][] = [
    ["whoosh", 0, 0.3], ["pop", 2, 0.35], ["boom", at(0, 0.25), 0.35], ["pop", at(0, 0.7), 0.4],
    ...[1, 2, 3, 4, 5].map((i) => ["whoosh", starts[i] - 2, 0.35] as [string, number, number]),
    ...(cible === "eleves" ? [0.3, 0.42, 0.7, 0.8] : [0, 1, 2, 3, 4, 5, 6].map((k) => (3 + k * 5) / Math.max(1, lens[1]))).map((r) => ["pop", at(1, r), 0.3] as [string, number, number]),
    ...(cible === "eleves" ? [0.12, 0.3, 0.45, 0.62] : [0.2, 0.5]).map((r) => ["pop", at(2, r), 0.35] as [string, number, number]),
    ...(cible === "eleves" ? [0.3, 0.6, 0.85] : [0.38, 0.5, 0.62, 0.85]).map((r) => ["ding", at(3, r), 0.28] as [string, number, number]),
    ["cash", at(4, cible === "eleves" ? 0.35 : 0.05), 0.5],
    ["ding", at(5, 0.45), 0.5],
  ];
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Audio src={staticFile("audio/music.wav")} volume={(f) => (f > total - 45 ? 0.12 * Math.max(0, (total - f) / 45) : 0.1)} />
      {v
        ? PUB[cible].lu.map((_, i) => (
            <Sequence key={i} from={starts[i] + LEAD} durationInFrames={lens[i] + 12} layout="none">
              <Audio src={staticFile(`voice-pub-${cible}/scene${i}.wav`)} volume={1} />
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
            <Comp cible={cible} v={v} len={lens[i]} i={i} />
          </TransitionSeries.Sequence>,
          ...(i < S.length - 1 ? [<TransitionSeries.Transition key={`t${i}`} presentation={tr[i]} timing={linearTiming({ durationInFrames: T })} />] : []),
        ])}
      </TransitionSeries>
    </AbsoluteFill>
  );
};

/** Miniature 1080×1350 */
export const MiniPub: React.FC<{ cible: Cible }> = ({ cible }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #24306A 0%, ${C.navy} 62%, #070B1C 100%)`, fontFamily: TITLE, color: C.white, padding: "80px 64px" }}>
    <div style={{ alignSelf: "flex-start", background: C.gold, color: C.navy, fontWeight: 800, fontSize: 32, padding: "8px 28px", borderRadius: 999, letterSpacing: 1.5 }}>{cible === "parents" ? "PARENTS DE LYCÉENS" : "PARCOURSUP 2027"}</div>
    <div style={{ marginTop: 40, fontSize: cible === "parents" ? 70 : 84, fontWeight: 800, lineHeight: 1.05, width: 500 }}>
      {cible === "parents" ? <>Votre enfant sait quoi faire <span style={{ color: C.gold }}>après le bac</span> ?</> : <>Tu sais quoi faire <span style={{ color: C.gold }}>après le bac</span> ?</>}
    </div>
    <div style={{ marginTop: 30, fontSize: 40, fontWeight: 700, color: "#D7DCEB", width: 520 }}>Quiz gratuit + plan Parcoursup dès 1 €</div>
    <div style={{ position: "absolute", right: 50, top: 170, width: 470, height: 1020, borderRadius: 60, background: "#0B0F1F", padding: 14, transform: "rotate(5deg)", boxShadow: "0 40px 90px rgba(0,0,0,0.55)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 48, overflow: "hidden" }}>
        <Img src={staticFile("pub/accueil.png")} style={{ width: "100%", marginTop: -150 * (442 / 1170), clipPath: "inset(30px 0 0 0)" }} />
      </div>
    </div>
    <div style={{ position: "absolute", left: 64, bottom: 64 }}><Logo size={42} /></div>
  </AbsoluteFill>
);
