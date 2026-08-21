// Synthetic, lightweight signal model; all values are for visualization only.
export const doppler = (carrier, velocity) => Math.round((2 * carrier * velocity) / 343);
export const aoa = (angle) => Math.round(Math.max(-90, Math.min(90, angle > 90 ? 180 - angle : angle)));
export function derive(state) {
  const shift = doppler(state.carrier, state.velocity);
  const frequency = Math.min(100, Math.round(Math.abs(shift) / 2.2));
  const motion = Math.min(100, Math.round(Math.abs(state.velocity) * 210));
  const side = Math.min(100, Math.round(Math.max(0, Math.abs(state.angle) - 25) * 1.45));
  const persistence = Math.min(100, Math.round(state.persist / 1.5 * 100));
  const keyboardClose = state.keyboard && state.keyAge < .18;
  const risk = keyboardClose ? Math.round((frequency + motion) * .12) : Math.round(frequency*.25 + persistence*.3 + side*.28 + Math.max(0, 100-state.noise)*.1 + motion*.07);
  const phase = Math.round((Math.sin(state.angle*Math.PI/180) * 118));
  return { shift, observed: state.carrier + shift, frequency, motion, side, persistence, risk: Math.min(99,risk), keyboardClose, phase, estimatedAngle: aoa(state.angle) };
}
