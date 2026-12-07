import {giftConfig} from './giftConfig';
export const musicTracks=[
 {title:'Тихая ночь',subtitle:'Silent Night · фортепиано',file:'silent-night.mp3'},
 {title:'Рождественские колокольчики',subtitle:'Jingle Bells · спокойная версия',file:'jingle-bells.mp3'},
 {title:'Счастливого Рождества',subtitle:'We Wish You a Merry Christmas',file:'we-wish-you.mp3'}
];
class Soundscape {
 trackIndex=0; musicError='';
 ctx?:AudioContext; gain?:GainNode; music?:HTMLAudioElement; volume=.25; musicVolume=.5; fireVolume=1; fireEnabled=true; fireAudio?:HTMLAudioElement;
 async start(){
  if(!this.ctx){this.ctx=new AudioContext();this.gain=this.ctx.createGain();this.gain.gain.value=this.volume;this.gain.connect(this.ctx.destination);}
  await this.ctx.resume();
  await this.startFire();

 }
 async startFire(){
  if(!this.fireEnabled)return;
  if(!this.fireAudio){
   this.fireAudio=new Audio(giftConfig.sounds.fire||import.meta.env.BASE_URL+'sounds/fireplace-natural.ogg?v=original-2');
   this.fireAudio.loop=true;this.fireAudio.volume=this.volume*this.fireVolume;
  }
  // Play the original file directly, just like the source page's audio player.
  // No filters, compression, generated noise, resampling, or overlapping copies.
  if(this.fireAudio.paused)await this.fireAudio.play();
 }
 trackUrl(){return this.trackIndex===0&&giftConfig.music?giftConfig.music:import.meta.env.BASE_URL+'music/'+musicTracks[this.trackIndex].file;}
 getMusic(){if(!this.music){this.music=new Audio(this.trackUrl());this.music.loop=false;this.music.volume=this.volume*this.musicVolume;this.music.onended=()=>{void this.selectTrack(this.trackIndex+1,true).catch(()=>{this.musicError='Не удалось включить следующую композицию.'})};}return this.music;}
 async selectTrack(index:number,play=!!this.music&&!this.music.paused){this.trackIndex=((index%musicTracks.length)+musicTracks.length)%musicTracks.length;this.musicError='';const audio=this.getMusic();audio.pause();audio.src=this.trackUrl();audio.load();if(play)await audio.play();}
 async playMusic(){await this.start();await this.getMusic().play();}
 pauseMusic(){this.music?.pause();}
 setMusicVolume(v:number){this.musicVolume=v;if(this.music)this.music.volume=this.volume*v;}
 setFireVolume(v:number){this.fireVolume=v;if(this.fireAudio)this.fireAudio.volume=this.volume*v;}
 async setFireEnabled(enabled:boolean){this.fireEnabled=enabled;if(enabled)await this.startFire();else this.fireAudio?.pause();}
 setVolume(v:number){this.volume=v;if(this.gain)this.gain.gain.setTargetAtTime(v,this.ctx!.currentTime,.1);if(this.music)this.music.volume=v*this.musicVolume;if(this.fireAudio)this.fireAudio.volume=v*this.fireVolume;}
 tone(note:number,duration=.7,volume=.2){if(!this.ctx||!this.gain)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain(),t=this.ctx.currentTime;o.type='sine';o.frequency.value=440*2**((note-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(this.gain);o.start();o.stop(t+duration);}
 chime(){if(giftConfig.sounds.chime){const a=new Audio(giftConfig.sounds.chime);a.volume=this.volume;void a.play().catch(()=>{});}else [79,84,88].forEach((n,i)=>setTimeout(()=>this.tone(n,1),i*110));}
 fire(){void this.startFire().catch(()=>{});}
}
export const sound=new Soundscape();
