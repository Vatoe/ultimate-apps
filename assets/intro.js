(function(){var s=document.getElementById("stage"),cv=document.getElementById("dots"),cx=cv.getContext("2d"),side=document.getElementById("sideImg"),raf=0,tm=0;
var img=new Image();img.src="../assets/icon-1024.png";var N=44;
/* dots are sampled through the SAME rounded shape as the finished logo, so it never starts as a square */
function build(){var t=document.createElement("canvas");t.width=t.height=N;var c=t.getContext("2d");c.beginPath();
 var r=N*.227;c.moveTo(r,0);c.arcTo(N,0,N,N,r);c.arcTo(N,N,0,N,r);c.arcTo(0,N,0,0,r);c.arcTo(0,0,N,0,r);c.closePath();c.clip();c.drawImage(img,0,0,N,N);
 var d=c.getImageData(0,0,N,N).data,pts=[];for(var y=0;y<N;y++)for(var x=0;x<N;x++){var i=(y*N+x)*4;if(d[i+3]<200)continue;var a=Math.random()*6.283,rr=.5+Math.random()*1.1;
  pts.push({x:(x+.5)/N,y:(y+.5)/N,sx:Math.cos(a)*rr,sy:Math.sin(a)*rr,dl:Math.random()*.85,col:"rgb("+d[i]+","+d[i+1]+","+d[i+2]+")"});}return pts;}
var pts=null;function ease(t){return 1-Math.pow(1-t,3)}
function run(){cancelAnimationFrame(raf);if(!pts)pts=build();var size=side.offsetWidth,pad=size*1.1,box=size+pad*2,dpr=Math.min(window.devicePixelRatio||1,2);
 cv.style.cssText="display:block;left:"+(-pad)+"px;top:"+(-pad+0)+"px;width:"+box+"px;height:"+box+"px";cv.width=cv.height=Math.round(box*dpr);
 var cell=size/N,t0=performance.now(),DUR=.75;
 (function f(now){var t=(now-t0)/1000;cx.clearRect(0,0,cv.width,cv.height);
  for(var k=0;k<pts.length;k++){var p=pts[k],u=Math.min(Math.max((t-p.dl)/DUR,0),1);if(u<=0)continue;var e=ease(u);
   cx.globalAlpha=Math.min(1,u*1.6);cx.fillStyle=p.col;cx.beginPath();cx.arc((pad+(p.x+p.sx*(1-e))*size)*dpr,(pad+(p.y+p.sy*(1-e))*size)*dpr,cell*.56*dpr*(.45+.55*e),0,6.283);cx.fill();}
  if(t<2.0)raf=requestAnimationFrame(f);else cv.style.display="none";})(t0);}
function play(){clearTimeout(tm);cancelAnimationFrame(raf);cv.style.display="none";s.classList.remove("go");void s.offsetWidth;s.classList.add("go");
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches){var go=function(){tm=setTimeout(run,4900)};if(img.complete&&img.naturalWidth)go();else img.onload=go;}}
var rp=document.getElementById("replay");if(rp)rp.addEventListener("click",play);
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)play();else s.classList.add("go");})();
