export const persistenceState=seconds=>({score:Math.min(100,Math.round(seconds/1.5*100)),status:seconds>=1.5?'PERSISTENT ANOMALY':'TRANSIENT'});
