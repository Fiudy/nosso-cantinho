// The 96px atlas cells are read left to right, top to bottom.
export const COUPLE_POSES = ['ready','approach','kiss','embrace','hug','bow','toast','jump','settle'] as const;
type Pose = (typeof COUPLE_POSES)[number];
export type CelebrationKind = 'glass' | 'goal' | 'action';
type Timeline = readonly { pose: Pose; duration: number }[];

const scenes = {
  glass: [['toast',240],['ready',110],['approach',155],['kiss',265],['embrace',245],['hug',160],['settle',225]],
  goal: [['toast',260],['jump',310],['settle',140],['ready',120],['approach',175],['kiss',330],['embrace',390],['hug',360],['bow',230],['settle',385]],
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
