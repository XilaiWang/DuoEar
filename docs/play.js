/* Ear-by-ear listening demo. Only synthesized samples enter the graph. */
(() => {
  'use strict';
  const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
  const en=document.documentElement.lang==='en', t=(zh,english)=>en?english:zh;
  const demo=$('#listen'), board=$('#board'), hint=$('#hint'), sceneMenu=$('#scene');
  const pads=all('.pad'), cards=all('.card'), levels=all('input[type=range]'), mutes=all('.mute');
  const play=$('#play'), playLabel=play.querySelector('span'), dock=$('#dock');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=$('#wires'), pen=canvas.getContext('2d');
  const pressed=(node,bool)=>node.setAttribute('aria-pressed',String(bool));
  const full=[0,1,2,3], bit=i=>1<<i, box=n=>n.getBoundingClientRect();
  // Each preset owns its edits and Undo history. Comparing never overwrites them.
  const scenes=[
    [9,[48,48],['Mac','iPhone'],t(['风铃','海浪'],['Chimes','Waves'])],
    [9,[47,32],t(['直播课','视频'],['Class','Clip']),t(['粉笔','鸟鸣'],['Chalk','Birds'])],
    [13,[25,46],t(['赛事直播','游戏'],['Stream','Game']),t(['欢呼','脚步'],['Cheers','Steps'])],
    [11,[45,24],t(['足球应用','篮球应用'],['Match A','Match B']),t(['哨声','运球'],['Whistle','Dribbles'])],
    [9,[40,40],t(['电影','播客'],['Movie','Podcast']),t(['列车','炉火'],['Train','Fire'])],
    [11,[44,25],t(['白噪音','聊天应用'],['Focus','Chat']),t(['雨声','轻敲'],['Rain','Taps'])]
    ,[11,[43,29],t(['足球应用','篮球应用'],['Match A','Match B']),t(['足球','篮球'],['Soccer','Hoops'])]
  ].map(([initial,volumes,names,labels])=>({initial,volumes,names,labels,silenced:[false,false],mask:initial,anchors:{},history:[]}));
  let index=0, scene=scenes[0], standard=true, mask=15, anchors={}, history=scene.history;
  let selected=-1, chosenPoint, graph, context, intent=false, generation=0, timer, cleanup;
  const cache=new Map();
  let silenced=scene.silenced;
  const gains=()=>levels.map((l,i)=>silenced[i]?0:+l.value/100);
  const muted=i=>silenced[i] || +levels[i].value===0;
  const active=i=>!!(mask & (3<<(2*i))) && !muted(i);

  const sceneName=()=>sceneMenu.options[index].textContent;
  const isApp=()=>[3,5,6].includes(index);
  const isTouch=()=>matchMedia('(pointer: coarse)').matches;
  let notice='', noticeTimer, errorMessage='', tutorial=0, coachTimer, cueTimer, guided=true;
  const simpleHint=()=>isTouch()?t('点音源再点耳朵接线，横划剪线','Tap a source and an ear. Swipe sideways to cut.'):
    t('拖线或点两张卡接线 · 轻点拨动 · 划过剪断','Drag or tap two cards. Tap a wire to pluck, swipe to cut.');
  function signal(node,kind='prompt') {
    if (motion.matches || !node) return;
    node.classList.remove(kind);
    requestAnimationFrame(()=>node.classList.add(kind));
  }
  function finishCoach() {
    clearTimeout(coachTimer); clearTimeout(cueTimer);
    guided=false;
    all('.prompt,.light').forEach(node=>node.classList.remove('prompt','light'));
  }
  function graduate() {
    finishCoach();
    if(intent) document.body.classList.add('experienced');
  }
  const ids=['listen','class','gaming','matches','sharing','focus','commentary'].slice(0,scenes.length);
  const normal=$('#normal'), duo=$('#duo'), quick=$('#quickCompare'), restore=$('#restore');
  const diag=$('#soundDialog'), feedback=$('#checkStatus'), available=$('#audible');
  const canonical=$('link[rel=canonical]').href, translation=$('#language').getAttribute('href');
  let hold=null, warningTimer, shareToken=0, comparing=false;

  const label=()=>scene.labels[1];
  const silentSource=()=>[0,1].find(muted);
  const custom=()=>scene.mask!==scene.initial || Object.keys(scene.anchors).length>0;
  const identical=()=>scene.mask===15;
  const hearing=()=>t('按住「默认混播」对比，松开还原','Hold Default mix to compare. Release to return.');
  function coach() {
    finishCoach();
    if(!standard || mask!==15 || silentSource()!==undefined) return;
    guided=true;
    tutorial=1;
    tip();
    coachTimer=setTimeout(()=>{
      if(!intent || !guided || !standard)return;
      tutorial=2;
      signal(duo);
      tip();
    },2800);
  }
  function afterSplit(){
    if(!intent || standard || mask!==scene.initial || silentSource()!==undefined)return;
    guided=true;
    tutorial=3;
    for(const p of pads.slice(2)) signal(p,'light');
    tip();
    cueTimer=setTimeout(()=>{
      if(!guided || !intent || standard)return;
      tutorial=4;
      tip();
    },3600);
  }
  function message() {
    if(errorMessage)return errorMessage;
    if (selected>=0) return selected<2?t('再点左耳或右耳，接通或断开','Choose an ear to connect or disconnect.'):
      t('再点一个音源，接通或断开','Choose a source to connect or disconnect.');
    if(notice)return notice;
    if(!mask)return t('没有连线，点音源再点耳朵','No wires. Tap a source, then an ear.');
    if(silentSource()!==undefined) {
      if(muted(0)&&muted(1))return t('两路已静音，无法对比','Both sounds are silent.');
      const mutedLabel=scene.labels[silentSource()];
      return t(mutedLabel+'已静音，无法完整对比',mutedLabel+' muted. Mix may sound the same.');
    }
    if(index===6&&!intent)return t('AI 合成解说 · 从双耳混播开始','Synthetic commentary. Hear the mix first.');
    if(comparing)return t('双耳混播中，松开还原','Hearing the mix. Release to return.');
    if (identical() && (!standard || mask===15))return t('两种接法相同，试试推荐接法','Same mix on both sides.');
    if(standard && mask!==15)return t('当前双耳只听一路，点「两路混合」还原','One sound in both ears. Tap Both to reset.');
    if(standard){
      if(!intent)return t('从混播开始，再点 DuoEar 听区别','Play the mix first. Then try DuoEar.');
      if(!guided || tutorial===2) {
        if(scene.mask===11)return t('点 DuoEar，听左耳的'+label()+'消失','Try DuoEar. Listen for less in the left ear.');
        if(scene.mask===13)return t('点 DuoEar，听右耳的'+scene.labels[0]+'消失','Try DuoEar. Listen for less in the right ear.');
        return t('点 DuoEar，听听左右有什么变化','Tap DuoEar. What changes in each ear?');
      }
      return t('两种声音，现在都在双耳','Both sounds are in both ears.');
    }
    if(mask===scene.initial){
      if(intent&&guided&&tutorial===4)return hearing();
      if(!intent&&index===0)return simpleHint();
      return [
        t('左耳风铃，右耳海浪','Chimes left. Waves right.'),
        t('左耳听课，右耳听视频','Class left. Clip right.'),
        t('游戏在双耳，直播只在左耳','Game in both ears. Stream on the left.'),
        t('哨声在双耳，运球只在右耳','Whistle in both ears. Dribbles on the right.'),
        t('一人听电影，一人听播客','One earbud each. Adjust the two volumes.'),
        t('雨声在双耳，提醒只在右耳','Rain in both ears. Chat on the right.'),
        t('足球解说在双耳，篮球解说只在右耳','Football in both ears. Basketball on the right.')
      ][index];
    }
    return simpleHint();
  }
  function tip(){
    const msg=message();
    if(hint.textContent!==msg) hint.textContent=msg;
    hint.toggleAttribute('data-error',!!errorMessage);
    const busy=selected>=0||!!notice||!!errorMessage||comparing;
    available.hidden=busy||silentSource()===undefined;
    available.textContent=t('恢复声音','Enable sound');
    restore.hidden=busy||custom()===false||!available.hidden;
    quick.hidden=busy||!restore.hidden||!available.hidden||standard||!intent||!guided||tutorial!==4||(index!==0&&index!==3);
    if(!quick.hidden)quick.textContent=index===0?t('再听两场比赛 →','Try two matches →'):t('自由接线 →','Try wiring →');
  }
  function deadline() {
    clearTimeout(timer);clearTimeout(warningTimer);
    warningTimer=setTimeout(()=>{
      if(intent) say(t('还剩 5 秒，停止后可再次试听','5 seconds left. Replay any time.'),3600);
    },55000);
    timer=setTimeout(()=>{stop();say(t('已试听一分钟，点按可继续','One minute up. Press play to resume.'));},60000);
  }
  function say(text,ms=3300) {
    notice=text;clearTimeout(noticeTimer);
    if (text) noticeTimer=setTimeout(()=>{notice='';tip();},ms);
    tip();
  }
  function select(i,pt) {
    selected=i; chosenPoint=pt;
    pads.forEach((pad,n)=>{pressed(pad,n===i); cards[n].classList.toggle('selected',n===i);});
    tip();
  }
  const icons=[
    '<circle cx="24" cy="24" r="16"/><path d="m24 16 7 5-3 8h-8l-3-8zM24 16V8m7 13 8-2m-11 10 6 7m-14-7-6 7m3-15-8-2"/>',
    '<circle cx="24" cy="24" r="16"/><path d="M8 24h32M24 8v32M13 12c9 7 9 17 0 24M35 12c-9 7-9 17 0 24"/>',
    '<path d="M15 28a7 7 0 0 1 0-14 10 10 0 0 1 19 2 6 6 0 0 1-1 12zM17 33l-2 4m10-4-2 4m10-4-2 4"/>',
    '<path d="M37 27a6 6 0 0 1-6 6H19l-8 5v-9a6 6 0 0 1-2-5v-7a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6zM17 20h12m-12 5h7"/>'
  ];
  // Overlay the short, localized introductions in one grid cell to keep
  // the controls under the pointer while the selected scene changes.
  const lead=$('.lead'), heading=$('.lead h1'), pitch=$('.lead p'), method=$('.lead .method');
  const stack=document.createElement('div');
  stack.className='pitches';lead.prepend(stack);
  const firstTitle=heading.innerHTML;
  const intros=[0,1,2].map(n=>{
    const pane=document.createElement('div');
    if(n===0)pane.append(pitch,method);
    else{
      const p=document.createElement('p'), m=document.createElement('p');
      p.textContent=n===2?
        t('想听雨声，又不想漏掉消息？雨声留在双耳，聊天应用的提醒只在右耳轻轻响。','Keep the rain in both ears. Hear a quiet chat alert on the right without interrupting your soundscape.'):
        t('两场比赛同时开球，不想静音任何一场？足球留在双耳，篮球调轻，只在右耳听。','Two games at once? Keep soccer in both ears and follow basketball quietly on the right.');
      m.className='method';
      m.textContent=t('只需 Mac 和一副蓝牙耳机。请用两个单独的应用，同一浏览器的标签页不能分开。','No phone needed. Use separate Mac apps and one Bluetooth headset. Tabs in one browser cannot be split.');
      pane.append(p,m);
    }
    stack.append(pane);return pane;
  });
  lead.prepend(heading);
  function scenarioIntro(){
    const n=isApp()?(index===5?2:1):0;
    heading.innerHTML=n?t('一副耳机，<br>同时听两个应用。','Two apps. <br>One headset.'):firstTitle;
    intros.forEach((pane,i)=>pane.setAttribute('aria-hidden',String(n!==i)));
  }
  function setLabels() {
    scenarioIntro();
    sceneMenu.value=String(index);
    scene.names.forEach((name,i)=>{
      const pad=pads[i], icon=pad.querySelector('.appicon'), graphic=pad.querySelector('img');
      graphic.hidden=isApp();icon.hidden=!isApp();
      if (isApp()) icon.innerHTML='<svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3" stroke="white"><rect width="48" height="48" rx="13" stroke="none" fill="currentColor"/>'+icons[(index===5?2:0)+i]+'</svg>';
      pad.querySelector('strong').textContent=name;
      pad.querySelector('small').textContent=scene.labels[i];
      pad.setAttribute('aria-label',name+' · '+scene.labels[i]);
      mutes[i].setAttribute('aria-label',t('静音 ','Mute ')+name);
      levels[i].setAttribute('aria-label',name+t('音量',' volume'));
      $('#only'+i).textContent=t('只听','Only ')+scene.labels[i];
    });
    $('#dockName').href='#'+ids[index];
    $('#dockName').textContent=t('试听中 · ','Playing · ')+sceneName();
    demo.dataset.scene=String(index);
  }
  const bars=all('.bars');
  let energyFrame=0, lastRead=0, visible=true;
  const power=[0,0];
  function meter(now) {
    energyFrame=0;
    if(!graph || !visible || motion.matches || document.hidden) return;
    if (now-lastRead>=62) {
      const rms=graph.meter();
      bars.forEach((bar,i)=>{
        const next=active(i)?Math.min(1,Math.sqrt(rms[i]*gains()[i]*9)):0;
        power[i]=next>power[i]?next:power[i]*.6+next*.4;
        bar.style.setProperty('--power',power[i].toFixed(2));
      });
      lastRead=now;
      schedule();
    }
    energyFrame=requestAnimationFrame(meter);
  }
  function startMeter() {
    if(!energyFrame && visible && graph && !motion.matches) energyFrame=requestAnimationFrame(meter);
  }
  function syncDock() {
    const r=box(play), viewport=window.visualViewport;
    const top=viewport?.offsetTop || 0;
    const bottom=top+(viewport?.height || window.innerHeight);
    dock.hidden=!intent || (r.top>=top && r.bottom<=bottom);
  }
  function update() {
    demo.dataset.mask=String(mask);
    demo.dataset.mode=standard?'normal':'duo';
    pressed($('#normal'),standard); pressed($('#duo'),!standard);
    $('.toolbar h2').textContent=standard?t('模拟混播','Preview'):t('音频连线','Routing');
    $('.toolbar .tools').hidden=standard;$('.standard').hidden=!standard;
    pressed($('#together'),mask===15);
    pressed($('#only0'),mask===3);pressed($('#only1'),mask===12);
    pressed($('#split'),mask===9);pressed($('#mix'),mask===15);
    $('#undo').disabled=!history.length;
    $('#swap').disabled=!mask || ((mask&5)<<1)===(mask&10);
    board.toggleAttribute('data-fixed',standard);
    pads.forEach(p=>{p.setAttribute('aria-disabled',String(standard));p.tabIndex=standard?-1:0;});
    const names=[0,1].map(side=>{
      const connected=[0,1].filter(i=>mask&bit(i*2+side));
      const audible=connected.filter(i=>!muted(i));
      const title=!connected.length?t('未接线','Off'):!audible.length?t('已静音','Silent'):
        audible.map(i=>scene.labels[i]).join(' + ');
      const ear=pads[side+2];
      ear.toggleAttribute('data-empty',!connected.length);
      ear.toggleAttribute('data-muted',!!connected.length&&!audible.length);
      ear.querySelector('small').textContent=title;
      return ear.querySelector('strong').textContent+' '+title;
    });
    levels.forEach((l,i)=>{
      l.style.setProperty('--val',l.value+'%');
      l.nextElementSibling.textContent=silenced[i]?t('静音','Muted'):l.value+'%';
      pressed(mutes[i],silenced[i]);
      cards[i].classList.toggle('silent',muted(i));
      cards[i].classList.toggle('active',!!graph && active(i));
    });
    if (graph) graph.set(gains(),mask);
    play.classList.toggle('playing',intent);
    if(intent)play.classList.remove('prompt');

    playLabel.textContent=intent?t('停止试听','Stop demo'):t('开始试听','Play demo');
    $('#status').textContent=(intent?t('试听中','Playing'):t('已停止','Stopped'))+' · '+names.join(' · ');
    tip();syncDock();startMeter();schedule();
  }
  // Only decode the two embedded, localized MP3 examples on explicit play.
  // Both use the same audio clock. No requests, permissions or recordings.
  let spoken=null;
  async function loadVoices(ctx) {
    if(spoken)return;
    const encoded=$('#speech')?.content.textContent.trim().split(/\s+/);
    if(encoded?.length!==2)throw Error();
    const pair=await Promise.all(encoded.map(word=>{
      const raw=atob(word), bytes=Uint8Array.from(raw,s=>s.charCodeAt(0));
      return ctx.decodeAudioData(bytes.buffer);
    }));
    if(pair.some(x=>x.numberOfChannels!==1||x.duration<11.8||x.duration>12.2))throw Error();
    if(context===ctx)spoken=pair;
  }
  function launchGraph() {
    if(!cache.has(index)) cache.set(index,index===6?spoken:window.DuoSound.samples(context,index));
    const next=window.DuoSound.build(context,cache.get(index),gains(),mask);
    if(graph) graph.stop();
    graph=next;
    graph.start();
  }
  function stop(immediate=false) {
    endHold();clearTimeout(warningTimer);generation++;
    if(intent){finishCoach();clearTimeout(noticeTimer);notice="";}
    intent=false;
    clearTimeout(timer);
    if (graph) {graph.stop();graph=null;}
    if (energyFrame) cancelAnimationFrame(energyFrame);
    energyFrame=0;
    const ctx=context;
    const dispose=() => {
      if (ctx && ctx===context && !intent) {
        context=null;cache.clear();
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
    errorMessage='';notice='';clearTimeout(noticeTimer);intent=true;update();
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
      if(id===generation&&index===6)await loadVoices(ctx);
      if (!intent || id!==generation) return;
      if (document.hidden) {stop(true);return;}
      clearTimeout(timer);
      launchGraph();
      coach();
      deadline();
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
    draw(performance.now());syncDock();
    demo.style.scrollMarginTop=(innerWidth<=950?Math.min(250,Math.max(10,innerHeight-demo.offsetHeight-20),box(demo).top+scrollY):28)+'px';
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
    line(5.4,preview?'#699ce5':'#93a3b8');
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
    for(const i of full) if(mask&bit(i)) {
      const points=wire(i,now);
      const silent=muted(i>>1);
      stroke(points,silent ? .26:1);
      if (graph && !silent && !motion.matches && visible) {
        const start=Math.floor((now*.012+i*7)%55)-6;
        const end=Math.min(48,start+8);
        if (end>0 && start<48) {
          pen.save();
          pen.lineCap='round';pen.lineWidth=2.25;
          pen.strokeStyle=i<2?'#427dd4':'#2a9e88';
          pen.globalAlpha=.27*power[i>>1];
          pen.beginPath();
          for(let k=Math.max(0,start);k<=end;k++) pen.lineTo(points[k].x,points[k].y);
          pen.stroke();pen.restore();
        }
      }
    }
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
  function change(next,ends={},cut=null,back=false,force=false) {
    select(-1);
    if (!force && next===mask && JSON.stringify(ends)===JSON.stringify(anchors)) return;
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
    if (!standard) Object.assign(scene,{mask,anchors});
    update();schedule();
  }
  function undo() {
    if (standard) return;
    graduate();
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
    if(standard)return;
    graduate();say('');
    if(selected<0 || (i<2)===(selected<2)) select(selected===i?-1:i,p);
    else connect(selected,i,chosenPoint,p);
  }
  // Ordinary mix is a non-destructive preview. A short activation commits
  // that view, while a hold leaves the user’s entire wiring untouched.
  function compare(next,temporary=false) {
    cancel();graduate();select(-1);say('');
    standard=!!next;
    change(next||scene.mask,standard?{}:scene.anchors,null,true,true);
    if(!temporary && !standard)afterSplit();
    renew();
  }
  function renew() {
    if(motion.matches)return;
    demo.classList.remove('renew');
    requestAnimationFrame(()=>demo.classList.add('renew'));
  }
  function endHold(revert=true) {
    if(!hold)return;
    const old=hold;
    hold=null;comparing=false;
    clearTimeout(old.timeout);
    if(old.id!==null && normal.hasPointerCapture?.(old.id))normal.releasePointerCapture(old.id);
    if(old.started && revert) compare(0,true);
  }
  function beginHold(id,key=false) {
    if(hold||standard||!intent)return;
    const h=hold={id,started:false};
    const begin=()=>{
      if(h!==hold||standard||!intent)return;
      h.started=true;comparing=true;
      compare(15,true);
    };
    if(key)begin();else h.timeout=setTimeout(begin,260);
  }
  let suppressPointerClick=false;
  normal.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.isPrimary===false)return;
    suppressPointerClick=false;
    beginHold(e.pointerId);
    if(hold && hold.id===e.pointerId) {
      try{normal.setPointerCapture(e.pointerId);}catch(_){}
    }
  });
  for(const kind of ['pointerup','pointercancel','lostpointercapture']){
    normal.addEventListener(kind,e=>{
      if(!hold||hold.id!==e.pointerId)return;
      suppressPointerClick=hold.started || kind!=='pointerup';
      endHold();
    });
  }
  normal.oncontextmenu=e=>e.preventDefault();
  normal.onclick=e=>{
    if(suppressPointerClick && e.detail!==0){suppressPointerClick=false;return;}
    endHold();if(!standard)compare(15);
  };
  duo.onclick=()=>{endHold();if(standard)compare(0);};
  demo.addEventListener('keydown',e=>{
    if(e.code!=='Space'||e.target!==demo||e.metaKey||e.ctrlKey||e.altKey)return;
    e.preventDefault();
    if(!e.repeat)beginHold(null,true);
  });
  window.addEventListener('keyup',e=>{if(e.code==='Space' && hold?.id===null)endHold();});
  demo.addEventListener('focusout',e=>{if(e.target===demo && hold?.id===null)endHold();});
  window.addEventListener('blur',()=>endHold());
  restore.onclick=()=>{
    endHold();graduate();select(-1);say('');
    if(standard)compare(0,true);
    change(scene.initial,{},null,false,true);
    afterSplit();renew();duo.focus({preventScroll:true});
  };
  available.onclick=()=>{
    graduate();say('');
    levels.forEach((level,i)=>{
      if(muted(i)){
        silenced[i]=false;
        if(!+level.value) level.value=Math.min(24,scene.volumes[i]);
        scene.volumes[i]=+level.value;
      }
    });
    update();if(standard&&intent)coach();
  };
  function chooseScene(n,reset=false) {
    if (!Number.isInteger(n) || !scenes[n])return;
    endHold();cancel();graduate();select(-1);say('');errorMessage='';
    ++shareToken;
    $('#shareResult').hidden=true;
    const replaced=n!==index;
    scene=scenes[n];index=n;history=scene.history;
    if(reset && custom()){
      history.push({mask:scene.mask,anchors:scene.anchors});
      if(history.length>60)history.shift();
      scene.mask=scene.initial;scene.anchors={};
    }
    standard=true;silenced=scene.silenced;
    levels.forEach((l,i)=>{l.value=String(scene.volumes[i]);});
    setLabels();
    const old=graph;
    if(replaced)graph=null;
    change(15,{},null,true,true);
    if(replaced && !old && intent){stop(true);start();}
    if(replaced && old){
      graph=old;
      if(n===6 && !spoken) {
        stop(true);start();
      } else {
        try{launchGraph();}
        catch(_){stop(true);errorMessage=t('未能切换声音，请重试','Could not switch samples. Try again.');}
      }
      update();
    }
    if(intent&&graph){deadline();coach();}
    if(n)story(n===6?2:n-1);
    renew();
  }
  sceneMenu.onchange=()=>{chooseScene(Number(sceneMenu.value));writeScene(ids[index]);};
  $('#together').onclick=()=>compare(15);
  $('#only0').onclick=()=>compare(mask===3?15:3);
  $('#only1').onclick=()=>compare(mask===12?15:12);
  $('#split').onclick=()=>{if(!standard){graduate();say('');change(9);}};
  $('#mix').onclick=()=>{if(!standard){graduate();say('');change(15);}};
  $('#swap').onclick=()=>{
    if(standard)return;
    graduate();say('');
    change(((mask&5)<<1)|((mask&10)>>1));
  };
  $('#undo').onclick=undo;
  levels.forEach((l,i)=>{
    l.addEventListener('input',()=>{
      graduate();say('');
      scene.volumes[i]=+l.value;update();
    });
    mutes[i].addEventListener('click',()=>{graduate();say('');silenced[i]=!silenced[i];update();});
  });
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
      graduate();say('');change(next,ends,cut,d.didCut);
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
    if (d.touch) {
      const dx=Math.abs(p.x-d.start.x),dy=Math.abs(p.y-d.start.y);
      if (d.scroll) return;
      if (!d.moved && dy>7 && dy>=dx*.75) {d.scroll=true;return;}
      if (d.i>=0) {if (Math.max(dx,dy)>10) d.scroll=true;return;}
      if (!d.moved && (dx<18 || dx<1.65*dy)) return;
      if (dy>dx*.8) {d.scroll=true;return;}
    } else if (!d.moved && distance(p,d.start)<6) return;
    if (!d.moved) {select(-1);graduate();tip();}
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
    if (e.pointerType==='touch' && drag && e.pointerId!==drag.id) {cancel();return;}
    if (standard && intent && e.target.closest('.pad'))say(t('点 DuoEar 自由接线','Switch to DuoEar to wire sounds.'));
    if (standard || e.button!==0 || drag || e.target.closest('input,.mute')) return;
    if (e.pointerType!=='touch' && !e.target.closest('.pad')) board.focus({preventScroll:true});
    const p=point(e);
    const rim=e.target.closest('.rim');
    const i=rim?cards.indexOf(rim.closest('.card')):at(p);
    drag={id:e.pointerId,i,touch:e.pointerType==='touch' && !rim,start:p,p,moved:false,didCut:false};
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
    if (d.scroll) return;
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
  window.addEventListener('scroll',syncDock,{passive:true});
  $('#dockStop').onclick=()=>stop();
  if (window.IntersectionObserver) {
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;startMeter();}).observe(board);
  }
  if(motion.addEventListener) motion.addEventListener('change',()=>{startMeter();schedule();});
  window.addEventListener('resize',resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(board);
  board.tabIndex=-1;
  setLabels();update();resize();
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
  if(window.visualViewport) {
    window.visualViewport.addEventListener('scroll',syncDock,{passive:true});
    window.visualViewport.addEventListener('resize',syncDock,{passive:true});
  }
  if(window.IntersectionObserver) new IntersectionObserver(syncDock,{threshold:[0,1]}).observe(play);
  // An intentional drag can start on the inner rim. Everywhere else vertical
  // touch gestures remain scrollable; no pointer move cancels native scrolling.
  cards.forEach((card,i)=>{
    const rim=document.createElement('span');
    rim.className='rim';rim.setAttribute('aria-hidden','true');
    card.append(rim);
  });
  function writeScene(id,move=false){
    const hash='#'+id;
    if(location.hash!==hash){
      try{ window.history.replaceState(null,'',hash); }catch(_){}
    }
    $('#language').setAttribute('href',translation+hash);
    if(move){
      demo.scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
      play.focus({preventScroll:true});
    }
  }
  function preset(n) {
    chooseScene(n,true);
    writeScene(ids[n],true);
    if(!intent)start();
  }
  all('[data-preset]').forEach(a=>a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();preset(Number(a.dataset.preset));
  });
  for(const [a,n] of [[$('#compareLink'),3],[$('#voiceLink'),6]])if(a)a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();preset(n);
  };
  quick.onclick=()=>{
    if(index===0)preset(3);
    else{graduate();say(simpleHint(),5100);demo.focus({preventScroll:true});}
  };
  const holder=$('#shareResult'),field=$('#shareText');
  field.onclick=()=>field.select();
  $('#share').onclick=async()=>{
    const id=++shareToken, url=canonical+'#'+ids[index];
    holder.hidden=true;
    try {
      if(isTouch()&&navigator.share) {
        await navigator.share({title:'DuoEar · '+sceneName(),url});
        return;
      }
      await navigator.clipboard.writeText(url);
      if(id===shareToken)say(t('已复制「'+sceneName()+'」试听链接','Copied the '+sceneName()+' link.'));
    } catch(e) {
      if(id!==shareToken||e.name==='AbortError')return;
      field.value=url;holder.hidden=false;
      field.focus();field.select();
    }
  };

  // One short, single-channel chime. A second check, closing or backgrounding
  // immediately disposes of the previous test. Never change the OS audio device.
  let checkCtx,checkTimer,checkID=0;
  function finishCheck(){
    ++checkID;clearTimeout(checkTimer);
    if(checkCtx&&checkCtx.state!=='closed')checkCtx.close().catch(()=>{});
    checkCtx=null;
    for(const b of all('.test-pair button'))pressed(b,false);
  }
  async function chime(side){
    finishCheck();
    const id=checkID;
    try{
      const A=window.AudioContext||window.webkitAudioContext, ctx=checkCtx=new A();
      if(ctx.destination.maxChannelCount===1)throw Error();
      checkTimer=setTimeout(()=>{finishCheck();feedback.textContent=t('请检查声音权限','Check playback permission.');},4300);
      await ctx.resume();
      if(checkID!==id||!diag.open||document.hidden)return;
      clearTimeout(checkTimer);
      const sample=ctx.createBuffer(1,Math.ceil(.84*ctx.sampleRate),ctx.sampleRate);
      const data=sample.getChannelData(0);
      for(let i=0;i<data.length;i++){
        const t=i/ctx.sampleRate,phase=t*2*Math.PI*720;
        data[i]=.046*(Math.sin(phase)+.3*Math.sin(phase*2.04))*Math.min(1,t*70)*Math.exp(-5.5*t)*Math.min(1,(data.length-i)/700);
      }
      const src=ctx.createBufferSource(),merger=ctx.createChannelMerger(2);
      src.buffer=sample;src.connect(merger,0,side);merger.connect(ctx.destination);
      pressed(side?$('#testRight'):$('#testLeft'),true);
      feedback.textContent=side?t('只应在右耳听到风铃','Chime in the right ear only.'):t('只应在左耳听到风铃','Chime in the left ear only.');
      src.start();checkTimer=setTimeout(finishCheck,930);
    }catch(_){
      if(id!==checkID)return;
      finishCheck();feedback.textContent=t('请检查立体声输出和声音权限','Check your stereo output and playback permission.');
    }
  }
  $('#testLeft').onclick=()=>chime(0);$('#testRight').onclick=()=>chime(1);
  function showCheck(){
    endHold();if(intent)stop(true);
    feedback.textContent='';
    if(!diag.open)diag.showModal();
  }
  function dismissCheck(){
    finishCheck();
    if(diag.open)diag.close();
    if(location.hash==='#check')writeScene(ids[index]);
  }
  $('#helpSound').onclick=showCheck;
  $('#closeCheck').onclick=dismissCheck;
  diag.addEventListener('cancel',e=>{e.preventDefault();dismissCheck();});
  diag.addEventListener('close',()=>{if(!diag.open)finishCheck();});
  diag.addEventListener('click',e=>{
    if(e.target===diag && (e.clientX<box(diag).left||e.clientX>box(diag).right||e.clientY<box(diag).top||e.clientY>box(diag).bottom))dismissCheck();
  });
  $('#checkStart').onclick=()=>{dismissCheck();preset(0);};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finishCheck();});
  window.addEventListener('pagehide',finishCheck);

  function followLink() {
    const key=location.hash.slice(1);
    if(key==='check'){$('#language').setAttribute('href',translation+'#check');showCheck();return;}
    if(diag.open)dismissCheck();
    const n=key==='compare'?0:ids.indexOf(key);
    if(n<0)return;
    if(intent)stop(true);
    chooseScene(n,true);
    $('#language').setAttribute('href',translation+'#'+key);
    requestAnimationFrame(()=>{
      if(location.hash==='#'+key)demo.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  window.addEventListener('hashchange',followLink);
  followLink();
  $('#dockName').onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();writeScene(ids[index],true);
  };
  function getMacLink() {return $('link[rel="canonical"]').href+'#download';}
  const sendLink=$('#sendMac');
  sendLink.onclick=async()=>{
    try{await navigator.share({title:'DuoEar · Mac',url:getMacLink()});}
    catch(e){if(e.name!=='AbortError')$('.get .copy').click();}
  };
  const mobile=matchMedia('(max-width: 600px), (pointer:coarse)');
  function crossDevice() {
    $('.getMac').hidden=mobile.matches;
    sendLink.hidden=!mobile.matches||!navigator.share;
    all('.copy').forEach(b=>{b.hidden=!mobile.matches;});
    resize();
  }
  crossDevice();
  if (mobile.addEventListener) mobile.addEventListener('change',crossDevice);
  all('.copy').forEach(button=>{
    const text=button.textContent;
    let timeout;
    button.setAttribute('aria-live','polite');
    button.onclick=async()=>{
      button.textContent=text;
      const url=getMacLink();
      button.parentElement.querySelector('.copy-holder')?.remove();
      clearTimeout(timeout);
      try {
        await navigator.clipboard.writeText(url);
        button.textContent=t('已复制，在 Mac 上打开','Copied. Open on your Mac.');
        timeout=setTimeout(()=>{button.textContent=text;},3500);
      } catch (_) {
        const holder=document.createElement('div'), field=document.createElement('input');
        holder.className='copy-holder';
        field.readOnly=true;field.type='text';field.value=url;
        field.setAttribute('aria-label',text);
        holder.textContent=t('长按复制，在 Mac 上打开','Copy this link and open it on your Mac.');
        holder.append(field);
        if (navigator.share) {
          const share=document.createElement('button');
          share.textContent=t('分享下载页','Share link');
          share.onclick=()=>navigator.share({title:'DuoEar',url}).catch(()=>{});
          holder.append(share);
        }
        button.insertAdjacentElement('afterend',holder);
        field.focus();field.select();field.onclick=()=>field.select();
      }
    };
  });
  signal(play);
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
