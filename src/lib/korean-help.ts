// Detects Korean (Hangul) characters so Korean-help turns can be skipped
// when picking English utterances for review.
const HANGUL = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/;

export function hasHangul(text: string): boolean {
  return HANGUL.test(text);
}
