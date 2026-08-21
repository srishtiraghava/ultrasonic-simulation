export function reflection(distance,reflectivity=.8){const delay=(2*distance/343)*1000;return{delay, strength:Math.round(Math.max(8,reflectivity*100/(1+distance*distance)))}}
