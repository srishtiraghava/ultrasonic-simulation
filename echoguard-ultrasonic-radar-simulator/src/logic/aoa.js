export function estimateAoA(angle){const value=Math.round(Math.min(90,Math.abs(angle>90?180-angle:angle)));return{angle:value,zone:value<=30?'FRONT / WHITELIST':value<=60?'UNCERTAIN':'SIDE / REAR'}}
