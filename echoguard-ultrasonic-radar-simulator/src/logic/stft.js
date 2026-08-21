export function stftCells(t,shift){return Array.from({length:126},(_,i)=>{const band=Math.abs(i%14-7);return Math.max(0,90-band*11+Math.abs(shift)*.1+Math.sin(i*2.7+t)*14)})}
