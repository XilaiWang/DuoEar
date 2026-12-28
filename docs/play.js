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
    [11,[44,25],t(['白噪音','聊天应用'],['Focus','Chat']),t(['雨声','轻敲'],['Rain','Taps'])],
    [11,[43,29],t(['足球应用','篮球应用'],['Match A','Match B']),t(['足球','篮球'],['Soccer','Hoops'])],
    [9,[42,37],['Mac','iPhone'],t(['摄影课','短视频'],['Class','Clip'])],
    [9,[42,37],['Mac','iPhone'],t(['电影','留言'],['Film','Note'])]
  ].map(([initial,volumes,names,labels])=>({initial,volumes,names,labels,silenced:[false,false],mask:initial,anchors:{},history:[]}));
  let index=0, scene=scenes[0], standard=true, mask=15, anchors={}, history=scene.history;
  let selected=-1, chosenPoint, graph, context, intent=false, generation=0, timer, cleanup;
  const cache=new Map();
  let silenced=scene.silenced;
  const gains=()=>levels.map((l,i)=>silenced[i]?0:+l.value/100);
  const muted=i=>silenced[i] || +levels[i].value===0;
  const active=i=>!!(mask & (3<<(2*i))) && !muted(i);

  const sceneName=()=>sceneMenu.selectedOptions[0].textContent;
  const isApp=()=>[3,5,6].includes(index);
  const isTouch=()=>matchMedia('(pointer: coarse)').matches;
  let notice='', noticeTimer, errorMessage='', tutorial=0, coachTimer, cueTimer, guided=true;
  const simpleHint=()=>isTouch()?t('点音源再点耳朵接线，横划剪线','Tap a source and an ear. Swipe sideways to cut.'):
    t('拖线或点两张卡接线 · 轻点拨动 · 划过剪断','Drag or tap two cards. Tap a wire to pluck, swipe to cut.');
  function signal(node,kind='prompt') {
    if (motion.matches || !node) return;
    node.classList.remove(kind);
    const requested=generation;
    requestAnimationFrame(()=>{if(requested===generation)node.classList.add(kind);});
  }
  function finishCoach() {
    clearTimeout(coachTimer); clearTimeout(cueTimer);
    guided=false;
    all('.prompt,.light,.resolve').forEach(node=>node.classList.remove('prompt','light','resolve'));
  }
  function graduate() {
    finishCoach();
    if(intent) document.body.classList.add('experienced');
  }
  const ids=['listen','class','gaming','matches','sharing','focus','commentary','daily','message'];
  const normal=$('#normal'), duo=$('#duo'), quick=$('#quickCompare'), restore=$('#restore');
  const diag=$('#soundDialog'), feedback=$('#checkStatus'), available=$('#audible');
  const canonical=$('link[rel=canonical]').href, translation=$('#language').getAttribute('href');
  let hold=null, warningTimer, shareToken=0, comparing=false;

  // The tour and the manual mixer share one graph. Only the routing changes
  // at four seconds. A manual edit invalidates all pending transitions.
  const autoPlay=$('#autoPlay'),get=$('#afterGet');
  const mobile=matchMedia('(max-width: 600px), (pointer:coarse)');
  const replay=$('#replay'), advanced=$('#advanced');
  let run=null, converted=false, explored=false, copying=false, completedComparison=0;
  const resetDownloadCopy=[];
  function syncIntro() {
    const intro=demo.hasAttribute('data-auto-entry')&&!explored&&!intent&&!run;
    demo.toggleAttribute('data-intro',intro);
    advanced.hidden=!intro;
  }
  advanced.onclick=()=>{
    explored=true;
    syncIntro();
    if(standard)compare(0);
    else duo.focus({preventScroll:true});
  };
  // The public link stores only a whitelisted preset, never private controls.
  let entry='daily';
  function setEntry(key) {
    entry=key;
    const primary=['auto','daily','message'].includes(key);
    demo.toggleAttribute('data-auto-entry',primary);
    syncIntro();
    $('#returnDemo').href='#'+entry;
    $('#dockName').href='#'+entry;
    $('#language').href=translation+'#'+entry;
  }
  const routeKey=n=>n===6?'auto':ids[n];
  function resultHint(){
    if (index===6||index===3)return t('同看两场比赛','Both games');
    if (index===7)return t('上课不用停','Keep learning');
    if (index===8)return t('不用暂停电影','Keep watching');
    return t('这样接线','Your setup');
  }
  function syncResult(ready){
    const key=index===8?'message':index===7?'daily':isApp()?'apps':'other';
    const copy={
      daily:t('网课不用停，耳机也不用换。','Stay in class. Keep your headphones on.'),
      message:t('听完留言，电影还在继续。','Hear the note. Keep the film playing.'),
      apps:t('两个独立的 Mac 应用，无需手机。','Two Mac apps. No phone required.'),
      other:t('在 Mac 上接出刚才的声音。','Recreate this setup on your Mac.')
    }[key];
    const line=run?.replay?t('同一段人声 · 混播 3 秒，再分耳 3 秒','Same three seconds, mixed then split'):
      run?.step>=2?routeHint():pitches[index][2];
    $('#contextLine').textContent=ready?copy:run?line:t('推荐接法','Recommended routing');
    $('#downloadScene').textContent=sceneName();
    $('.install .guide').textContent=ready?t('查看接法 →','See setup →'):t('接线指南 →','Setup guide →');
  }
  function endTour() {
    if(!run)return;
    run.jobs.forEach(clearTimeout);
    run=null;
    demo.removeAttribute('data-phase');
    demo.removeAttribute('data-replay');
    autoPlay.setAttribute('aria-pressed','false');
    autoPlay.lastElementChild.textContent=t('12 秒自动对比','12s auto');
  }
  function takeOver() {
    if(!run)return;
    const repeat=run.replay;
    endTour();
    if(repeat&&graph)launchGraph();
    demo.dataset.manual='';
    if(intent&&!standard&&mask===scene.initial) {
      guided=true;tutorial=4;
    }
    tip();
  }
  function recommend() {
    if(!custom())return;
    history.push({mask:scene.mask,anchors:scene.anchors});
    if(history.length>60)history.shift();
    scene.mask=scene.initial;scene.anchors={};
  }
  function startTour(n,replay=false) {
    if(scenes[n].silenced.some(Boolean)||scenes[n].volumes.some(v=>v===0)) {
      if(n!==index)activateScene(n);
      tip();return;
    }
    if(intent)stop(true);
    if(n!==index)activateScene(n,routeKey(n));
    recommend();
    standard=true;
    change(15,{},null,true,true);
    converted=false;
    run={jobs:[],step:0,replay};
    demo.toggleAttribute('data-replay',replay);
    autoPlay.setAttribute('aria-pressed','true');
    autoPlay.lastElementChild.textContent=t('手动控制','Take over');
    start();
  }
  function stageTour() {
    const session=run;
    function phase(n) {
      if(session!==run||!intent)return;
      session.step=n;
      demo.dataset.phase=String(n);
      if(n===2) {
        recommend();
        standard=false;change(scene.initial,scene.anchors,null,true,true);
        const changed=[0,1].filter(i=>((15 ^ mask) & (5<<i))!==0);
        for(const i of changed)signal(pads[2+i],'light');
        if(!motion.matches)for(const i of [0,1])signal(pads[i+2].querySelector('small'),'resolve');
      }
      if(n===3) {
        converted=true;
        document.body.classList.add('experienced');
      }
      if(n===4||(n===3&&session.replay)){completedComparison=session.replay?3:4;stop();return;}
      tip();
    }
    phase(1);
    const interval=session.replay?3000:4000;
    for(const n of session.replay?[2,3]:[2,3,4]){
      session.jobs.push(setTimeout(()=>phase(n),(n-1)*interval));
    }
  }
  function routeHint(){
    return [
      t('左耳风铃，右耳海浪','Chimes left. Waves right.'),
      t('左耳听课，右耳听视频','Class left. Clip right.'),
      t('游戏在双耳，直播只在左耳','Game in both ears. Stream on the left.'),
      t('哨声在双耳，运球只在右耳','Whistle in both ears. Dribbles on the right.'),
      t('左耳电影，右耳播客','Film left. Podcast right.'),
      t('雨声在双耳，提醒只在右耳','Rain in both ears. Alerts on the right.'),
      t('足球在双耳，篮球只在右耳','Soccer in both ears. Hoops on the right.'),
      t('左耳听老师，右耳听朋友','Teacher on the left. Friend on the right.'),
      t('左耳电影，右耳留言','Film left. Voice note right.')
    ][index];
  }
  function tourHint(){
    if(!run.step)return t('准备两路声音…','Preparing both sounds…');
    if(run.step===1)return run.replay?t('同一句 · 先听混播','Same clip · Both voices together'):
      index>=6?t('注意左耳，现在两个人都在说话','Listen left. Both voices are here.'):
      t('双耳都听到两路，稍后自动分开','Both sounds in both ears. Split coming up.');
    if(run.step===2)return index===7?t('朋友在海边拍到了什么？听右耳','Listen right. What did your friend spot?'):index===8?t('听右耳，明天几点见？','Listen right. What time are you meeting?'):index===6?t('听左耳，哪位解说的声音消失了？','Which voice just left your left ear?'):t('两路的音量没变，只变了接线','Same levels. Only the wiring changed.');
    return t('按住「普通播放」听原声，松开恢复分耳','Hold Default mix. Release to hear the split.');
  }
  replay.onclick=()=>{if(run?.replay)stop();else startTour(index,true);};
  autoPlay.disabled=false;
  autoPlay.onclick=()=>{if(run)takeOver();else startTour(index);};
  $('#tryVoices').onclick=()=>activateScene(6);
  $('#tryMessage').onclick=()=>activateScene(8);
  $('#tryDaily').onclick=e=>{
    if(modified(e))return;
    e.preventDefault();activateScene(7);
  };
  // Real controls that become available in phase two have priority.
  demo.addEventListener('click',e=>{
    if(e.target.closest('#normal')&&suppressPointerClick&&e.detail!==0)return;
    if(e.target.closest(standard?'#normal':'#duo'))return;
    if(e.target.closest('#duo,#normal,#only0,#only1,#together,#mix,#swap,#split,#undo,.mute,.pad'))takeOver();
  },true);
  // A gain change preserves the clock. Silence and deliberate rewiring leave the tour.
  demo.addEventListener('input',e=>{
    if(e.target.matches('input[type=range]')&&+e.target.value===0)takeOver();
  },true);

  const label=()=>scene.labels[1];
  const silentSource=()=>[0,1].find(muted);
  const custom=()=>scene.mask!==scene.initial || Object.keys(scene.anchors).length>0;
  const identical=()=>scene.mask===15;
  const hearing=()=>t('按住「普通播放」对比，松开还原','Hold Default mix to compare. Release to return.');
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
    if(comparing)return t('普通播放中，松开还原','Hearing the mix. Release to return.');
    if(run)return tourHint();
    if(demo.hasAttribute('data-intro'))return routeHint();
    if(intent&&demo.hasAttribute('data-manual')&&!guided)return standard?t('手动试听 · 点 DuoEar 分耳','Manual mode · Tap DuoEar to split.'):simpleHint();
    if(!intent&&converted&&!standard&&!custom())return resultHint();
    if(standard&&!intent&&index>=6&&mask===15)return index===6?t('两位 AI 解说，先听左耳','Two AI voices. Listen left first.'):index===7?t('先听两个人声，4 秒后左右分开','Two voices. Auto splits them at 4s.'):t('电影与留言，先听两路混播','Film and voice note together.');
    if (identical() && (!standard || mask===15))return t('两种接法相同，试试推荐接法','Same mix on both sides.');
    if(standard && mask!==15)return t('当前双耳只听一路，点「两路混合」还原','One sound in both ears. Tap Both to reset.');
    if(standard){
      if(!intent)return t('从混播开始，再点 DuoEar 听区别','Play the mix first. Then try DuoEar.');
      if(!guided || tutorial===2) {
        if(index===6)return t('点 DuoEar，听左耳只留足球','Tap DuoEar. Listen for soccer alone on the left.');
        if(index===7)return t('点 DuoEar，左耳留给老师','Tap DuoEar. Follow the teacher on the left.');
        if(scene.mask===11)return t('点 DuoEar，听左耳的'+label()+'消失','Try DuoEar. Listen for less in the left ear.');
        if(scene.mask===13)return t('点 DuoEar，听右耳的'+scene.labels[0]+'消失','Try DuoEar. Listen for less in the right ear.');
        return t('点 DuoEar，听听左右有什么变化','Tap DuoEar. What changes in each ear?');
      }
      if(index===6)return t('先听左耳，两位解说都在说话','Listen left. Both voices start here.');
      if(index===8)return t('电影和留言现在都在双耳','The film and note are in both ears.');
      if(index===7)return t('先听混在一起的两个人声','Hear the two voices together.');
      return t('两种声音，现在都在双耳','Both sounds are in both ears.');
    }
    if(mask===scene.initial){
      if(intent&&guided&&tutorial===4)return hearing();
      if(!intent&&index===0)return simpleHint();
      return routeHint();
    }
    return simpleHint();
  }
  function tip(){
    syncIntro();
    const msg=message();
    if(hint.textContent!==msg) hint.textContent=msg;
    hint.toggleAttribute('data-error',!!errorMessage);
    const busy=selected>=0||!!notice||!!errorMessage||comparing||!!run;
    autoPlay.disabled=!run&&silentSource()!==undefined;
    available.hidden=busy||silentSource()===undefined;
    available.textContent=t('恢复声音','Enable sound');
    restore.hidden=busy||custom()===false||!available.hidden;
    const ready=!busy&&!standard&&!custom()&&silentSource()===undefined&&(converted||(intent&&guided&&tutorial===4));
    const voices=(index===0||index===3)&&!converted;
    quick.hidden=!ready;
    get.hidden=!ready||voices;
    const done=!get.hidden&&!intent;
    demo.toggleAttribute('data-result',done);
    replay.hidden=index<6||(!done&&!run?.replay&&document.activeElement!==replay);
    replay.textContent=run?.replay?t('停止同句对比','Stop A/B'):t('同句对比','Same-clip A/B');
    const step=$('#nextStep');
    step.hidden=!done;
    step.textContent=isApp()?t('打开两个独立的 Mac 应用，就能这样听。','Try this with two separate Mac apps.'):
      t('耳机连 Mac，iPhone 用 USB 接入。','Pair with your Mac. Connect the iPhone by USB.');
    demo.querySelector('.toolbar h2').textContent=demo.hasAttribute('data-manual')?t('手动试听','Manual'):t('音频连线','Routing');
    if(!copying)get.textContent=done&&mobile.matches?t('复制 Mac 下载链接','Copy link for Mac'):t('查看适配并下载','Check & download');
    if(!run)autoPlay.lastElementChild.textContent=done?t('再听 12 秒','Replay 12s'):t('播放 12 秒对比','Play 12s demo');
    const duration=run?(run.replay?3:4):(completedComparison||4);
    $('#mixTime').textContent=t('混播 '+duration+' 秒','Mix '+duration+'s');
    $('#splitTime').textContent=t('分耳 '+(duration*(run?.replay?1:2))+' 秒','Split '+(duration*(run?.replay?1:2))+'s');
    $('#mixTime').toggleAttribute('data-short',duration===3);
    $('#stages').dataset.stage=completedComparison?'done':run?.step>=2?'split':run?.step===1?'mix':'idle';
    quick.textContent=voices?t('听双场解说 →','Try voices →'):t('查看接法','Setup');
    demo.classList.toggle('finished',ready&&!voices);
    $('.lesson').classList.toggle('finished',ready&&!voices);
    syncResult(ready&&!voices);
    if(ready&&!voices)document.body.classList.add('experienced');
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
  const lead=$('.lead'),heading=$('.lead h1'),pitch=$('.lead p'),method=$('.lead .method');
  const stack=document.createElement('div');
  stack.className='pitches';heading.after(stack);
  const phone=method.textContent, alternate=$('.lead .alternate');
  const apps=t('只需 Mac 和一副耳机。选两个独立应用，同一浏览器里的标签页无法分开。','Use two separate Mac apps. No phone needed. Tabs in the same browser cannot be split.');
  const pitches=[
    [t('试试把风铃留在左耳，让海浪从右耳传来。','Chimes on the left, waves on the right.'),phone,t('风铃和海浪，能不能一边听一种？','Chimes and waves. One in each ear?')],
    [t('直播课还在继续，群里突然发来一段视频。左耳跟着老师，右耳听手机。','A clip arrives during class. Keep the lesson on the left and hear the clip on the right.'),phone,t('十秒的视频，耳机要切两次？','Switch twice for a ten-second clip?')],
    [t('想听直播，又不想错过游戏里的脚步声？手机游戏留在双耳，直播只在左耳。','Keep your game in both ears and the stream on the left. Listen for the footsteps.'),phone,t('直播放左边，游戏还能听双耳吗？','Can you keep the game in both ears?')],
    [t('两场比赛，哪场舍得静音？把足球留在双耳，篮球只放在右耳。','Two games. Which one do you mute? Keep soccer in both ears and basketball on the right.'),apps,t('切换后，哪边少了运球声？','Which ear loses the dribbles?')],
    [t('旅途只带了一副耳机？一人戴一只，左边看电影，右边听播客。','Brought just one pair? Share the earbuds. One gets the movie, the other a podcast.'),phone,t('一副耳机，两个人各听各的。','Two listeners. One earbud each.')],
    [t('想专心写报告，又怕错过回复？雨声留在双耳，聊天提醒只在右耳。','Keep rain in both ears and hear your chat alert on the right while you work.'),apps,t('雨声不断，提醒从哪边来？','Where did the alert come from?')],
    [t('跟着足球反击，留意另一场的三分球。左耳专心听主场，右耳还能听到篮球。','Follow the counterattack. Listen for the three-pointer on the right without muting the second game.'),apps,t('跟着足球反击，还能听到三分球吗？','Can you catch the three-pointer too?')],
    [pitch.textContent,phone,t('普通播放 · 老师和朋友都在两边','Default mix · Both voices in both ears'),alternate],
    [t('电影正到关键处，朋友发来一条语音。左耳继续听电影，右耳听留言。','A voice note arrives mid-film. Keep the film on the left and hear the message on the right.'),phone,t('普通播放 · 电影和留言都在两边','Default mix · Movie and note in both ears')]
  ];
  pitch.remove();method.remove();
  const intros=pitches.map(([body,how,,option])=>{
    const pane=document.createElement('div'),p=document.createElement('p'),m=document.createElement('p');
    p.textContent=body;m.textContent=how;m.className='method';
    pane.append(p,m);
    if(option)pane.append(option);
    stack.append(pane);return pane;
  });
  const headings=t([
    ['风铃和海浪，','左右各听一种。'],
    ['一副耳机，','左右各听一路。'],
    ['保留游戏声，','也能听解说。'],
    ['专心看一场，','也不错过另一场。'],
    ['一人一只耳机，','各听一路。'],
    ['专心工作，','也能听见提醒。'],
    ['专心看一场，','也不错过另一场。'],
    ['一副耳机，','左右各听一路。'],
    ['电影不用停，','留言也能听。']
  ],[
    ['Chimes on one side.','Waves on the other.'],
    ['One pair.','A sound for each ear.'],
    ['Play in stereo.','Hear the stream, too.'],
    ['Follow one game.','Keep up with the other.'],
    ['One earbud each.','Hear your own audio.'],
    ['Stay focused.','Keep alerts in one ear.'],
    ['Follow one game.','Keep up with the other.'],
    ['One pair.','A sound for each ear.'],
    ['Hear the note.','Keep the film playing.']
  ]);
  const titleStart=heading.querySelector('span'), titleEnd=heading.querySelector('em');
  function scenarioIntro(){
    [titleStart.textContent,titleEnd.textContent]=headings[index];
    intros.forEach((pane,i)=>pane.setAttribute('aria-hidden',String(i!==index)));
    $('#contextLine').textContent=pitches[index][2];
    for(const [target,i] of [['tryDaily',7],['tryVoices',6],['tryMessage',8]]) {
      $('#'+target).setAttribute('aria-current',i===index?'true':'false');
    }
    $('#returnDemo').textContent=t('返回试听 · ','Return to ')+sceneName();
    $('#returnDemo').href='#'+entry;
    if(document.body.classList.contains('ready'))showGuide();
  }
  function setLabels() {
    sceneMenu.value=String(index);
    scenarioIntro();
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
    $('#dockName').href='#'+entry;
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

    playLabel.textContent=intent?t('停止试听','Stop demo'):standard?t('播放混播','Play mix'):t('直接听分耳','Play split');
    $('#status').textContent=(intent?t('试听中','Playing'):t('已停止','Stopped'))+' · '+names.join(' · ');
    tip();syncDock();startMeter();schedule();
  }
  // Decode just the requested language-specific pair after explicit play.
  // Both use the same audio clock. No requests, permissions or recordings.
  const spoken=new Map();
  async function loadVoices(ctx,n) {
    if(spoken.has(n))return;
    const encoded=$(['#speech','#dailySpeech','#messageSpeech'][n-6])?.content.textContent.trim().split(/\s+/);
    if(encoded?.length!==2)throw Error();
    const pair=await Promise.all(encoded.map(word=>{
      const raw=atob(word), bytes=Uint8Array.from(raw,s=>s.charCodeAt(0));
      return ctx.decodeAudioData(bytes.buffer);
    }));
    if(pair.some(x=>x.numberOfChannels!==1||x.duration<11.8||x.duration>12.2))throw Error();
    if(context===ctx)spoken.set(n,pair);
  }
  // Both passes loop the very same decoded frames. The 25 ms taper
  // keeps consonants at the cut from clicking, without changing source gains.
  function phrase(source) {
    const rate=source.sampleRate, length=3*rate;
    const offset=[en?8.68:8.11,4.80,en?4.16:4.64][index-6];
    const copy=context.createBuffer(1,length,rate);
    const out=copy.getChannelData(0);
    source.copyFromChannel(out,0,Math.round(offset*rate));
    const fade=Math.round(rate*.025);
    for(let i=0;i<fade;i++){
      out[i]*=i/fade;
      out[length-1-i]*=i/fade;
    }
    return copy;
  }
  function launchGraph() {
    if(!cache.has(index)) cache.set(index,index>=6?spoken.get(index):window.DuoSound.samples(context,index));
    const pair=cache.get(index);
    const next=window.DuoSound.build(context,run?.replay?pair.map(phrase):pair,gains(),mask);
    if(graph) graph.stop();
    graph=next;
    graph.start();
  }
  function stop(immediate=false) {
    const restoreRouting=!!run&&standard;
    endTour();endHold();clearTimeout(warningTimer);generation++;
    if(intent){
      if(guided&&tutorial===4&&!standard&&!custom())converted=true;
      finishCoach();clearTimeout(noticeTimer);notice="";
    }
    intent=false;demo.removeAttribute('data-manual');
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
    if(restoreRouting){standard=false;change(scene.mask,scene.anchors,null,true,true);}
    else update();
  }
  async function start() {
    explored=true;
    demo.removeAttribute('data-manual');
    holder.hidden=true;
    ++shareToken;copying=false;
    converted=false;completedComparison=0;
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
      if(id===generation&&index>=6)await loadVoices(ctx,index);
      if (!intent || id!==generation) return;
      if (document.hidden) {stop(true);return;}
      clearTimeout(timer);
      launchGraph();
      if(run)stageTour();else if(standard)coach();else afterSplit();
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
    demo.style.scrollMarginTop=(innerWidth<=950?Math.min(Math.max(10,innerHeight-demo.offsetHeight-8),box(demo).top+scrollY):28)+'px';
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
  // Opposite braid directions distinguish the two sources at the crossing.
  const cables=[
    {edge:'#204d81',body:'#548fc5',core:'#8ab7dd',thread:'#234e7b',twist:1,signal:'#e6f5ff'},
    {edge:'#14604f',body:'#3e9d87',core:'#80c6ae',thread:'#175545',twist:-1,signal:'#e8fff4'}
  ];
  const quietCable={edge:'#777d80',body:'#b9bdba',core:'#d4d8d3'};
  function stroke(points,cable,alpha=1) {
    if (points.length<2) return;
    pen.save();pen.globalAlpha=alpha;
    pen.lineJoin='round';pen.lineCap='round';
    pen.beginPath();pen.moveTo(points[0].x,points[0].y);
    for (let i=1;i<points.length;i++) pen.lineTo(points[i].x,points[i].y);
    const line=(w,color)=>{pen.lineWidth=w;pen.strokeStyle=color;pen.stroke();};
    pen.shadowColor='rgba(15,40,72,.22)';pen.shadowBlur=3*scale;pen.shadowOffsetY=1.4*scale;
    if(!cable.thread){
      pen.lineCap='butt';
      pen.setLineDash([5,4]);
    }
    line(5.8,cable.edge);
    pen.shadowColor='transparent';line(4.5,cable.body);line(2.6,cable.core);
    if(!cable.thread){pen.restore();return;}
    pen.beginPath();pen.lineWidth=.76;pen.strokeStyle=cable.thread;
    pen.globalAlpha=alpha*.64;
    let along=0;
    for(let i=1;i<points.length;i++) {
      const a=points[i-1],b=points[i],len=distance(a,b);
      if(!len) continue;
      const x=(b.x-a.x)/len,y=(b.y-a.y)/len;
      for(;along<len;along+=2.75) {
        const cx=a.x+x*along,cy=a.y+y*along;
        const side=1.9*cable.twist;
        pen.moveTo(cx+y*side-x,cy-x*side-y);
        pen.lineTo(cx-y*side+x,cy+x*side+y);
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
      const cable=silent?quietCable:cables[i>>1];
      stroke(points,cable);
      if (graph && !silent && !motion.matches && visible) {
        const start=Math.floor((now*.012+i*7)%55)-6;
        const end=Math.min(48,start+11);
        if (end>0 && start<48) {
          pen.save();
          pen.lineCap='round';pen.lineWidth=2.6;
          pen.strokeStyle=cable.signal;
          pen.globalAlpha=.5+.46*power[i>>1];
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
        stroke(pts,cut.cable,1-t*t);
      }
    }
    if (drag && drag.i>=0 && drag.moved) {
      const a=attachment(drag.i,socket(drag.i,drag.start),true),j=at(drag.p);
      const b=j>=0 && (j<2)!==(drag.i<2) ? attachment(j,socket(j,drag.p),true) : {...drag.p,dx:0,dy:0};
      const cable=cables[drag.i<2?drag.i:j]||quietCable;
      stroke(curve(a,b,0),cable,.85);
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
          const cable=muted(i>>1)?quietCable:cables[i>>1];
          cuts.push({start:now,cable,parts:[pts.slice(0,k+1),pts.slice(k).reverse()]});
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
    takeOver();graduate();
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
    cancel();
    if(!temporary){takeOver();graduate();converted=false;completedComparison=0;}
    select(-1);say('');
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
    if(old.id!==null&&old.started)suppressPointerClick=true;
    if(old.id!==null && normal.hasPointerCapture?.(old.id))normal.releasePointerCapture(old.id);
    if(old.started && revert) compare(0,true);
  }
  function beginHold(id,key=false) {
    if(hold||standard||!intent)return;
    const h=hold={id,started:false};
    const begin=()=>{
      if(h!==hold||standard||!intent)return;
      if(guided&&!run){clearTimeout(cueTimer);tutorial=4;}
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
  // All scene selectors cancel the current run before changing its routing.
  function chooseScene(n,reset=false,key=routeKey(n)) {
    if (!Number.isInteger(n) || !scenes[n])return;
    finishCheck();
    stop(true);
    explored=false;copying=false;
    cancel();finishCoach();select(-1);say('');errorMessage='';converted=false;completedComparison=0;
    setEntry(key);
    ++shareToken;
    resetDownloadCopy.forEach(reset=>reset());
    $('#shareResult').hidden=true;
    scene=scenes[n];index=n;history=scene.history;
    if(reset)recommend();
    standard=false;silenced=scene.silenced;
    levels.forEach((l,i)=>{l.value=String(scene.volumes[i]);});
    setLabels();
    change(scene.mask,scene.anchors,null,true,true);
    animation.clear();cuts.length=0;
    story([null,0,1,2,3,4,2,0,5][n]);
    renew();
  }
  const modified=e=>e.ctrlKey||e.metaKey||e.shiftKey||e.altKey;
  function activateScene(n,key=routeKey(n)) {
    chooseScene(n,false,key);
    writeScene(key);
  }
  sceneMenu.onchange=()=>activateScene(Number(sceneMenu.value),ids[Number(sceneMenu.value)]);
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
      say('');
      scene.volumes[i]=+l.value;update();
    });
    mutes[i].addEventListener('click',()=>{say('');silenced[i]=!silenced[i];update();});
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
    if (!d.moved) {takeOver();select(-1);graduate();tip();}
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
    } else if (d.i>=0) {takeOver();choose(d.i,p);}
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
  const tabs=all('.tabs button').sort((a,b)=>Number(a.id.slice(4))-Number(b.id.slice(4)));
  function story(i) {
    tabs.forEach((b,j)=>{
      pressed(b,j===i);
      document.getElementById(b.getAttribute('aria-controls')).hidden=j!==i;
    });
  }
  const categories=[7,2,6,4,5,8];
  tabs.forEach((b,i)=>b.onclick=()=>activateScene(categories[i]));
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
  function writeScene(id,move=false,replace=false){
    setEntry(id);
    const hash='#'+id;
    if(location.hash!==hash)window.history[replace?'replaceState':'pushState']({scene:id},'',hash);
    $('#language').setAttribute('href',translation+hash);
    if(move){
      const bounds=box(play);
      if(bounds.top<0||bounds.bottom>innerHeight)demo.scrollIntoView({block:'start',behavior:'instant'});
      play.focus({preventScroll:true});
    }
  }
  all('[data-preset]').forEach(a=>a.onclick=e=>{
    if(modified(e))return;
    e.preventDefault();
    startTour(Number(a.dataset.preset));
    writeScene(entry,true);
  });
  $('#compareLink').onclick=e=>{
    if(modified(e))return;
    e.preventDefault();
    activateScene(3);
    writeScene(entry,true);
  };
  quick.onclick=()=>{
    if((index===0||index===3)&&!converted){
      activateScene(6,'commentary');
      writeScene(entry,true);compare(15);start();return;
    }
    if(intent)stop();
    location.hash='start';
    $('#start').scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
    $('#guideTitle').focus({preventScroll:true});
  };
  $('#guideTitle').tabIndex=-1;
  $('#returnDemo').onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
    e.preventDefault();writeScene(entry,true);
  };
  const holder=$('#shareResult'),field=$('#shareText');
  field.onclick=()=>field.select();
  $('#share').onclick=async()=>{
    const id=++shareToken, url=canonical+'#'+entry;
    copying=false;tip();
    holder.querySelector('label').textContent=t('复制这个场景链接','Copy this scene link');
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
  let fromPlayer=false;
  const startCheck=$('#checkStart'), firstCheck=startCheck.textContent;
  function showCheck(resume=false){
    fromPlayer=resume;
    startCheck.textContent=resume?t('继续试听 · ','Resume · ')+sceneName():firstCheck;
    $('#soundDialog details').open=false;
    endHold();if(intent)stop(true);
    feedback.textContent='';
    if(!diag.open)diag.showModal();
  }
  function dismissCheck(){
    finishCheck();
    if(diag.open)diag.close();
    if(location.hash==='#check')writeScene(entry,false,true);
  }
  $('#helpSound').onclick=()=>showCheck(true);
  $('#helpLink').onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();showCheck(true);
  };
  $('#closeCheck').onclick=dismissCheck;
  diag.addEventListener('cancel',e=>{e.preventDefault();dismissCheck();});
  diag.addEventListener('close',()=>{if(!diag.open)finishCheck();});
  diag.addEventListener('click',e=>{
    if(e.target===diag && (e.clientX<box(diag).left||e.clientX>box(diag).right||e.clientY<box(diag).top||e.clientY>box(diag).bottom))dismissCheck();
  });
  startCheck.onclick=()=>{
    dismissCheck();
    if(!fromPlayer){activateScene(0);writeScene(entry,true);compare(15);start();return;}
    writeScene(entry,true);start();
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finishCheck();});
  window.addEventListener('pagehide',finishCheck);

  function sceneIndex(key) {
    return key==='auto'?6:key==='compare'?0:ids.indexOf(key);
  }
  function followLink(initialLoad=false) {
    const key=location.hash.slice(1);
    if(diag.open&&key!=='check'){finishCheck();diag.close();}
    const handoff=['download','package'].includes(key)?new URLSearchParams(location.search).get('scene'):null;
    const direct=sceneIndex(key);
    const restored=direct>=0?key:(window.history.state?.scene||handoff||entry);
    const n=sceneIndex(restored);
    if(initialLoad||direct>=0||restored!==entry)chooseScene(n<0?7:n,initialLoad,n<0?'daily':restored);
    if(direct<0&&!window.history.state?.scene)window.history.replaceState({scene:entry},'');
    if(key==='check'){
      $('#language').href=translation+'#check';
      showCheck();
    }
    if(initialLoad&&direct>=0){
      const align=()=>{
        if(location.hash==='#'+key&&!intent)demo.scrollIntoView({block:'start',behavior:'instant'});
      };
      requestAnimationFrame(align);
      if(document.readyState!=='complete')window.addEventListener('load',()=>requestAnimationFrame(align),{once:true});
    }
  }
  window.addEventListener('hashchange',()=>followLink());
  $('#dockName').onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();writeScene(entry,true);
  };
  function getMacLink(){return canonical+'?scene='+encodeURIComponent(entry)+'#download';}
  function downloadContext(){
    if(!['#download','#package'].includes(location.hash))return;
    $('#language').href=translation+'?scene='+encodeURIComponent(entry)+location.hash;  }
  window.addEventListener('hashchange',downloadContext);
  const sendLink=$('#sendMac');
  sendLink.onclick=async()=>{
    const request=++shareToken;
    try{await navigator.share({title:'DuoEar · Mac',url:getMacLink()});}
    catch(e){if(request===shareToken&&e.name!=='AbortError')$('.get .copy').click();}
  };

  get.setAttribute('aria-live','polite');
  get.onclick=async e=>{
    if(!mobile.matches||!demo.hasAttribute('data-result')||e.metaKey||e.ctrlKey)return;
    e.preventDefault();
    const id=++shareToken,url=getMacLink();
    holder.hidden=true;
    try {
      await navigator.clipboard.writeText(url);
      if(id!==shareToken)return;
      copying=true;
      get.textContent=t('已复制，发到 Mac','Copied for Mac');
      setTimeout(()=>{if(shareToken===id){copying=false;tip();}},3500);
    } catch(_) {
      if(id!==shareToken)return;
      copying=false;tip();
      holder.querySelector('label').textContent=t('长按复制，在 Mac 上打开','Copy and open on your Mac');
      field.value=url;holder.hidden=false;field.focus();field.select();
    }
  };
  function crossDevice() {
    tip();
    $('.getMac').hidden=mobile.matches;
    sendLink.hidden=!mobile.matches||!navigator.share;
    all('.copy').forEach(b=>{b.hidden=!mobile.matches;});
    resize();
  }
  crossDevice();
  if (mobile.addEventListener) mobile.addEventListener('change',crossDevice);
  all('.copy').forEach(button=>{
    const text=button.textContent;
    let timeout,copyID=0;
    function reset(){
      copyID++;
      clearTimeout(timeout);
      button.textContent=text;
      button.parentElement.querySelector('.copy-holder')?.remove();
    }
    resetDownloadCopy.push(reset);
    button.setAttribute('aria-live','polite');
    button.onclick=async()=>{
      reset();
      const request=copyID,url=getMacLink();
      try {
        await navigator.clipboard.writeText(url);
        if(request!==copyID)return;
        button.textContent=t('已复制，在 Mac 上打开','Copied. Open on your Mac.');
        timeout=setTimeout(reset,3500);
      } catch (_) {
        if(request!==copyID)return;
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
  const motionButton=$('#motion'),image=$('#guideimg'),motionLabel=motionButton.querySelector('span');
  const initialLabel=motionLabel.textContent;
  const map=$('#guideMap'), screenshot=$('#appScreenshot');
  image.hidden=true;
  let movieTimer;
  function movie(on) {
    clearTimeout(movieTimer);
    pressed(motionButton,on);
    motionLabel.textContent=on ? t('停止演示','Stop preview') : initialLabel;
    image.classList.toggle('show',on);
    image.onload=on ? ()=>{movieTimer=setTimeout(()=>movie(false),8220);} : null;
    image.onerror=on ? ()=>movie(false) : null;
    image.hidden=!on;map.toggleAttribute('hidden',on);
    if(on)image.src='images/routing.gif';
    else image.removeAttribute('src');
  }
  function showGuide(){
    const app=isApp(),sports=index===3||index===6;
    const screenshotPath=app?'images/mac-apps.png':'images/mac-phone.png';
    if(screenshot.getAttribute('src')!==screenshotPath)screenshot.src=screenshotPath;
    const title=t(['两路声音怎么接','边听课边看视频','保留游戏的方向感','同时听两场比赛','一人一只耳机','保留一侧提醒','在 Mac 上这样听两场解说','左耳摄影课，右耳短视频','左耳电影，右耳留言'],
      ['Set up two sources','Keep your class going','Keep the game in stereo','Follow two games','One earbud each','Alerts on one side','Hear both games on your Mac','A class and a beach clip','A film and a voice note'])[index];
    const left=t(['Mac 接左耳，iPhone 接右耳。','Mac 直播课接左耳，手机视频接右耳。','手机游戏接双耳，Mac 直播只接左耳并调低。USB 与蓝牙可能有延迟。','', '电影接左耳，手机播客接右耳。分享前先暂停其他音频。','雨声应用接双耳，聊天应用只接右耳。系统通知可能不跟随。','', 'Mac 摄影课接左耳，手机短视频接右耳。视频结束后，可手动把课程接回双耳。','电影接左耳，手机留言接右耳。仅演示可走 USB 的播放音频，不含实时通话。'],
      ['Mac on the left, iPhone on the right.','Mac lecture on the left, phone clip on the right.','Connect the phone game to both ears. Lower the Mac stream and put it on the left. USB and Bluetooth can add delay.','','Movie on the left, phone podcast on the right. Pause other audio before sharing.','Rain in both ears, chat app on the right. System alerts can behave differently.','','Mac class on the left, phone clip on the right. Wire the class back to both ears manually when done.','Film left, phone note right. Requires USB playback. Live calls are not included.'])[index];
    const instructions=sports?t('足球应用连双耳，篮球应用只连右耳，调低篮球音量。共三根线。','Connect soccer to both ears and basketball to the right ear only. Lower basketball. Check for three cables.'):left;
    $('#guideTitle').textContent=title;
    const items=[
      [t('耳机只连 Mac','Pair with your Mac'),t('暂停私密内容，选立体声蓝牙耳机作为 Mac 输出，先调低音量。','Pause private audio. Choose stereo Bluetooth headphones as your Mac output. Start at low volume.')],
      [app?t('选择两个独立应用','Pick two separate apps'):t('用数据线接入 iPhone','Connect by USB'),app?
        t('让两个应用先出声，切到「完整」模式，选主应用，再点「添加应用」。同一浏览器的两个标签页无法分开。','Play both apps. In Full mode, choose the main app, then Add App. Two tabs in one browser cannot be split.'):
        t('用 USB 数据线连接已信任的 iPhone，在「音频 MIDI 设置」启用手机音频。全程保持接线。','Plug in a trusted iPhone with a USB data cable. Enable it in Audio MIDI Setup and leave it plugged in.')],
      [t('接好再播放','Wire and play'),instructions+t('核对「将采集」后再开始。',' Check the capture list before starting.')]
    ];
    all('#guideSteps li').forEach((item,i)=>{
      item.querySelector('h3').textContent=items[i][0];item.querySelector('p').textContent=items[i][1];
    });
    movie(false);
    const nodes=[
      t(['Mac','直播课','直播','足球','电影','雨声','足球','摄影课','电影'],['Mac','Class','Stream','Soccer','Film','Rain','Soccer','Class','Film'])[index],
      t(['iPhone','视频','游戏','篮球','播客','提醒','篮球','短视频','留言'],['iPhone','Clip','Game','Hoops','Podcast','Alerts','Hoops','Clip','Note'])[index]
    ];
    const initial=scene.initial;
    const sides=t(['左耳','右耳'],['Left','Right']);
    map.dataset.mask=String(initial);
    map.setAttribute('aria-label',instructions);
    const paths=full.filter(i=>initial&bit(i)).map(i=>{
      const x=128+(i>>1)*264+(i===1?34:i===2?-34:0);
      const y=128+(i%2)*264+(i===1?-34:i===2?34:0);
      return '<path data-bit="'+i+'" d="M'+x+' 94 C'+x+' 160 '+y+' 132 '+y+' 198" stroke="'+(i<2?'#2066bc':'#00816d')+'" stroke-width="4" fill="none"/>';
    });
    const cards=[...nodes,...sides].map((name,i)=>{
      const bottom=i>1, x=12+i%2*264,y=bottom?198:12;
      const sub=bottom?nodes.filter((_,j)=>initial&bit(j*2+i%2)).join(' + '):
        app?t('Mac 应用','Mac app'):(i?'iPhone · USB':'Mac');
      return '<g transform="translate('+x+' '+y+')"><rect width="232" height="82" rx="13" fill="'+(bottom?'#fff':i?'#e8f5ef':'#eaf1ff')+'" stroke="#d1d1c9"/><text x="116" y="35" font-size="22" font-weight="600">'+name+'</text><text x="116" y="61" font-size="17" fill="#505653">'+sub+'</text></g>';
    });
    map.innerHTML=paths.join('')+cards.join('');
  }
  followLink(true);
  downloadContext();
  showGuide();
  motionButton.hidden=false;
  signal(autoPlay);
  motionButton.onclick=()=>movie(motionButton.getAttribute('aria-pressed')!=='true');
})();
