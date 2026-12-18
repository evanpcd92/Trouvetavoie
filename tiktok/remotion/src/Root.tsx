import React from "react";
import { Composition, staticFile } from "remotion";
import { MetierVideo, VideoProps } from "./Video";
import { FPS, timeline, VoiceData } from "./timing";
import { histoireTimeline, HistoireProps, HVoice, MonHistoire } from "./Histoire";
import { MiniReorientation, ReoProps, ReorientationVideo, reoTimeline, RVoice } from "./Reorientation";
import { MiniParents, ParentsProps, ParentsVideo, parentsTimeline, PVoice } from "./Parents";
import { MiniHistoire, Miniature, MiniatureProps, OgImage } from "./Miniature";
import { MiniReorientation2, R2Props, R2Voice, Reorientation2Video, reo2Timeline } from "./Reorientation2";
import { MiniReoQuestion, QProps, QVoice, ReoQuestionVideo, reoQTimeline, episodeDe } from "./ReoQuestion";
import { MiniPubTikTok, PubTikTokVideo, TikTokProps } from "./PubTikTok";
import { MiniPub, PubProps, PubVideo, PubVoice, pubTimeline } from "./Pub";
import { MiniPubParents2, PubParents2Props, PubParents2Video } from "./PubParents2";
import { MiniPresentation, PresentationVideo, PresProps, presTimeline, PVoice as PresVoice } from "./Presentation";

/** charge la voix générée par scripts/make_voice.py (public/voice/voice.json) si elle correspond au métier */
async function loadVoice(metier: string): Promise<VoiceData | null> {
  try {
    const r = await fetch(staticFile("voice/voice.json"));
    if (!r.ok) return null;
    const v = (await r.json()) as VoiceData;
    return v.key === metier ? v : null;
  } catch {
    return null;
  }
}

export const RemotionRoot: React.FC = () => (
  <>
  <Composition
    id="MetierDuJour"
    component={MetierVideo}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={timeline("infirmier").total}
    defaultProps={{ metier: "infirmier", voice: null } as VideoProps}
    calculateMetadata={async ({ props }) => {
      const voice = props.voice ?? (await loadVoice(props.metier));
      return { durationInFrames: timeline(props.metier, voice).total, props: { ...props, voice } };
    }}
  />
  <Composition
    id="MonHistoire"
    component={MonHistoire}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={histoireTimeline(null).total}
    defaultProps={{ voice: null } as HistoireProps}
    calculateMetadata={async ({ props }) => {
      let voice: HVoice | null = (props.voice as HVoice | null) ?? null;
      if (!voice) {
        try {
          const r = await fetch(staticFile("voice-histoire/voice.json"));
          if (r.ok) voice = (await r.json()) as HVoice;
        } catch {
          voice = null;
        }
      }
      return { durationInFrames: histoireTimeline(voice).total, props: { ...props, voice } };
    }}
  />
  <Composition
    id="Parents"
    component={ParentsVideo}
    width={1080}
    height={1350}
    fps={FPS}
    durationInFrames={parentsTimeline(null).total}
    defaultProps={{ voice: null } as ParentsProps}
    calculateMetadata={async ({ props }) => {
      let voice: PVoice | null = (props.voice as PVoice | null) ?? null;
      if (!voice) {
        try {
          const r = await fetch(staticFile("voice-parents/voice.json"));
          if (r.ok) voice = (await r.json()) as PVoice;
        } catch {
          voice = null;
        }
      }
      return { durationInFrames: parentsTimeline(voice).total, props: { ...props, voice } };
    }}
  />
  <Composition
    id="Reorientation"
    component={ReorientationVideo}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={reoTimeline(null).total}
    defaultProps={{ voice: null } as ReoProps}
    calculateMetadata={async ({ props }) => {
      let voice: RVoice | null = (props.voice as RVoice | null) ?? null;
      if (!voice) {
        try {
          const r = await fetch(staticFile("voice-reorientation/voice.json"));
          if (r.ok) voice = (await r.json()) as RVoice;
        } catch {
          voice = null;
        }
      }
      return { durationInFrames: reoTimeline(voice).total, props: { ...props, voice } };
    }}
  />
  <Composition
    id="Presentation"
    component={PresentationVideo}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={presTimeline(null).total}
    defaultProps={{ voice: null } as PresProps}
    calculateMetadata={async ({ props }) => {
      let voice: PresVoice | null = (props.voice as PresVoice | null) ?? null;
      if (!voice) {
        try {
          const r = await fetch(staticFile("voice-presentation/voice.json"));
          if (r.ok) voice = (await r.json()) as PresVoice;
        } catch {
          voice = null;
        }
      }
      return { durationInFrames: presTimeline(voice).total, props: { ...props, voice } };
    }}
  />
  <Composition id="MiniPresentation" component={MiniPresentation} width={1080} height={1920} fps={FPS} durationInFrames={1} />
  <Composition
    id="Reorientation2"
    component={Reorientation2Video}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={reo2Timeline(null).total}
    defaultProps={{ voice: null } as R2Props}
    calculateMetadata={async ({ props }) => {
      let voice: R2Voice | null = (props.voice as R2Voice | null) ?? null;
      if (!voice) {
        try {
          const r = await fetch(staticFile("voice-reorientation2/voice.json"));
          if (r.ok) voice = (await r.json()) as R2Voice;
        } catch {
          voice = null;
        }
      }
      return { durationInFrames: reo2Timeline(voice).total, props: { ...props, voice } };
    }}
  />
  <Composition id="MiniReorientation2" component={MiniReorientation2} width={1080} height={1920} fps={FPS} durationInFrames={1} />
  <Composition
    id="ReoQuestion"
    component={ReoQuestionVideo}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={reoQTimeline("premiere-annee", null).total}
    defaultProps={{ id: "premiere-annee", voice: null } as QProps}
    calculateMetadata={async ({ props }) => {
      const id = episodeDe(props.id).id;
      let voice: QVoice | null = (props.voice as QVoice | null) ?? null;
      if (!voice) {
        try {
          const r = await fetch(staticFile(`voice-reo-${id}/voice.json`));
          if (r.ok) voice = (await r.json()) as QVoice;
        } catch {
          voice = null;
        }
      }
      return { durationInFrames: reoQTimeline(id, voice).total, props: { ...props, voice } };
    }}
  />
  <Composition id="MiniReoQuestion" component={MiniReoQuestion} width={1080} height={1920} fps={FPS} durationInFrames={1} defaultProps={{ id: "premiere-annee" }} />
  <Composition id="MiniReorientation" component={MiniReorientation} width={1080} height={1920} fps={FPS} durationInFrames={1} />
  <Composition id="MiniParents" component={MiniParents} width={1080} height={1350} fps={FPS} durationInFrames={1} />
  <Composition id="Miniature" component={Miniature} width={1080} height={1920} fps={FPS} durationInFrames={1} defaultProps={{ metier: "infirmier" } as MiniatureProps} />
  <Composition id="MiniHistoire" component={MiniHistoire} width={1080} height={1920} fps={FPS} durationInFrames={1} />
  <Composition id="OgImage" component={OgImage} width={1200} height={630} fps={FPS} durationInFrames={1} />
  {(["eleves", "parents"] as const).map((cible) => (
    <React.Fragment key={cible}>
      <Composition
        id={cible === "eleves" ? "PubEleves" : "PubParents"}
        component={PubVideo}
        width={1080}
        height={1350}
        fps={FPS}
        durationInFrames={pubTimeline(cible, null).total}
        defaultProps={{ cible, voice: null } as PubProps}
        calculateMetadata={async ({ props }) => {
          let voice: PubVoice | null = (props.voice as PubVoice | null) ?? null;
          if (!voice) {
            try {
              const r = await fetch(staticFile(`voice-pub-${props.cible}/voice.json`));
              if (r.ok) voice = (await r.json()) as PubVoice;
            } catch {
              voice = null;
            }
          }
          return { durationInFrames: pubTimeline(props.cible, voice).total, props: { ...props, voice } };
        }}
      />
      <Composition id={cible === "eleves" ? "MiniPubEleves" : "MiniPubParents"} component={MiniPub} width={1080} height={1350} fps={FPS} durationInFrames={1} defaultProps={{ cible }} />
    </React.Fragment>
  ))}
  <Composition
    id="PubTikTok"
    component={PubTikTokVideo}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={pubTimeline("tiktok", null).total}
    defaultProps={{ voice: null } as TikTokProps}
    calculateMetadata={async ({ props }) => {
      let voice: PubVoice | null = (props.voice as PubVoice | null) ?? null;
      if (!voice) {
        try {
          const r = await fetch(staticFile("voice-pub-tiktok/voice.json"));
          if (r.ok) voice = (await r.json()) as PubVoice;
        } catch {
          voice = null;
        }
      }
      return { durationInFrames: pubTimeline("tiktok", voice).total, props: { ...props, voice } };
    }}
  />
  <Composition
    id="PubParents2"
    component={PubParents2Video}
    width={1080}
    height={1350}
    fps={FPS}
    durationInFrames={pubTimeline("parents2", null).total}
    defaultProps={{ voice: null } as PubParents2Props}
    calculateMetadata={async ({ props }) => {
      let voice: PubVoice | null = (props.voice as PubVoice | null) ?? null;
      if (!voice) {
        try {
          const r = await fetch(staticFile("voice-pub-parents2/voice.json"));
          if (r.ok) voice = (await r.json()) as PubVoice;
        } catch {
          voice = null;
        }
      }
      return { durationInFrames: pubTimeline("parents2", voice).total, props: { ...props, voice } };
    }}
  />
  <Composition id="MiniPubParents2" component={MiniPubParents2} width={1080} height={1350} fps={FPS} durationInFrames={1} />
  <Composition id="MiniPubTikTok" component={MiniPubTikTok} width={1080} height={1920} fps={FPS} durationInFrames={1} />
  </>
);
