export type Kind = 'clarity' | 'fit';
export interface Answer { value: string; evidence: boolean; }
export type Answers = Record<string, Answer>;
export const assessmentTransferKey = 'zenwork:assessment-to-contact:v1';

export function isClarityScore(value: string) {
  return /^[1-5]$/.test(value);
}

export function rankClarity(answers: Answers) {
  return Object.entries(answers)
    .filter(([, answer]) => isClarityScore(answer.value))
    .sort(([, a], [, b]) => Number(a.value) - Number(b.value) || Number(a.evidence) - Number(b.evidence))
    .map(([id]) => id);
}

export function fitDirection(answers: Answers) {
  const values = Object.values(answers).map(item => item.value);
  const yes = values.filter(value => value === 'yes').length;
  const no = values.filter(value => value === 'no').length;
  const core = ['owner', 'time', 'resources'].map(id => answers[id]?.value);
  if (core.includes('no') || answers.ethics?.value === 'no' || no >= 3) return 'prepare';
  const addressed = yes + no;
  if (core.every(value => value === 'yes') && addressed >= 6 && yes / addressed >= .75
    && values.filter(value => value === 'unknown').length < 3) return 'ready';
  return 'discuss';
}

export function radarPoint(index: number, count: number, score: number) {
  const angle = index * 2 * Math.PI / count - Math.PI / 2;
  return [120 + Math.cos(angle) * 15 * score, 120 + Math.sin(angle) * 15 * score];
}
