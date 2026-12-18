// Pub Facebook « Parents » v2 (1080×1350, format 4:5), faite pour la pub payante (18/12/2026).
// Règles : accroche lisible dès la 1re seconde (beaucoup regardent sans le son), vraies captures du site en version gratuite,
// seulement ce qui est gratuit et réel (quiz, 3 métiers, fiches), « plus de 140 métiers » (143 sur le site), aucun prix.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { C, Logo, TITLE, useIn } from "./ui";
import { Mascot } from "./Mascot";
import { Chip, Count, Frame, LEAD, Phone, PubVoice, pubTimeline, T } from "./Pub";

const CIBLE = "parents2" as const;
type SP = { cible: typeof CIBLE; v: PubVoice | null; len: number; i: number };

// 0. Accroche : la date, visible tout de suite
const S0: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cal = spring({ frame: frame - 2, fps, config: { damping: 11 } });
  const q = spring({ frame: frame - (LEAD + Math.round(p.len * 0.62)), fps, config: { damping: 7, mass: 0.8 } });
  const shake = Math.sin(frame / 3) * 3 * Math.min(1, q);
  return (
    <Frame {...p} accent={C.pink} accent2={C.blue} pose="think" mascot={470} perK={0.12}>
      <div style={{ position: "absolute", left: 64, top: 32, background: C.gold, color: C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 30, letterSpacing: 2, padding: "6px 24px", borderRadius: 999 }}>PARENTS DE LYCÉENS</div>
      <div style={{ position: "absolute", left: 64, top: 430, width: 600, transform: `scale(${0.6 + 0.4 * cal}) rotate(${(1 - cal) * -10 - 3}deg)`, transformOrigin: "left top", background: C.white, borderRadius: 34, overflow: "hidden", boxShadow: "0 26px 70px rgba(0,0,0,0.45)" }}>
        <div style={{ background: C.pink, color: C.white, fontFamily: TITLE, fontWeight: 800, fontSize: 36, padding: "16px 32px" }}>Parcoursup 2027</div>
        <div style={{ padding: "18px 32px 26px", fontFamily: TITLE, color: C.navy }}>
          <div style={{ fontSize: 32, fontWeight: 700, color: C.ink2 }}>Ouverture des vœux</div>
          <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1 }}>18</div>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1, color: C.pink }}>janvier</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 600, top: 480, fontFamily: TITLE, fontWeight: 800, fontSize: 260, color: C.gold, transform: `scale(${q}) rotate(${12 + shake}deg)`, textShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>?</div>
    </Frame>
  );
};

// 1. Le brouillard des questions
const S1: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qs = ["Licence ?", "BTS ?", "BUT ?", "École privée ?", "Combien ça coûte ?", "Quelles chances ?", "Quel métier ?"];
  const pos = [[64, 360], [430, 330], [740, 430], [64, 520], [420, 620], [64, 760], [120, 920]];
  const fog = interpolate(frame, [LEAD + p.len * 0.6, LEAD + p.len * 0.95], [0, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Frame {...p} perK={0.3} accent={C.blue} accent2={C.pink} pose="think" mascot={380}>
      {qs.map((t, k) => {
        const s = spring({ frame: frame - (LEAD + 3 + k * 5), fps, config: { damping: 9, mass: 0.6 } });
        const dx = Math.sin(frame / 14 + k) * 14, dy = Math.cos(frame / 17 + k * 2) * 12;
        return (
          <div key={k} style={{ position: "absolute", left: pos[k][0], top: pos[k][1], transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(${Math.sin(k * 3) * 6}deg)`, background: k % 3 === 0 ? C.gold : k % 3 === 1 ? C.white : C.pink, color: k % 3 === 2 ? C.white : C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 50, padding: "16px 32px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: "0 14px 40px rgba(0,0,0,0.3)", filter: `blur(${fog * 9}px)` }}>{t}</div>
        );
      })}
      <AbsoluteFill style={{ background: "#AAB3CF", opacity: fog * 0.3, mixBlendMode: "screen", pointerEvents: "none" }} />
    </Frame>
  );
};

// 2. Le quiz (vraies captures, version gratuite)
const S2: React.FC<SP> = (p) => (
  <Frame {...p} perK={0.3} accent={C.mint} accent2={C.blue}>
    <Phone shots={[{ img: "p2_quiz", y: 0, at: 0 }, { img: "p2_quiz2", y: 0, at: 0.55 }]} len={p.len} x={540} y={300} delay={0} tilt={3} />
    <div style={{ position: "absolute", left: 64, top: 420, display: "flex", flexDirection: "column", gap: 26 }}>
      <Chip at={0.42} len={p.len} color={C.gold} dark icon="_jour">5 minutes</Chip>
      <Chip at={0.56} len={p.len} color={C.mint} dark icon="_check">Gratuit</Chip>
      <Chip at={0.72} len={p.len} color={C.white} dark icon="_star">Sans inscription</Chip>
    </div>
  </Frame>
);

// 3. Le résultat : les 3 métiers
const S3: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = spring({ frame: frame - (LEAD + Math.round(p.len * 0.2)), fps, config: { damping: 8, mass: 0.7 } });
  return (
    <Frame {...p} perK={0.3} accent={C.gold} accent2={C.pink}>
      <Phone shots={[{ img: "p2_resultats", y: 0, at: 0 }, { img: "p2_resultats", y: 1150, at: 0.75 }]} len={p.len} x={540} y={300} delay={0} tilt={-3} />
      <div style={{ position: "absolute", left: 64, top: 400, fontFamily: TITLE, color: C.white, transform: `scale(${n})`, transformOrigin: "left center" }}>
        <div style={{ fontSize: 230, fontWeight: 800, lineHeight: 0.9, color: C.gold }}>3</div>
        <div style={{ fontSize: 46, fontWeight: 800 }}>métiers</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#D7DCEB" }}>faits pour son profil</div>
      </div>
      <div style={{ position: "absolute", left: 64, top: 820 }}>
        <Chip at={0.72} len={p.len} color={C.mint} dark icon="_sal" size={40}>Salaire de début</Chip>
      </div>
    </Frame>
  );
};

// 4. Plus de 140 métiers : la liste puis une fiche
const S4: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [LEAD + p.len * 0.12, LEAD + p.len * 0.12 + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const plus = useIn(LEAD + Math.round(p.len * 0.12) + 26, 10);
  return (
    <Frame {...p} perK={0.3} accent={C.blue} accent2={C.gold}>
      <Phone shots={[{ img: "p2_metiers", y: 0, at: 0 }, { img: "p2_fiche", y: 0, at: 0.4 }, { img: "p2_fiche", y: 1250, at: 0.72 }]} len={p.len} x={540} y={300} delay={0} tilt={3} />
      <div style={{ position: "absolute", left: 64, top: 380, fontFamily: TITLE, color: C.white, opacity: Math.min(1, k * 3) }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#D7DCEB" }}>plus de</div>
        <div style={{ fontSize: 170, fontWeight: 800, lineHeight: 0.95, color: C.gold }}>
          <Count to={140} at={LEAD + Math.round(p.len * 0.12)} />
          <span style={{ display: "inline-block", transform: `scale(${plus})` }}>+</span>
        </div>
        <div style={{ fontSize: 44, fontWeight: 800 }}>métiers</div>
      </div>
      <div style={{ position: "absolute", left: 64, top: 730, display: "flex", flexDirection: "column", gap: 20 }}>
        <Chip at={0.5} len={p.len} color={C.white} dark icon="_qual" size={40}>Le quotidien</Chip>
        <Chip at={0.62} len={p.len} color={C.gold} dark icon="_sal" size={40}>Le salaire</Chip>
        <Chip at={0.76} len={p.len} color={C.pink} icon="_book" size={40}>Les études</Chip>
      </div>
      <div style={{ position: "absolute", left: 64, top: 1130, fontFamily: TITLE, fontWeight: 700, fontSize: 28, color: "#D7DCEB", opacity: interpolate(frame, [LEAD + p.len * 0.8, LEAD + p.len * 0.9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        Sources : Parcoursup, Onisep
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
    <Frame {...p} perK={0.3} accent={C.gold} accent2={C.blue} textW={560}>
      <Phone shots={[{ img: "p2_accueil", y: 0, at: 0 }]} len={p.len} x={560} y={260} tilt={4} />
      <div style={{ position: "absolute", left: 64, top: 470, display: "flex", flexDirection: "column", gap: 28, alignItems: "flex-start" }}>
        <div style={{ background: C.mint, color: C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 40, padding: "16px 30px", borderRadius: 999, transform: `scale(${btn})`, transformOrigin: "left center" }}>Quiz gratuit · 5 min</div>
        <div style={{ background: C.gold, color: C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 40, padding: "22px 30px", borderRadius: 28, transform: `scale(${pill * pulse})`, transformOrigin: "left center", boxShadow: "0 0 80px rgba(255,201,60,0.5)" }}>trouvetavoie.pages.dev</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 34, color: "#D7DCEB", opacity: pill, maxWidth: 440 }}>Sans inscription, sur téléphone ou ordinateur</div>
      </div>
    </Frame>
  );
};

export type PubParents2Props = { voice?: PubVoice | null };

export const PubParents2Video: React.FC<PubParents2Props> = ({ voice }) => {
  const { voice: v, lens, durs, starts, total } = pubTimeline(CIBLE, voice);
  const S = [S0, S1, S2, S3, S4, S5];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tr: any[] = [slide({ direction: "from-right" }), wipe({ direction: "from-left" }), slide({ direction: "from-bottom" }), slide({ direction: "from-right" }), fade()];
  const at = (i: number, r: number) => starts[i] + LEAD + Math.round(lens[i] * r);
  const sfx: [string, number, number][] = [
    ["whoosh", 0, 0.3], ["boom", 4, 0.3], ["pop", at(0, 0.62), 0.4],
    ...[1, 2, 3, 4, 5].map((i) => ["whoosh", starts[i] - 2, 0.35] as [string, number, number]),
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ["pop", starts[1] + LEAD + 3 + k * 5, 0.28] as [string, number, number]),
    ...[0.42, 0.56, 0.72].map((r) => ["pop", at(2, r), 0.35] as [string, number, number]),
    ["ding", at(3, 0.2), 0.45], ["pop", at(3, 0.72), 0.35],
    ["ding", at(4, 0.12) + 28, 0.45],
    ...[0.5, 0.62, 0.76].map((r) => ["pop", at(4, r), 0.32] as [string, number, number]),
    ["ding", at(5, 0.45), 0.5],
  ];
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Audio src={staticFile("audio/music.wav")} volume={(f) => (f > total - 45 ? 0.12 * Math.max(0, (total - f) / 45) : 0.1)} />
      {v
        ? lens.map((_, i) => (
            <Sequence key={i} from={starts[i] + LEAD} durationInFrames={lens[i] + 12} layout="none">
              <Audio src={staticFile(`voice-pub-${CIBLE}/scene${i}.wav`)} volume={1} />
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
            <Comp cible={CIBLE} v={v} len={lens[i]} i={i} />
          </TransitionSeries.Sequence>,
          ...(i < S.length - 1 ? [<TransitionSeries.Transition key={`t${i}`} presentation={tr[i]} timing={linearTiming({ durationInFrames: T })} />] : []),
        ])}
      </TransitionSeries>
    </AbsoluteFill>
  );
};

/** Miniature 1080×1350 (image de couverture de la pub) */
export const MiniPubParents2: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #24306A 0%, ${C.navy} 62%, #070B1C 100%)`, fontFamily: TITLE, color: C.white, padding: "80px 64px" }}>
    <div style={{ alignSelf: "flex-start", background: C.gold, color: C.navy, fontWeight: 800, fontSize: 32, padding: "8px 28px", borderRadius: 999, letterSpacing: 1.5 }}>PARENTS DE LYCÉENS</div>
    <div style={{ marginTop: 40, fontSize: 72, fontWeight: 800, lineHeight: 1.05, width: 520 }}>
      Votre enfant ne sait pas quoi faire <span style={{ color: C.gold }}>après le bac</span> ?
    </div>
    <div style={{ marginTop: 30, fontSize: 40, fontWeight: 700, color: "#D7DCEB", width: 500 }}>Quiz d’orientation gratuit + plus de 140 métiers expliqués</div>
    <div style={{ position: "absolute", right: 50, top: 170, width: 470, height: 1020, borderRadius: 60, background: "#0B0F1F", padding: 14, transform: "rotate(5deg)", boxShadow: "0 40px 90px rgba(0,0,0,0.55)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 48, overflow: "hidden", background: "#fff" }}>
        <img src={staticFile("pub/p2_accueil.png")} style={{ width: "100%", display: "block" }} />
      </div>
    </div>
    <div style={{ position: "absolute", left: 40, bottom: -20 }}><Mascot pose="point" size={360} lookX={0.6} /></div>
    <div style={{ position: "absolute", left: 360, bottom: 64 }}><Logo size={40} /></div>
  </AbsoluteFill>
);
