export const SPEED_OF_SOUND=343; export function calculateDoppler(carrier,velocity){return Math.round((2*carrier*velocity)/SPEED_OF_SOUND)}
