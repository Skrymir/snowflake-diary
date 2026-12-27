// The weather at (x,y) on the chart, as growth-model settings. x: -10 to -22 °C, y: vapour, 0 dry to 1 wet.
const air=(x,y)=>{const T=-10-12*x,g=Math.exp(-(((T+15)/2.8)**2)),f=y*(.3+.7*g),cold=Math.min(1,Math.max(0,(-T-13)/7));
  return{rho:.43+.17*y,beta:2.1-.95*f,alpha:.1,theta:.02,kappa:.005,mu:.034-.024*cold,gamma:.0001,vent:.0003}};
const FALLS=[
 ['Dry, then humid',[[.1,.3],[.2,.55],[.35,.8],[.42,.95],[.5,.9]]],
 ['The long way down',[[.9,.15],[.75,.2],[.6,.35],[.5,.6],[.42,.9],[.4,.95]]],
 ['Two storms',[[.42,.9],[.3,.5],[.1,.12],[.15,.1],[.3,.45],[.42,.92]]],
 ['Dry and cold',[[.95,.1],[.8,.18],[.85,.3],[.7,.12],[.6,.25]]],
 ['Late frost',[[.42,.85],[.45,.95],[.6,.6],[.8,.2],[.9,.08]]],
 ['Restless air',[[.4,.9],[.7,.15],[.45,.85],[.1,.1],[.4,.95],[.85,.2],[.42,.7]]]];
if(typeof module!=='undefined')module.exports={air,FALLS};
