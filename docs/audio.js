/* Two independent mono sources, four virtual cables. No device capture. */
(() => {
  'use strict';
  function build(ctx, buffers, gains, routes) {
    const merger = ctx.createChannelMerger(2);
    const lanes = [], sources = [], meters = [];
    const frame = new Float32Array(2048);
    const fade = .027;
    let running = false, finished = false;
    const bounded = x => Number.isFinite(x) ? Math.max(0, Math.min(1, x)) : 0;
    buffers.forEach((buffer, i) => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      sources.push(src);
      // Each tap is upstream of both its gain and its two destination switches.
      const tap = ctx.createAnalyser();
      tap.fftSize = frame.length;
      src.connect(tap);
      meters.push(tap);
      for (let ear = 0; ear < 2; ear++) {
        const node = ctx.createGain();
        node.channelCountMode = 'explicit';
        node.channelCount = 1;
        node.gain.value = 0;
        tap.connect(node);
        node.connect(merger, 0, ear);
        lanes.push({param:node.gain, from:0, to:0, at:0});
      }
    });
    // Linear interpolation is also safe when the user moves a slider mid-ramp.
    function move(lane, next, now) {
      if (lane.to === next) return;
      const current = lane.from + (lane.to - lane.from) * bounded((now - lane.at) / fade);
      lane.param.cancelScheduledValues(now);
      lane.param.linearRampToValueAtTime(current, now);
      lane.param.linearRampToValueAtTime(next, now + fade);
      Object.assign(lane, {from:current, to:next, at:now});
    }
    function set(nextGains, mask) {
      gains = nextGains; routes = mask;
      if (!running || finished) return;
      const now = ctx.currentTime;
      // Headroom is fixed even when both sources feed the same side.
      lanes.forEach((lane,i) => move(lane, mask & (1 << i) ? bounded(gains[i >> 1]) * .36 : 0, now));
    }
    return {
      start() {
        if (running || finished) return;
        merger.connect(ctx.destination);
        const now = ctx.currentTime;
        sources.forEach(s => s.start(now));
        running = true;
        set(gains, routes);
      },
      set,
      meter() {
        if (!running || finished) return [0,0];
        return meters.map(tap => {
          tap.getFloatTimeDomainData(frame);
          let energy = 0;
          for (let i=0; i<frame.length; i++) energy += frame[i]*frame[i];
          return Math.sqrt(energy/frame.length);
        });
      },
      stop() {
        if (finished || !running) return;
        finished = true;
        const now = ctx.currentTime;
        lanes.forEach(l => move(l,0,now));
        sources.forEach(s => s.stop(now + fade + .005));
      }
    };
  }
  // Use both a long-term level and a peak ceiling. Sparse cues must stay quiet
  // even if most of their loop is silent.
  function normalize(lane, target, limit) {
    let energy = 0, peak = 0;
    for (let j=0; j<lane.length; j++) {
      const v = lane[j];
      energy += v*v;
      peak = Math.max(peak,Math.abs(v));
    }
    if (!peak) return;
    const scale = Math.min(limit/peak, target/Math.sqrt(energy/lane.length));
    for (let j=0; j<lane.length; j++) lane[j]*=scale;
  }
  // Procedural sound effects. Aperiodic, inharmonic glass strikes and filtered surf.
  // Make the buffers only on request. Wrap the tails around the loop boundary.
  function seaside(ctx) {
    const rate = 24000, n = 12 * rate;
    const buffers = [0,1].map(() => ctx.createBuffer(1,n,rate));
    const [chimes, waves] = buffers.map(b => b.getChannelData(0));
    let seed = 8742;
    const random = () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296);
    const tau = 2 * Math.PI;
    for (let at=.025; at<11.75; at+=.2+random()*.74) {
      const start = Math.floor(rate*at);
      const amp = .6+random()*.4;
      const hz = 670 + random()*620;
      const k = tau*hz/rate;
      for (let j=0; j<rate*2; j++) {
        const t = j/rate, a = k*j;
        const env = Math.min(1,t*120) * Math.exp(-3.4*t) * Math.min(1, 20*(2-t));
        chimes[(start+j)%n] += amp*env*(Math.sin(a)+.36*Math.sin(a*1.013)
          +.28*Math.sin(a*2.67)+.08*Math.sin(a*4.16));
      }
    }
    let low = 0, high = 0, air = 0;
    for (let j=-2048; j<n; j++) {
      const t = tau*j/n, x = random()*2-1;
      low += .12*(x-low);
      high += .022*(low-high);
      air += .61*(x-air);
      const surge = .58+.24*Math.sin(3*t)+.11*Math.cos(2*t)+.06*Math.sin(7*t);
      const s = (low-high)*surge + (air-low)*surge*surge*.24;
      const i = (n+j)%n, cross = Math.max(0,(i+2048-n)/2048);
      waves[i] = j<0 ? cross*s : waves[i]+(1-cross)*s;
    }
    normalize(chimes, .105, .80);
    normalize(waves, .135, .80);
    return buffers;
  }
  function samples(ctx, scene = 0) {
    if (!Number.isInteger(scene) || scene<1 || scene>5) return seaside(ctx);
    const rate = 24000, duration = 12, n = duration*rate;
    const buffers = [0,1].map(() => ctx.createBuffer(1,n,rate));
    const [a,b] = buffers.map(buffer => buffer.getChannelData(0));
    const tau = 2*Math.PI;
    let seed = 5413*scene;
    const rand = () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296);
    const noise = () => 2*rand()-1;
    // Narrower bands resonate longer. Every sound has its own filter state.
    function band(hz,q) {
      const w = tau*hz/rate, k = Math.sin(w)/(2*q);
      const g = k/(1+k), c = 2*Math.cos(w)/(1+k), d = (1-k)/(1+k);
      let x1=0,x2=0,y1=0,y2=0;
      return x => {
        const y = g*(x-x2)+c*y1-d*y2;
        x2=x1; x1=x; y2=y1; y1=y;
        return y;
      };
    }
    // Crossfade the preroll of continuous textures into the end of the loop.
    function bed(out,signal) {
      const overlap = 2400;
      for (let i=-overlap;i<n;i++) {
        const s = signal(tau*i/n,noise());
        if (i<0) out[i+n]=(1+i/overlap)*s;
        else out[i]+=Math.min(1,(n-i)/overlap)*s;
      }
    }
    // Soft edges, including on tails that spill into the next loop.
    function add(out,at,seconds,level,signal,rise=.005,fall=.015) {
      const start=Math.round(rate*at), count=Math.round(seconds*rate);
      for (let j=0;j<count;j++) {
        const t=j/rate, edge=Math.min(1,t/rise,(count-j-1)/(rate*fall));
        out[(start+j)%n]+=level*edge*signal(t,j/count);
      }
    }
    function knock(out,at,hz,level,decay) {
      const click=band(hz*3,1.4);
      add(out,at,decay*5,level,t=>{
        const phase=tau*hz*(t+.0018*(1-Math.exp(-t*190)));
        return Math.exp(-t/decay)*(Math.sin(phase)+.33*Math.sin(2.48*phase)
          +.5*click(noise())*Math.exp(-t*80));
      },.002);
    }
    function stadium(cheering) {
      const body=band(510,1.7), vowel=band(960,2.7), air=band(1950,1);
      bed(a,(p,x)=>(body(x)+.69*vowel(x)+.28*air(x))*
        (.72+.25*Math.sin(3*p)+.12*Math.cos(5*p)));
      if (!cheering) return;
      // Individual voices swell and slide up at slightly different speeds.
      for(let at=0;at<duration;at+=.14+rand()*.21) {
        const pitch=185+rand()*180, glide=.12+rand()*.47;
        add(a,at,.48+rand()*.95,.075+rand()*.07,(t,u)=>{
          const phase=tau*pitch*(t-glide*.08*(1-Math.exp(-12*t)))+.55*Math.sin(34*t);
          const s=Math.sin(phase);
          return Math.sin(Math.PI*u)*(.35*s+.8*Math.sin(2*phase)+s*(3-4*s*s));
        });
      }
    }
    let targets;
    if (scene===1) {
      // Short strokes with a grainy drag and the faint knock of chalk landing.
      for(let at=.018;at<duration;) {
        const len=.10+.21*rand(), grain=band(1470+650*rand(),1.8);
        const scrape=band(710+390*rand(),3), speed=55+100*rand();
        knock(a,at,570+160*rand(),.20,.019);
        add(a,at+.01,len,.78+.22*rand(),(t,u)=>{
          const x=noise();
          return (.43+.48*Math.sin(Math.PI*u)+.16*Math.sin(speed*t))*
            (grain(x)+.68*scrape(x));
        },.019,.033);
        at+=len+.035+.05*rand()+(rand()<.25 ? .27 : 0);
      }
      // Pairs of chirps with curved upward and downward sweeps.
      for(let at=.02;at<duration;at+=.83+rand()*.63) {
        const base=1400+rand()*460;
        for(let i=0;i<2;i++) {
          let phase=0;
          add(b,at+i*.24,.13+rand()*.08,i ? .67 : 1,(t,u)=>{
            const arc=Math.sin(Math.PI*u);
            phase+=tau*(base+530*arc+(i?-400:310)*u+44*Math.sin(119*t))/rate;
            return arc*(Math.sin(phase)+.088*Math.sin(2*phase));
          });
        }
      }
      targets=[.096,.074];
    } else if (scene===2) {
      stadium(true);
      // Heel, sole, then a brief scuff. Alternate the weight of each step.
      let foot=1;
      for(let at=.02;at<duration;at+=.33+rand()*.13) {
        const grit=band(820+300*rand(),.9), ground=band(197,1.25);
        const level=.81+.09*foot+.1*rand();
        knock(b,at,110+foot*8,.28*level,.036);
        add(b,at,.26,level,t=>{
          const x=noise();
          return ground(x)*Math.exp(-9*t)*3.3 +
            grit(x)*(.2+.51*Math.exp(-Math.abs(t-.087)*33))*Math.exp(-6*t);
        },.008);
        foot=-foot;
      }
      targets=[.109,.094];
    } else if (scene===3) {
      stadium(false);
      // A referee's pea whistle, softened by distance and a short reflection.
      for(let at=.024;at<duration;at+=2.1+rand()*1.65) {
        const hz=1650+rand()*190, len=.27+rand()*.22;
        const whistle=(t,u)=>{
          const phase=tau*hz*(t+.003*Math.exp(-t*45)-.008*u*u*u);
          return (.77+.19*Math.sin(152*t))*(Math.sin(phase)+.36*Math.sin(phase*1.038));
        };
        add(a,at,len,.48,whistle,.022,.064);
        add(a,at+.077,len,.092,whistle,.035,.084);
      }
      // Ball cavity, rubber against the floor, echo, hand on the rebound.
      for(let at=.024;at<duration;) {
        const len=.32+rand()*.28, hz=158+rand()*12, rubber=band(760,1.1);
        knock(b,at,hz,.73,.054);
        knock(b,at+.062,hz,.127,.055);
        add(b,at,.115,1.36,t=>rubber(noise())*Math.exp(-33*t),.002);
        knock(b,at+len*.5,255,.149,.031);
        at+=len;
      }
      targets=[.092,.098];
    } else if (scene===4) {
      // Rolling carriage with paired rail joints.
      const motor=band(104,1.3), rail=band(420,.83), hiss=band(1710,.9);
      bed(a,(p,x)=>(motor(x)*1.8+rail(x)*.42+hiss(x)*.12)*(.88+.12*Math.sin(3*p)));
      for(let at=.02;at<duration;at+=.6) {
        for(const offset of [0,.14]) {
          const clack=band(460,2.1);
          add(a,at+offset,.19,.99,t=>clack(noise())*Math.exp(-17*t),.004);
          knock(a,at+offset,125+rand()*25,offset ? .21 : .31,.044);
        }
      }
      // Fire: shifting low roar, fine fizz, and clusters of embers.
      const flame=band(190,.69), ash=band(1100,.85);
      bed(b,(p,x)=>(flame(x)+.115*ash(x))*(.7+.21*Math.sin(7*p)+.08*Math.sin(35*p)));
      for(let at=.026;at<duration;at+=.049+rand()*.15) {
        const crackle=band(780+rand()*2230,1.83);
        add(b,at,.11,.22+.98*rand(),t=>crackle(noise())*Math.exp(-67*t),.0015);
      }
      targets=[.116,.108];
    } else {
      const mist=band(2200,.81), splash=band(720,.82);
      bed(a,(p,x)=>(mist(x)*.44+splash(x)*.73)*(.75+.09*Math.cos(3*p)));
      for(let at=.022;at<duration;at+=.023+.074*rand()) {
        const hz=610+rand()*1250;
        add(a,at,.075,.12+.27*rand(),t=>Math.sin(tau*hz*t*(1+2.8*t))*Math.exp(-68*t),.002);
      }
      // Damped, hollow double taps. Vary the gap between notifications.
      for(let at=.026;at<duration;at+=1.38+rand()*.61) {
        knock(b,at,493,.75,.044);
        knock(b,at+.16,493,.57,.042);
      }
      targets=[.103,.073];
    }
    normalize(a, targets[0], .72);
    normalize(b, targets[1], .72);
    return buffers;
  }
  window.DuoSound = Object.freeze({build, samples});
})();
