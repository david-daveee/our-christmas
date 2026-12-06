import {useEffect,useRef,lazy,Suspense} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {giftConfig} from './giftConfig';

const GiftModelReveal=lazy(()=>import('./GiftModelReveal'));
export default function GiftReveal({gift,onComplete,useModel=true}:{gift:number;onComplete:()=>void;useModel?:boolean}){
  const reduced=useReducedMotion(),done=useRef(false),button=useRef<HTMLButtonElement>(null),complete=useRef(onComplete);
  complete.current=onComplete;
  function finish(){if(done.current)return;done.current=true;complete.current()}
  useEffect(()=>{button.current?.focus();const timer=window.setTimeout(finish,reduced?450:3000);const key=(e:KeyboardEvent)=>{if(e.key==='Escape')finish();if(e.key==='Tab'){e.preventDefault();button.current?.focus()}};window.addEventListener('keydown',key);return()=>{clearTimeout(timer);window.removeEventListener('keydown',key)}},[]);
  return <motion.div className={`unwrap-overlay wrap-${gift}`} role="dialog" aria-modal="true" aria-label={`Открываем подарок: ${giftConfig.gifts[gift]}`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <div className="unwrap-halo"/>
    <div className="unwrap-copy"><div className="eyebrow">НЕМНОГО ВОЛШЕБСТВА. ТОЛЬКО ДЛЯ ТЕБЯ.</div><h2>{giftConfig.gifts[gift]}</h2></div>
    <div className="unwrap-stage" aria-hidden="true">
      <div className="gift-rays"/>
      {Array.from({length:30},(_,i)=><span className="unwrap-spark" key={i} style={{'--x':`${Math.sin(i*2.4)*(110+i%5*22)}px`,'--y':`${-90-i%7*35}px`,'--delay':`${1.05+i%6*.07}s`,'--turn':`${i*39}deg`} as React.CSSProperties}>{i%3===0?'✦':'·'}</span>)}
      {useModel?<div className="unwrap-model"><Suspense fallback={<span className="model-loading">✦</span>}><GiftModelReveal index={gift}/></Suspense></div>:<div className="unwrap-box"><div className="gift-face gift-front"/><div className="gift-face gift-back"/><div className="gift-face gift-left"/><div className="gift-face gift-right"/><div className="gift-inside"/><div className="gift-ribbon-front"/><div className="gift-ribbon-side"/>
        <div className="unwrap-lid"><div className="lid-top"/><div className="lid-front"/><div className="lid-side"/><div className="lid-ribbon"/><div className="gift-bow"><i/><i/><b/></div></div>
      </div>}<div className="unwrap-heart">♡</div>
    </div>
    <p className="unwrap-caption">Внутри — частичка моего сердца</p>
    <button ref={button} className="unwrap-skip" onClick={finish}>Открыть сейчас</button>
  </motion.div>
}

