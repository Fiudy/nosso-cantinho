// The 96px atlas cells are read left to right, top to bottom.
export const COUPLE_POSES = ['ready','approach','kiss','embrace','hug','bow','toast','jump','settle'] as const;
type Pose = (typeof COUPLE_POSES)[number];
export type CelebrationKind = 'glass' | 'goal' | 'action';
type Timeline = readonly { pose: Pose; duration: number }[];

const scenes = {
  glass: [['toast',330],['ready',125],['approach',180],['kiss',280],['embrace',280],['hug',210],['settle',635]],
  goal: [['toast',300],['jump',280],['settle',180],['ready',145],['approach',160],['kiss',300],['embrace',380],['hug',245],['bow',235],['settle',775]],
  action: [['ready',190],['approach',220],['kiss',240],['embrace',320],['hug',300],['bow',290],['settle',480]],
} as const satisfies Record<CelebrationKind, readonly (readonly [Pose, number])[]>;

export function coupleTimeline(kind: CelebrationKind): Timeline {
  return scenes[kind].map(([pose, duration]) => ({pose, duration}));
}

export function coupleFrameAt(timeline: Timeline, milliseconds: number, reduceMotion = false): Pose | null {
  let end = 0;
  for (const frame of timeline) {
    end += frame.duration;
    if (milliseconds < end) return reduceMotion ? 'embrace' : frame.pose;
  }
  return null;
}
