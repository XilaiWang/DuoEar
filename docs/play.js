/* Local stereo preview. No microphone, network or device enumeration. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const en = document.documentElement.lang === 'en';
  const t = (zh, english) => en ? english : zh;
  const demo = $('#listen'), board = $('#board'), hint = $('#hint');
  const pads = all('.pad'), cards = all('.card');
  const labels = t(['风铃','海浪'],['Chimes','Waves']);
  const levels = all('input[type=range]'), mutes = all('.mute');
  const play = $('#play'), playLabel = play.querySelector('span');
  const normal = hint.textContent;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = $('#wires'), pen = canvas.getContext('2d');
  const pressed = (node, bool) => node.setAttribute('aria-pressed',String(bool));
  const full = [0,1,2,3];
  const bit = i => 1 << i;
  const box = n => n.getBoundingClientRect();
  let mask = 9, selected = -1, chosenPoint, history = [], anchors = {};
  let graph, context, buffers, intent = false, generation = 0, timer, cleanup;
  const silenced = [false,false];
  const gains = () => levels.map((l,i) => silenced[i] ? 0 : +l.value/100);
  let notice = '', noticeTimer, errorMessage = '';
  function tip() {
    hint.textContent = selected >= 0 ?
      (selected < 2 ? t('再点左耳或右耳，接通或断开','Choose an ear to connect or disconnect.') :
        t('再点 Mac 或 iPhone，接通或断开','Choose a source to connect or disconnect.')) :
      errorMessage || notice || (!mask ? t('点音源再点耳机，或撤销剪线','Tap a source and an ear, or undo.') :
        (intent && !gains().some((g,i) => g && (mask & (3 << (2*i)))) ?
          t('没有可听的线路，请调高音量或解除静音','Raise a connected source or unmute it.') : normal));
  }
  function say(message) {
    notice=message;
    clearTimeout(noticeTimer);
    noticeTimer=setTimeout(() => {notice='';tip();},1800);
    tip();
  }
  function select(i,point) {
    selected=i;
    chosenPoint=point;
    pads.forEach((pad,n) => {
      pressed(pad,n===selected);
      cards[n].classList.toggle('selected',n===selected);
    });
    tip();
  }
  function update() {
    const g = gains();
    demo.dataset.mask=String(mask);
    pressed($('#split'),mask===9);
    pressed($('#mix'),mask===15);
    $('#undo').disabled=!history.length;
    $('#swap').disabled= !mask || ((mask&5)<<1)===(mask&10);
    const names = [0,1].map(side => {
      const cues = labels.filter((_,i) => mask & bit(i*2+side));
      const title = cues.length===2 ? t('风铃 + 海浪','Both') : cues[0] || t('未接线','Off');
      const ear=pads[side+2];
      ear.toggleAttribute('data-empty', !cues.length);
      ear.querySelector('small').textContent=title;
      return ear.querySelector('strong').textContent+' '+title;
    });
    levels.forEach((l,i) => {
      l.style.setProperty('--val',l.value+'%');
      l.nextElementSibling.textContent=l.value+'%';
      pressed(mutes[i],silenced[i]);
      cards[i].classList.toggle('active',!!graph && !!g[i] && !!(mask & (3 << (2*i))));
    });
    if (graph) graph.set(g,mask);
    play.classList.toggle('playing',intent);
    playLabel.textContent=intent ? t('停止试听','Stop demo') : t('开始试听','Play demo');
    $('#status').textContent=(intent?t('试听中','Playing'):t('已停止','Stopped'))+' · '+names.join(' · ');
    tip();
  }
  function stop(immediate=false) {
    generation++;
    intent=false;
    clearTimeout(timer);
    if (graph) {graph.stop();graph=null;}
    const ctx=context;
    const dispose=() => {
      if (ctx && ctx===context && !intent) {
        context=null;buffers=null;
        if (ctx.state!=='closed') ctx.close().catch(()=>{});
      }
    };
    clearTimeout(cleanup);
    if (immediate) dispose();
    else cleanup=setTimeout(dispose,70);
    update();
  }
  async function start() {
    const id=++generation;
    clearTimeout(cleanup);
    errorMessage='';intent=true;update();
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!context) context=new Audio();
      const ctx=context;
      if (ctx.destination.maxChannelCount===1) {
        stop(true);
        errorMessage=t('当前输出为单声道，请换用立体声耳机','Choose stereo output to hear both sides.');
        tip();return;
      }
      timer=setTimeout(()=>{
        if(intent && !graph && id===generation) {
          stop(true);
          errorMessage=t('请检查浏览器声音权限后重试','Check browser sound settings and retry.');tip();
        }
      },5000);
      await ctx.resume();
      if (!intent || id!==generation || document.hidden) return;
      clearTimeout(timer);
      if (!buffers) buffers=window.DuoSound.samples(ctx);
      graph=window.DuoSound.build(ctx,buffers,gains(),mask);
      graph.start();
      timer=setTimeout(() => {stop();say(t('已试听一分钟，点按可继续','One minute up. Press play to resume.'));},60000);
      update();
    } catch (_) {
      if (id!==generation) return;
      stop(true);
      errorMessage=t('未能播放，请检查浏览器声音权限后重试','Check browser sound settings and try again.');
      tip();
    }
  }
  play.disabled=false;
  play.addEventListener('click',()=>intent ? stop() : start());
  document.addEventListener('visibilitychange',()=>{if(document.hidden) stop(true);});
  window.addEventListener('pagehide',()=>stop(true));
  levels.forEach((l,i) => {
    l.addEventListener('input',()=>{silenced[i]=false;update();});
    mutes[i].addEventListener('click',()=>{silenced[i]=!silenced[i];update();});
  });

  // Cable ends are measured on the two inward edges, in fractions of each card.
  let rects=[], scale=1, width=0, height=0, drag=null, frame=0;
  const animation = new Map(), cuts=[];
  const clip = (v,a,b) => Math.min(b,Math.max(a,v));
  function resize() {
    const r=box(board);
    width=r.width;height=r.height;
    scale=clip(window.devicePixelRatio||1,1,3);
    canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
    pen.setTransform(scale,0,0,scale,0,0);
    rects=cards.map(c => {
      const s=box(c);return {x:s.left-r.left,y:s.top-r.top,w:s.width,h:s.height};
    });
    draw(performance.now());
  }
  function point(e) {
    const b=box(board);return {x:e.clientX-b.left,y:e.clientY-b.top};
  }
  const at = p => rects.findIndex(r => p.x>=r.x-2 && p.y>=r.y-2 && p.x<=r.x+r.w+2 && p.y<=r.y+r.h+2);
  function socket(i,p) {
    if (!p) return null;
    const r=rects[i], edge=i%2===0 ? r.x+r.w : r.x, y=i<2 ? r.y+r.h : r.y;
    const v= Math.abs(p.x-edge)<Math.min(21,Math.abs(p.y-y));
    return v ? {v:true,f:clip((p.y-r.y)/r.h,.23,.77)} : {v:false,f:clip((p.x-r.x)/r.w,.14,.86)};
  }
  function attachment(i,handle,straight) {
    const r=rects[i];
    if (handle && handle.v) return {x:i%2===0?r.x+r.w:r.x,y:r.y+r.h*handle.f,dx:i%2===0?1:-1,dy:0};
    const f=handle ? handle.f : straight ? .5 : i%2===0 ? .77 : .23;
    return {x:r.x+r.w*f,y:i<2?r.y+r.h:r.y,dx:0,dy:i<2?1:-1};
  }
  const distance=(a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  function curve(a,b,pull) {
    const tangent = clip(Math.abs(b.y-a.y)*.52,18,74);
    const side = clip(width*.024,7,16);
    const p1={x:a.x+a.dx*side+pull,y:a.y+a.dy*tangent};
    const p2={x:b.x+b.dx*side-pull*.65,y:b.y+b.dy*tangent};
    const pts=[];
    for(let j=0;j<=48;j++) {
      const v=j/48, u=1-v;
      const c=k=>a[k]*u*u*u+3*p1[k]*v*u*u+3*p2[k]*v*v*u+b[k]*v*v*v;
      pts.push({x:c('x'),y:c('y')});
    }
    return pts;
  }
  function wire(i,now) {
    const from=i>>1, to=2+(i%2), straight=from===to-2;
    const ends=anchors[i]||[];
    const a=attachment(from,ends[0],straight),b=attachment(to,ends[1],straight);
    const anim=animation.get(i);
    let pull=0;
    if (anim && !motion.matches) {
      const t=Math.max(0,(now-anim.start)/1000);
      if (t<.72) pull=Math.sin(t*23)*Math.exp(-t*6)*anim.force;
      else animation.delete(i);
    }
    return curve(a,b,pull);
  }
  function stroke(points,alpha=1,preview=false) {
    if (points.length<2) return;
    pen.save();pen.globalAlpha=alpha;
    pen.lineJoin='round';pen.lineCap='round';
    pen.beginPath();pen.moveTo(points[0].x,points[0].y);
    for (let i=1;i<points.length;i++) pen.lineTo(points[i].x,points[i].y);
    const line=(w,color)=>{pen.lineWidth=w;pen.strokeStyle=color;pen.stroke();};
    pen.shadowColor='rgba(15,40,72,.22)';pen.shadowBlur=3*scale;pen.shadowOffsetY=1.4*scale;
    line(5.4,preview?'#699ce5':'#a2afbf');
    pen.shadowColor='transparent';line(4.3,'#e7ebf0');line(2.6,'#fff');
    pen.beginPath();pen.lineWidth=.62;pen.strokeStyle='#c3ccd7';
    let along=0;
    for(let i=1;i<points.length;i++) {
      const a=points[i-1],b=points[i],len=distance(a,b);
      if(!len) continue;
      const x=(b.x-a.x)/len,y=(b.y-a.y)/len;
      for(;along<len;along+=2.75) {
        const cx=a.x+x*along,cy=a.y+y*along;
        pen.moveTo(cx+y*1.75-x,cy-x*1.75-y);
        pen.lineTo(cx-y*1.75+x,cy+x*1.75+y);
      }
      along-=len;
    }
    pen.stroke();pen.restore();
  }
  function schedule(){if(!frame) frame=requestAnimationFrame(now=>{frame=0;draw(now);});}
  function draw(now) {
    pen.clearRect(0,0,width,height);
    if (motion.matches) {animation.clear();cuts.length=0;}
    for(const i of full) if(mask&bit(i)) stroke(wire(i,now));
    for(let j=cuts.length-1;j>=0;j--) {
      const cut=cuts[j],t=clip((now-cut.start)/310,0,1);
      if (t>=1) {cuts.splice(j,1);continue;}
      for(const half of cut.parts) {
        const k=1-t*t;
        const pts=half.slice(0,Math.ceil(k*half.length)).map((p,n)=>({
          x:p.x+Math.sin(t*5)*n*.4*(half===cut.parts[0]?-1:1),y:p.y+t*n*.65
        }));
        stroke(pts,1-t*t);
      }
    }
    if (drag && drag.i>=0 && drag.moved) {
      const a=attachment(drag.i,socket(drag.i,drag.start),true),j=at(drag.p);
      const b=j>=0 && (j<2)!==(drag.i<2) ? attachment(j,socket(j,drag.p),true) : {...drag.p,dx:0,dy:0};
      stroke(curve(a,b,0),.85,true);
    }
    if(animation.size||cuts.length) schedule();
  }
  function pluck(i,force=30) {
    if (!motion.matches) animation.set(i,{start:performance.now(),force});
    schedule();
  }
  function change(next,ends={},cut=null,back=false) {
    select(-1);
    if (next===mask && JSON.stringify(ends)===JSON.stringify(anchors)) return;
    if (!back) {
      history.push({mask,anchors});
      if(history.length>60) history.shift();
    }
    const now=performance.now();
    for(const i of full) {
      if ((mask&bit(i)) && !(next&bit(i))) {
        if (!motion.matches) {
          const pts=wire(i,now),k=(cut && cut[i])||24;
          cuts.push({start:now,parts:[pts.slice(0,k+1),pts.slice(k).reverse()]});
        }
        animation.delete(i);
      } else if ((next&bit(i)) && (!(mask&bit(i)) || ends[i]!==anchors[i])) pluck(i,i%2===0?28:-28);
    }
    mask=next;anchors=ends;
    update();schedule();
  }
  function undo() {
    const last=history.pop();
    if (last) change(last.mask,last.anchors,null,true);
  }
  function connect(i,j,a,b,dragged=false) {
    if(i>=2) {[i,j]=[j,i];[a,b]=[b,a];}
    const k=i*2+j-2, ends={...anchors};
    if (!dragged && (mask&bit(k))) {
      delete ends[k];change(mask&~bit(k),ends);
    } else {
      if(dragged) ends[k]=[socket(i,a),socket(j,b)];
      change(mask|bit(k),ends);pluck(k);
    }
  }
  function choose(i,p) {
    if(selected<0 || (i<2)===(selected<2)) select(selected===i?-1:i,p);
    else connect(selected,i,chosenPoint,p);
  }
  $('#split').onclick=()=>change(9);
  $('#mix').onclick=()=>change(15);
  $('#swap').onclick=()=>change(((mask&5)<<1)|((mask&10)>>1));
  $('#undo').onclick=undo;
  const side=(a,b,p)=>(p.x-a.x)*(b.y-a.y)-(p.y-a.y)*(b.x-a.x);
  function cross(a,b,c,d) {
    if(Math.max(a.x,b.x)<Math.min(c.x,d.x)||Math.max(a.y,b.y)<Math.min(c.y,d.y)
       ||Math.min(a.x,b.x)>Math.max(c.x,d.x)||Math.min(a.y,b.y)>Math.max(c.y,d.y)) return false;
    return side(a,b,c)*side(a,b,d)<=0 && side(c,d,a)*side(c,d,b)<=0;
  }
  function swipe(a,b) {
    const now=performance.now(),d=drag;
    let next=mask;
    const ends={...anchors},cut={};
    for(const i of full) if(mask&bit(i)) {
      const path=wire(i,now);
      for(let j=1;j<path.length;j++) if(cross(a,b,path[j-1],path[j])) {
        next&=~bit(i);delete ends[i];cut[i]=j;break;
      }
    }
    if(next!==mask) {
      change(next,ends,cut,d.didCut);
      d.didCut=true;
    }
  }
  function cancel() {
    if (!drag) return;
    const id=drag.id;
    drag=null;
    if (board.hasPointerCapture(id)) board.releasePointerCapture(id);
    cards.forEach(c=>c.classList.remove('target'));
    schedule();
  }
  function move(p) {
    const d=drag;
    if (!d.moved && distance(p,d.start)<6) return;
    if (!d.moved) select(-1);
    d.moved=true;
    if (d.i===-1) swipe(d.p,p);
    else {
      const j=at(p);
      cards.forEach((c,n)=>c.classList.toggle('target',j===n && (j<2)!==(d.i<2)));
      schedule();
    }
    d.p=p;
  }
  board.addEventListener('pointerdown',e=>{
    if (e.button!==0 || drag || e.target.closest('input,.mute')) return;
    if (!e.target.closest('.pad')) board.focus({preventScroll:true});
    const p=point(e);
    drag={id:e.pointerId,i:at(p),start:p,p,moved:false,didCut:false};
    board.setPointerCapture(e.pointerId);
  });
  board.addEventListener('pointermove',e=>{
    if (drag && drag.id===e.pointerId) move(point(e));
  });
  board.addEventListener('pointerup',e=>{
    if (!drag || drag.id!==e.pointerId) return;
    const p=point(e);
    move(p);
    const d=drag;
    cancel();
    if (d.moved) {
      const j=at(p);
      if(d.i>=0 && j>=0 && (d.i<2)!==(j<2)) connect(d.i,j,d.start,p,true);
      else if(d.i>=0 && j<0) say(t('拖到另一张卡片再松开','Release over the other card.'));
    } else if (d.i>=0) choose(d.i,p);
    else {
      select(-1);
      for(const i of full) if(mask&bit(i) && wire(i,performance.now()).some(q=>distance(p,q)<17)) pluck(i,46);
    }
  });
  for(const type of ['pointercancel','lostpointercapture']) board.addEventListener(type,e=>{
    if (drag && e.pointerId===drag.id) cancel();
  });
  pads.forEach((pad,i)=>pad.addEventListener('click',e=>{if(!e.detail) choose(i);}));
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape') {cancel();select(-1);if(intent) stop();}
    if ((e.ctrlKey||e.metaKey) && !e.shiftKey && e.key.toLowerCase()==='z' && demo.contains(document.activeElement)) {
      e.preventDefault();cancel();undo();
    }
  });
  window.addEventListener('blur',cancel);
  window.addEventListener('resize',resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(board);
  board.tabIndex=-1;
  update(); resize();
  requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('ready')));
  const tabs=all('.tabs button');
  function story(i) {
    tabs.forEach((b,j)=>{
      pressed(b,j===i);
      document.getElementById(b.getAttribute('aria-controls')).hidden=j!==i;
    });
  }
  tabs.forEach((b,i)=>b.onclick=()=>story(i));
  story(0);
  all('[data-preset]').forEach(a=>a.onclick=()=>{
    change(Number(a.dataset.preset));
    say(t('接法已应用，仍用风铃和海浪演示','Wiring applied. Chimes and waves stand in for your audio.'));
    play.focus({preventScroll:true});
  });
  const motionButton=$('#motion'),image=$('#guideimg'),motionLabel=motionButton.querySelector('span');
  const initialLabel=motionLabel.textContent;
  const still=image.src;
  let movieTimer;
  function movie(on) {
    clearTimeout(movieTimer);
    pressed(motionButton,on);
    motionLabel.textContent=on ? t('停止演示','Stop preview') : initialLabel;
    image.classList.toggle('show',on);
    image.onload=on ? ()=>{movieTimer=setTimeout(()=>movie(false),8220);} : null;
    image.onerror=on ? ()=>movie(false) : null;
    image.src=on ? 'images/routing.gif' : still;
  }
  motionButton.hidden=false;
  motionButton.onclick=()=>movie(motionButton.getAttribute('aria-pressed')!=='true');
})();
