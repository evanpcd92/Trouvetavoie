// Vidéo de présentation à épingler sur TikTok (1080×1920).
// Vraies captures du site dans un téléphone animé + vraies miniatures des vidéos « métier du jour ».
// Zones sûres TikTok : rien d'important au-dessus de 180 px, sous 1560 px, ni à droite (icônes) entre 700 et 1500 px.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { Mascot, Pose } from "./Mascot";
import { Background, C, Floaters, Logo, TITLE, useIn, Words } from "./ui";
import { PUB } from "./pub-texte";
import { Chip, Count, LEAD, mouth, Phone, pubTimeline, PubVoice, Shot, T } from "./Pub";

const P = PUB.tiktok;
type SP = { v: PubVoice | null; len: number; i: number };
const PS = 1.25;
const PX = (1080 - 498) / 2; // téléphone centré

const Frame: React.FC<SP & { accent: string; accent2: string; pose?: Pose; mascot?: number; mascotY?: number; children?: React.ReactNode }> = ({ v, len, i, accent, accent2, pose, mascot = 520, mascotY, children }) => {
  const frame = useCurrentFrame();
  const words = P.ecrit[i].split(" ").length;
  const m = useIn(4, 13);
  return (
    <AbsoluteFill>
      <Background accent={accent} accent2={accent2} />
      <Floaters color={accent} />
      {children}
      <div style={{ position: "absolute", left: 70, right: 70, top: 200 }}>
        <Words text={P.ecrit[i]} delay={LEAD} per={Math.max(2, (len * 0.45) / words)} style={{ fontFamily: TITLE, fontWeight: 800, fontSize: 92, lineHeight: 1.06, color: C.white, textShadow: "0 8px 30px rgba(0,0,0,0.5)" }} highlight={P.hl} />
      </div>
      {pose ? (
        <div style={{ position: "absolute", left: (1080 - mascot) / 2, top: mascotY ?? 1560 - mascot, transform: `translateY(${(1 - m) * 600}px)` }}>
          <Mascot pose={pose} mouth={mouth(v, i, frame)} size={mascot} seed={i} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// 0. Accroche : les questions qui tournent autour de la mascotte
const V0: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qs = ["Licence ?", "BTS ?", "BUT ?", "Quel métier ?", "Parcoursup ?", "École ?", "Alternance ?"];
  const pos = [[70, 480], [640, 450], [50, 650], [590, 630], [80, 820], [680, 800], [300, 950]];
  return (
    <Frame {...p} accent={C.pink} accent2={C.blue} pose="think" mascot={540} mascotY={1060}>
      {qs.map((q, k) => {
        const s = spring({ frame: frame - (LEAD + 2 + k * 4), fps, config: { damping: 9, mass: 0.6 } });
        const dx = Math.sin(frame / 14 + k) * 16, dy = Math.cos(frame / 17 + k * 2) * 14;
        return (
          <div key={k} style={{ position: "absolute", left: pos[k][0], top: pos[k][1], transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(${Math.sin(k * 3) * 7}deg)`, background: k % 3 === 0 ? C.gold : k % 3 === 1 ? C.white : C.pink, color: k % 3 === 2 ? C.white : C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 56, padding: "16px 34px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: "0 14px 40px rgba(0,0,0,0.35)" }}>{q}</div>
        );
      })}
    </Frame>
  );
};

// 1. Présentation : logo + page d'accueil
const V1: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame: frame - (LEAD + Math.round(p.len * 0.12)), fps, config: { damping: 9 } });
  const flash = interpolate(frame, [LEAD + p.len * 0.12, LEAD + p.len * 0.12 + 3, LEAD + p.len * 0.12 + 14], [0, 0.4, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tag = useIn(LEAD + Math.round(p.len * 0.45), 12);
  return (
    <Frame {...p} accent={C.gold} accent2={C.blue}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", transform: `scale(${logo})` }}><Logo size={78} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", opacity: tag, transform: `translateY(${(1 - tag) * 30}px)` }}>
        <div style={{ background: C.white, color: C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 40, padding: "12px 30px", borderRadius: 999 }}>Choisis ton métier. Trouve ton chemin.</div>
      </div>
      <Phone shots={[{ img: "accueil", y: 192, at: 0 }, { img: "accueil", y: 900, at: 0.95 }]} len={p.len} x={PX} y={620} tilt={0} delay={LEAD + 6} scale={PS} />
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </Frame>
  );
};

const Row: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 420, display: "flex", flexWrap: "wrap", gap: 16, zIndex: 2 }}>{children}</div>
);

// 2. Le quiz
const V2: React.FC<SP> = (p) => (
  <Frame {...p} accent={C.mint} accent2={C.blue}>
    <Phone shots={[{ img: "quiz", y: 192, at: 0 }, { img: "quiz", y: 420, at: 0.9 }]} len={p.len} x={PX} y={600} tilt={-2} scale={PS} />
    <Row>
      <Chip at={0.25} len={p.len} color={C.gold} dark icon="_jour" size={40}>5 minutes</Chip>
      <Chip at={0.38} len={p.len} color={C.mint} dark icon="_check" size={40}>Gratuit</Chip>
      <Chip at={0.7} len={p.len} color={C.pink} icon="_star" size={40}>Des métiers pour toi</Chip>
    </Row>
  </Frame>
);

// 3. Les fiches métiers
const V3: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shots: Shot[] = [{ img: "fiche", y: 192, at: 0 }, { img: "fiche", y: 2050, at: 0.38 }, { img: "fiche", y: 2700, at: 0.55 }, { img: "fiche", y: 4550, at: 0.7 }, { img: "fiche", y: 7300, at: 0.86 }];
  const badge = spring({ frame: frame - (LEAD + Math.round(p.len * 0.1)), fps, config: { damping: 8 } });
  return (
    <Frame {...p} accent={C.gold} accent2={C.pink}>
      <Phone shots={shots} len={p.len} x={PX} y={600} tilt={2} scale={PS} />
      <div style={{ position: "absolute", right: 40, top: 560, width: 250, height: 250, borderRadius: "50%", background: C.gold, color: C.navy, display: "grid", placeItems: "center", textAlign: "center", fontFamily: TITLE, transform: `scale(${badge}) rotate(${(1 - badge) * 40 + 8}deg)`, boxShadow: "0 20px 50px rgba(0,0,0,0.45)", zIndex: 3 }}>
        <div><div style={{ fontSize: 110, fontWeight: 800, lineHeight: 0.95 }}><Count to={84} at={LEAD + Math.round(p.len * 0.1)} /></div><div style={{ fontSize: 34, fontWeight: 800 }}>métiers</div></div>
      </div>
      <div style={{ position: "absolute", left: 50, top: 900, display: "flex", flexDirection: "column", gap: 20, zIndex: 2 }}>
        <Chip at={0.38} len={p.len} color={C.gold} dark icon="_sal" size={42}>Salaire</Chip>
        <Chip at={0.5} len={p.len} color={C.mint} dark icon="_book" size={42}>Études</Chip>
        <Chip at={0.62} len={p.len} color={C.white} dark icon="_qual" size={42}>Matières</Chip>
        <Chip at={0.8} len={p.len} color={C.pink} icon="_but" size={42}>Tous les chemins</Chip>
      </div>
    </Frame>
  );
};

// 4. Le plan Parcoursup + prix
const V4: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shots: Shot[] = [{ img: "plan", y: 192, at: 0 }, { img: "plan", y: 10000, at: 0.32 }, { img: "plan", y: 15700, at: 0.5 }, { img: "plan", y: 13450, at: 0.7 }];
  const price = spring({ frame: frame - (LEAD + Math.round(p.len * 0.86)), fps, config: { damping: 7, mass: 0.7 } });
  return (
    <Frame {...p} accent={C.mint} accent2={C.blue}>
      <Phone shots={shots} len={p.len} x={PX} y={600} tilt={-2} scale={PS} />
      <Row>
        <Chip at={0.3} len={p.len} color={C.gold} dark icon="_but" size={40}>Tes vœux</Chip>
        <Chip at={0.45} len={p.len} color={C.mint} dark icon="_jour" size={40}>Ton calendrier</Chip>
        <Chip at={0.62} len={p.len} color={C.pink} icon="_book" size={40}>Ton projet motivé</Chip>
      </Row>
      <div style={{ position: "absolute", left: 60, top: 1180, background: C.white, color: C.navy, borderRadius: 30, padding: "18px 34px", textAlign: "center", fontFamily: TITLE, transform: `scale(${price}) rotate(-8deg)`, boxShadow: "0 24px 60px rgba(0,0,0,0.5)", zIndex: 3 }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: C.goldD }}>dès</div>
        <div style={{ fontSize: 140, fontWeight: 800, lineHeight: 0.95 }}>1 €</div>
      </div>
    </Frame>
  );
};

// 5. Le compte : un métier par jour (vraies miniatures) + abonne-toi
const V5: React.FC<SP> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const minis = ["pilote", "medecin", "graphiste", "cuisinier"];
  const btn = spring({ frame: frame - (LEAD + Math.round(p.len * 0.42)), fps, config: { damping: 9 } });
  const bio = useIn(LEAD + Math.round(p.len * 0.72), 12);
  const pulse = 1 + Math.sin(frame / 5) * 0.04;
  return (
    <Frame {...p} accent={C.gold} accent2={C.pink}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, height: 640 }}>
        {minis.map((m, k) => {
          const s = spring({ frame: frame - (LEAD + 3 + k * 5), fps, config: { damping: 12 } });
          const rot = (k - 1.5) * 9;
          return (
            <div key={m} style={{ position: "absolute", left: 540 - 150 + (k - 1.5) * 190, top: Math.abs(k - 1.5) * 30, width: 300, height: 533, borderRadius: 28, overflow: "hidden", border: "6px solid #fff", boxShadow: "0 24px 60px rgba(0,0,0,0.5)", transform: `translateY(${(1 - s) * 700}px) rotate(${rot}deg)`, zIndex: k === 1 || k === 2 ? 2 : 1 }}>
              <Img src={staticFile(`pub/mini/${m}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1110, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        <div style={{ background: C.pink, color: C.white, fontFamily: TITLE, fontWeight: 800, fontSize: 58, padding: "20px 56px", borderRadius: 999, transform: `scale(${btn * pulse})`, boxShadow: "0 0 70px rgba(232,67,106,0.55)" }}>+ Abonne-toi</div>
        <div style={{ background: C.gold, color: C.navy, fontFamily: TITLE, fontWeight: 800, fontSize: 44, padding: "16px 36px", borderRadius: 24, opacity: bio, transform: `translateY(${(1 - bio) * 30}px)` }}>Quiz gratuit : lien en bio</div>
        <div style={{ opacity: bio }}><Logo size={40} /></div>
      </div>
    </Frame>
  );
};

export type TikTokProps = { voice?: PubVoice | null };

export const PubTikTokVideo: React.FC<TikTokProps> = ({ voice }) => {
  const { voice: v, lens, durs, starts, total } = pubTimeline("tiktok", voice);
  const S = [V0, V1, V2, V3, V4, V5];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tr: any[] = [wipe({ direction: "from-bottom" }), slide({ direction: "from-right" }), slide({ direction: "from-bottom" }), slide({ direction: "from-right" }), fade()];
  const at = (i: number, r: number) => starts[i] + LEAD + Math.round(lens[i] * r);
  const sfx: [string, number, number][] = [
    ["whoosh", 0, 0.3],
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ["pop", starts[0] + LEAD + 2 + k * 4, 0.25] as [string, number, number]),
    ...[1, 2, 3, 4, 5].map((i) => ["whoosh", starts[i] - 2, 0.35] as [string, number, number]),
    ["boom", at(1, 0.12), 0.4], ["pop", at(1, 0.45), 0.35],
    ...[0.25, 0.38, 0.7].map((r) => ["pop", at(2, r), 0.3] as [string, number, number]),
    ["ding", at(3, 0.1), 0.45],
    ...[0.38, 0.5, 0.62, 0.8].map((r) => ["pop", at(3, r), 0.3] as [string, number, number]),
    ...[0.3, 0.45, 0.62].map((r) => ["ding", at(4, r), 0.25] as [string, number, number]),
    ["cash", at(4, 0.86), 0.5],
    ...[0, 1, 2, 3].map((k) => ["pop", starts[5] + LEAD + 3 + k * 5, 0.3] as [string, number, number]),
    ["ding", at(5, 0.42), 0.5],
  ];
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Audio src={staticFile("audio/music.wav")} volume={(f) => (f > total - 45 ? 0.12 * Math.max(0, (total - f) / 45) : 0.1)} />
      {v
        ? P.lu.map((_, i) => (
            <Sequence key={i} from={starts[i] + LEAD} durationInFrames={lens[i] + 12} layout="none">
              <Audio src={staticFile(`voice-pub-tiktok/scene${i}.wav`)} volume={1} />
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
            <Comp v={v} len={lens[i]} i={i} />
          </TransitionSeries.Sequence>,
          ...(i < S.length - 1 ? [<TransitionSeries.Transition key={`t${i}`} presentation={tr[i]} timing={linearTiming({ durationInFrames: T })} />] : []),
        ])}
      </TransitionSeries>
    </AbsoluteFill>
  );
};

/** Miniature (couverture) 1080×1920 de la vidéo épinglée */
export const MiniPubTikTok: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #24306A 0%, ${C.navy} 62%, #070B1C 100%)`, fontFamily: TITLE, color: C.white }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center" }}>
      <div style={{ background: C.gold, color: C.navy, fontWeight: 800, fontSize: 44, padding: "10px 36px", borderRadius: 999, letterSpacing: 1.5 }}>COMMENCE ICI</div>
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, top: 340, textAlign: "center", fontSize: 118, fontWeight: 800, lineHeight: 1.02 }}>
      Tu sais pas quoi faire <span style={{ color: C.gold }}>après le bac</span> ?
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center" }}><Mascot pose="wave" size={620} /></div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 300, display: "flex", justifyContent: "center" }}><Logo size={60} /></div>
  </AbsoluteFill>
);
