export function fuse({doppler,persistence,aoa,quality,keyboard}){if(keyboard)return Math.round(doppler*.12);return Math.min(99,Math.round(doppler*.25+persistence*.31+aoa*.27+quality*.17))}
