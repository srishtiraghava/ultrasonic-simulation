export function phaseDifference(angle,spacing=.12,frequency=20000){const wavelength=343/frequency;return Math.round(360*(spacing*Math.sin(angle*Math.PI/180)/wavelength)%360)}
