/* Phone pacing for the story cards. The row rests on every card for a while and glides on to
   the next, so a card and its text are never left cut off at the edge of the screen.
   `t` is the way through the pinned part, from 0 to 1. */
export const REST = 0.1;

const smoothstep = (t: number) => t * t * (3 - 2 * t);
const glide = (count: number) => (1 - count * REST) / (count - 1);

/** Where the rest on card `index` begins. */
export const restStart = (index: number, count: number) => index * (REST + glide(count));

/** The middle of that rest, the place a swipe should come to a stop. */
export const restCentre = (index: number, count: number) => restStart(index, count) + REST / 2;

/** Which card is in the middle: 1 while resting on the second card, 1.5 halfway to the third. */
export const rowIndex = (t: number, count: number) => {
  for (let i = count - 1; i > 0; i -= 1) {
    if (t >= restStart(i, count)) return i;
    const leave = restStart(i - 1, count) + REST;
    if (t > leave) return i - 1 + smoothstep((t - leave) / glide(count));
  }
  return 0;
};
