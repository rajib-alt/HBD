const listener = (() => {
  let session;
  function stop(){
    const s = session;
    session = null;
    if(!s) return;
    clearTimeout(s.timer);
    cancelAnimationFrame(s.frame);
    s.stream?.getTracks().forEach(track=>track.stop());
    s.context?.close().catch(()=>{});
  }
  async function start(report, success){
    stop();
    const s = session = {};
    const cfg = gift.blow;
    function fail(key){
      if(session !== s) return;
      stop();
      report(key);
    }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if(!isSecureContext || !navigator.mediaDevices?.getUserMedia || !Audio) return fail('unavailable');
    try {
      report('waiting');
      s.timer=setTimeout(()=>fail('timeout'),cfg.timeoutMs);
      const ctx=s.context=new Audio();
      const ready=ctx.resume();
      const request=navigator.mediaDevices.getUserMedia({audio:{
        echoCancellation:false, noiseSuppression:false, autoGainControl:false
      }}).then(stream=>{
        if(session!==s) return stream.getTracks().forEach(t=>t.stop());
        s.stream=stream;
        stream.getTracks().forEach(t=>t.onended=()=>fail('unavailable'));
      });
      await Promise.all([ready,request]);
      if(session!==s) return;
      const analyser=ctx.createAnalyser();
      analyser.fftSize=2048;
      ctx.createMediaStreamSource(s.stream).connect(analyser);
      const data=new Uint8Array(analyser.fftSize);
      const startTime=performance.now(), levels=[];
      let threshold, since, last;
      report('quiet');
      function sample(now){
        if(session!==s) return;
        try {
          analyser.getByteTimeDomainData(data);
          let sum=0;
          for(const n of data) sum+=((n-128)/128)**2;
          const rms=Math.sqrt(sum/data.length);
          if(now-startTime<cfg.baselineMs || !levels.length) levels.push(rms);
          else {
            if(!threshold){
              levels.sort((a,b)=>a-b);
              threshold=Math.max(cfg.floor,levels[Math.floor(levels.length/2)]*cfg.multiplier);
              report('listen');
            }
            if(rms<threshold || now-last>150) since=null;
            else if(!since) since=now;
            else if(now-since>=cfg.sustainMs){
              stop();
              return success();
            }
            last=now;
          }
          s.frame=requestAnimationFrame(sample);
        } catch { fail('unavailable'); }
      }
      s.frame=requestAnimationFrame(sample);
    } catch(e){fail(e.name==='NotAllowedError'?'denied':'unavailable');}
  }
  return {start,stop};
})();
