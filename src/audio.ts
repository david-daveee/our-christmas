import {giftConfig} from './giftConfig';
class Soundscape {
 ctx?:AudioContext; gain?:GainNode; timer?:number; music?:HTMLAudioElement; volume=.25; fireSource?:AudioBufferSourceNode; fireLoading?:Promise<void>;
 async start(){if(!this.ctx){this.ctx=new AudioContext();this.gain=this.ctx.createGain();this.gain.gain.value=this.volume;this.gain.connect(this.ctx.destination);} await this.ctx.resume();void this.startFire().catch(()=>{});if(giftConfig.music){this.music??=new Audio(giftConfig.music);this.music.loop=true;this.music.volume=this.volume;void this.music.play().catch(()=>{});return;}if(this.timer)return;let i=0;const melody=[72,76,79,76,74,77,81,77,71,74,79,74,72,76,79,84];const play=()=>{this.tone(melody[i++%melody.length],1.8,.12);if(i%4===1)this.tone([48,53,55,48][Math.floor(i/4)%4],3,.1);};play();this.timer=window.setInterval(play,650);}
 startFire():Promise<void>{
  if(this.fireSource)return Promise.resolve();
  if(this.fireLoading)return this.fireLoading;
  if(!this.ctx||!this.gain)return Promise.resolve();
  const ctx=this.ctx,master=this.gain;
  this.fireLoading=(async()=>{
   const response=await fetch(giftConfig.sounds.fire||import.meta.env.BASE_URL+'sounds/fireplace-natural.ogg');
   if(!response.ok)throw new Error('Fire ambience unavailable');
   const original=await ctx.decodeAudioData(await response.arrayBuffer());
   // Blend the last two seconds into the beginning: no click or pause at the loop seam.
   const overlap=Math.min(Math.floor(original.sampleRate*2),Math.floor(original.length/4));
   const length=original.length-overlap,buffer=ctx.createBuffer(original.numberOfChannels,length,original.sampleRate);
   for(let channel=0;channel<original.numberOfChannels;channel++){
    const input=original.getChannelData(channel),output=buffer.getChannelData(channel);
    output.set(input.subarray(0,length));
    for(let i=0;i<overlap;i++){const t=i/(overlap-1),blend=t*t*(3-2*t);output[i]=input[length+i]*(1-blend)+input[i]*blend;}
   }
   const source=ctx.createBufferSource(),low=ctx.createBiquadFilter(),high=ctx.createBiquadFilter(),compressor=ctx.createDynamicsCompressor(),level=ctx.createGain();
   source.buffer=buffer;source.loop=true;
   high.type='highpass';high.frequency.value=90;high.Q.value=.5;
   low.type='lowpass';low.frequency.value=1900;low.Q.value=.5;
   compressor.threshold.value=-26;compressor.knee.value=24;compressor.ratio.value=4;compressor.attack.value=.003;compressor.release.value=.3;
   level.gain.setValueAtTime(0,ctx.currentTime);level.gain.linearRampToValueAtTime(.38,ctx.currentTime+3);
   source.connect(high);high.connect(low);low.connect(compressor);compressor.connect(level);level.connect(master);
   source.start();this.fireSource=source;
  })().finally(()=>{this.fireLoading=undefined;});
  return this.fireLoading;
 }
 setVolume(v:number){this.volume=v;if(this.gain)this.gain.gain.setTargetAtTime(v,this.ctx!.currentTime,.1);if(this.music)this.music.volume=v;}
 tone(note:number,duration=.7,volume=.2){if(!this.ctx||!this.gain)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain(),t=this.ctx.currentTime;o.type='sine';o.frequency.value=440*2**((note-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(this.gain);o.start();o.stop(t+duration);}
 chime(){if(giftConfig.sounds.chime){const a=new Audio(giftConfig.sounds.chime);a.volume=this.volume;void a.play().catch(()=>{});}else [79,84,88].forEach((n,i)=>setTimeout(()=>this.tone(n,1),i*110));}
 fire(){if(this.ctx)void this.ctx.resume().then(()=>this.startFire()).catch(()=>{});}
}
export const sound=new Soundscape();
