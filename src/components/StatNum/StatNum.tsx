/** A result figure such as "4wk", with the unit set smaller and gray. */
export default function StatNum({ num }: { num: string }) {
  const m = num.match(/^(\d+)(wk)$/);
  return m ? <>{m[1]}<span className="cp-unit">{m[2]}</span></> : <>{num}</>;
}

/** Sentence-cases a result label ("concept to production" → "Concept to production"). */
export const cap = (t: string) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
