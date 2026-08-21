export const scenarios = {
  normal: { label: 'Normal exam', threat: 'SAFE', active: 'candidate', angle: 15, distance: .7, velocity: .08, noise: 16, keyboard: false },
  typing: { label: 'Typing', threat: 'CANDIDATE MOVEMENT', active: 'candidate', angle: 12, distance: .7, velocity: .12, noise: 12, keyboard: true },
  phone: { label: 'Phone on side', threat: 'SECONDARY DEVICE SUSPECTED', active: 'phone', angle: 76, distance: 1.45, velocity: .02, noise: 12, keyboard: false },
  person: { label: 'Second person enters', threat: 'OFF-CAMERA HUMAN SUSPECTED', active: 'person', angle: 112, distance: 2.15, velocity: .38, noise: 14, keyboard: false },
  tablet: { label: 'Stationary tablet', threat: 'SECONDARY DEVICE SUSPECTED', active: 'tablet', angle: 68, distance: 1.8, velocity: .01, noise: 10, keyboard: false },
  noisy: { label: 'Noisy environment', threat: 'UNKNOWN ACOUSTIC ANOMALY', active: 'stationary', angle: 25, distance: 1.1, velocity: .03, noise: 78, keyboard: false }
};
