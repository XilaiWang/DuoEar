/* Two independent mono sources, four virtual cables. No device capture. */
(() => {
  'use strict';
  function build(ctx, buffers, gains, routes) {
    const merger = ctx.createChannelMerger(2);
    const lanes = [], sources = [];
    const fade = .027;
    let running = false, finished = false;
    const bounded = x => Number.isFinite(x) ? Math.max(0, Math.min(1, x)) : 0;
    buffers.forEach((buffer, i) => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      sources.push(src);
      for (let ear = 0; ear < 2; ear++) {
        const node = ctx.createGain();
        node.channelCountMode = 'explicit';
        node.channelCount = 1;
        node.gain.value = 0;
        src.connect(node);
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
      stop() {
        if (finished || !running) return;
        finished = true;
        const now = ctx.currentTime;
        lanes.forEach(l => move(l,0,now));
        sources.forEach(s => s.stop(now + fade + .005));
      }
    };
  }
  // Procedural sound effects. Aperiodic, inharmonic glass strikes and filtered surf.
  // Make the buffers only on request. Wrap the tails around the loop boundary.
  function samples(ctx) {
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
    for (const lane of [chimes, waves]) {
      let energy = 0, peak = 0;
      for (const v of lane) { energy+=v*v; peak=Math.max(peak,Math.abs(v)); }
      const scale = Math.min(.80/peak, (lane === chimes ? .105 : .135)/Math.sqrt(energy/n));
      for (let j=0; j<n; j++) lane[j]*=scale;
    }
    return buffers;
  }
  window.DuoSound = Object.freeze({build, samples});
})();
