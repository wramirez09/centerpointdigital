import { Fragment } from 'react';

/**
 * The gray ending of a headline that types out four phrases in turn, in CSS only (cp.css, "typed tail").
 * The phrases stack in one grid cell, so the headline never changes height. Each phrase shows for
 * SLOT seconds of a 16s cycle and its letters appear STEP seconds apart; a space counts as one step.
 * The keyframes are written for four phrases. Without motion only the first phrase shows.
 * Screen readers and search engines get the first phrase as text: the typed letters are drawn
 * from data-c, so they add nothing to the h1's text.
 */
const SLOT = 4;
const STEP = 0.06;
const CYCLE = 4 * SLOT;

const secs = (n: number) => `${+n.toFixed(2)}s`;

export default function TypedTail({ phrases }: { phrases: [string, string, string, string] }) {
  return (
    <>
      <span className="cp-sr">{phrases[0]}</span>
      <span className="cp-type cp-tail" aria-hidden="true">
        {phrases.map((phrase, i) => {
          let k = 0;
          return (
            <span key={phrase} className="cp-ph" style={{ animationDelay: secs(i * SLOT - CYCLE) }}>
              {phrase.split(' ').map((word, w) => (
                <Fragment key={w}>
                  {w > 0 && ' '}
                  {[...word].map((c, j) => {
                    const step = (k += j === 0 && w > 0 ? 2 : 1) - 1;
                    // Each letter is visible in the last quarter of its cycle, which starts at its moment in the phrase.
                    return <span key={j} className="cp-ch" data-c={c} style={{ animationDelay: secs(i * SLOT + step * STEP - 1.75 * CYCLE) }} />;
                  })}
                </Fragment>
              ))}
            </span>
          );
        })}
      </span>
    </>
  );
}
