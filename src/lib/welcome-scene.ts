import type { COUPLE_POSES } from './couple-sprite-timeline';

type Pose = typeof COUPLE_POSES[number];
export const WELCOME_CUES = [
  {at:0, pose:'ready'},
  {at:330, pose:'approach'},
  {at:630, pose:'kiss'},
  {at:950, pose:'hug'},
  {at:1320, pose:'embrace'},
] as const satisfies readonly { at: number; pose: Pose }[];

export const WELCOME_DURATION_MS = 1600;

export function welcomeName(name: string) {
  const [first = '', second = ''] = name.trim().split(/\s+/);
  if (first.includes('@')) return '';
  const given = first.toLowerCase() === 'ana' && second.toLowerCase() === 'bia' ? first + ' ' + second : first;
  return Array.from(given).slice(0, 32).join('');
}

export function welcomePoseAt(ms: number, reduced = false): Pose {
  if (reduced) return 'embrace';
  return WELCOME_CUES.findLast(cue => ms >= cue.at)?.pose ?? 'ready';
}

export function welcomeRedirectDelay(reduced: boolean, interacted: boolean) {
  return reduced || interacted ? null : 2850;
}
