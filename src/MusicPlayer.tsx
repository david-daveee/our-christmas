import {useEffect,useState} from 'react';
import {Music2,Play,Pause,Flame,Volume2,VolumeX,X} from 'lucide-react';
import {sound} from './audio';
const time=(n:number)=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`;
export default function MusicPlayer(){
 const [open,setOpen]=useState(false),[playing,setPlaying]=useState(false),[position,setPosition]=useState(0),[duration,setDuration]=useState(0),[musicVolume,setMusicVolume]=useState(sound.musicVolume),[fireVolume,setFireVolume]=useState(sound.fireVolume),[fireOn,setFireOn]=useState(sound.fireEnabled),[error,setError]=useState('');
 useEffect(()=>{const tick=()=>{const a=sound.music;if(a){setPlaying(!a.paused);setPosition(a.currentTime);setDuration(Number.isFinite(a.duration)?a.duration:0)}};const id=window.setInterval(tick,400);return()=>clearInterval(id)},[]);
 async function toggleMusic(){try{setError('');if(playing){sound.pauseMusic();setPlaying(false)}else{await sound.playMusic();setPlaying(true)}}catch{setError('Не удалось включить музыку. Попробуй ещё раз.')}}
 async function toggleFire(){try{await sound.setFireEnabled(!fireOn);setFireOn(sound.fireEnabled);setError('')}catch{setFireOn(sound.fireEnabled);setError('Не удалось включить запись камина.')}}
 return <div className="music-player">
 <button className="player-toggle" aria-expanded={open} aria-controls="christmas-player" onClick={()=>setOpen(v=>!v)}><Music2 size={16}/><span>Музыка и камин</span>{playing&&<span className="playing-dot"/>}</button>
 {open&&<section id="christmas-player" className="player-panel" aria-label="Рождественский плеер">
 <div className="player-heading"><span>РОЖДЕСТВЕНСКИЙ ПЛЕЕР</span><button aria-label="Закрыть плеер" onClick={()=>setOpen(false)}><X size={17}/></button></div>
 <div className="player-track"><button className="player-play" aria-label={playing?'Пауза музыки':'Включить музыку'} onClick={toggleMusic}>{playing?<Pause size={21}/>:<Play size={21}/>}</button><div><strong>Тихая ночь</strong><small>Silent Night · фортепиано</small></div></div>
 <input className="player-seek" aria-label="Позиция музыки" type="range" min="0" max={duration||1} step=".1" disabled={!duration} value={position} onChange={e=>{sound.getMusic().currentTime=+e.target.value;setPosition(+e.target.value)}}/>
 <div className="player-time"><span>{time(position)}</span><span>{time(duration)} · повтор</span></div>
 <div className="player-channel"><Music2 size={17}/><label htmlFor="music-volume">Музыка</label><button aria-label={musicVolume?'Заглушить музыку':'Вернуть громкость музыки'} onClick={()=>{const v=musicVolume?0:.5;setMusicVolume(v);sound.setMusicVolume(v)}}>{musicVolume?<Volume2 size={16}/>:<VolumeX size={16}/>}</button><input id="music-volume" aria-label="Громкость музыки" type="range" min="0" max="1" step=".01" value={musicVolume} onChange={e=>{setMusicVolume(+e.target.value);sound.setMusicVolume(+e.target.value)}}/></div>
 <div className="player-channel"><Flame size={17}/><label htmlFor="fire-volume">Камин</label><button aria-label={fireOn?'Выключить камин':'Включить камин'} aria-pressed={fireOn} onClick={toggleFire}>{fireOn?<Volume2 size={16}/>:<VolumeX size={16}/>}</button><input id="fire-volume" aria-label="Громкость камина" type="range" min="0" max="1" step=".01" value={fireVolume} onChange={e=>{setFireVolume(+e.target.value);sound.setFireVolume(+e.target.value)}}/></div>
 <p className="player-hint">Нижний ползунок — общая громкость.</p>
 <a className="player-credit" href="./music/CREDITS.txt" target="_blank" rel="noreferrer">Kevin MacLeod · CC BY 3.0</a>
 {error&&<p className="player-error" role="status">{error}</p>}
 </section>}
 </div>
}
