const FLICK = 500; // px per second

/** Whether letting go of the sheet closes it. y and velocity are positive downward. */
export function shouldDismiss({ y, velocity, height }) {
  if (Math.abs(velocity) > FLICK) return velocity > 0;
  return y > height / 4;
}
