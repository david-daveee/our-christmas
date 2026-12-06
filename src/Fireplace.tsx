import {RoundedBox} from '@react-three/drei';
import {useMemo,useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {OriginalFire} from './ImportedModels';
function Stone({position,size,color,roughness=.8,metalness=0}:any){return <RoundedBox position={position} args={size} radius={.025} smoothness={2} castShadow receiveShadow><meshStandardMaterial color={color} roughness={roughness} metalness={metalness}/></RoundedBox>}
function ArchStone({index}:{index:number}){
  const shape=useMemo(()=>{const s=new THREE.Shape(),a=index*Math.PI/11+.012,b=(index+1)*Math.PI/11-.012;
    s.moveTo(Math.cos(a)*.82,Math.sin(a)*.48);s.lineTo(Math.cos(a)*1.08,Math.sin(a)*.72);
    for(let j=1;j<=6;j++){const t=a+(b-a)*j/6;s.lineTo(Math.cos(t)*1.08,Math.sin(t)*.72)}
    s.lineTo(Math.cos(b)*.82,Math.sin(b)*.48);
    for(let j=1;j<=6;j++){const t=b-(b-a)*j/6;s.lineTo(Math.cos(t)*.82,Math.sin(t)*.48)}s.closePath();return s},[index]);
  return <mesh position={[0,1.16,.36]} castShadow receiveShadow><extrudeGeometry args={[shape,{depth:.24,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,steps:1}]}/><meshStandardMaterial color={['#c9b69a','#d7c4a7','#c2ad90'][index%3]} roughness={.82}/></mesh>
}
function HearthGlow(){const ref=useRef<THREE.PointLight>(null);useFrame(({clock})=>{if(ref.current)ref.current.intensity=1.8+Math.sin(clock.elapsedTime*6.3)*.35+Math.sin(clock.elapsedTime*11)*.18});return <pointLight ref={ref} position={[0,.65,.35]} color="#ffab58" distance={2.5} decay={2}/>}
export function Fireplace(){return <group>
  {/* A stepped slate hearth and carved limestone surround. */}
  <Stone position={[0,.07,.18]} size={[2.85,.14,1.62]} color="#48443c" roughness={.55}/>
  <Stone position={[0,.17,.16]} size={[2.68,.07,1.49]} color="#73695a" roughness={.48}/>
  <Stone position={[0,1.08,-.43]} size={[2.28,1.75,.3]} color="#b7a58c"/>
  <Stone position={[0,1,-.23]} size={[1.66,1.55,.09]} color="#292724"/>
  <Stone position={[0,.26,.1]} size={[1.7,.1,1.06]} color="#39352e" roughness={.5}/>
  {[-1,1].map(side=><group key={side}>
    <Stone position={[side*.97,.74,.12]} size={[.3,1.08,.96]} color="#c3af91"/>
    <Stone position={[side*1.03,.3,.15]} size={[.49,.18,1.04]} color="#d1bea0"/>
    <Stone position={[side*1.03,.42,.19]} size={[.4,.065,1.02]} color="#ae9676"/>
    <Stone position={[side*.99,1.14,.16]} size={[.43,.12,1.03]} color="#d8c5a7"/>
    <Stone position={[side*1.04,.78,.62]} size={[.17,.58,.055]} color="#d3bea0"/>
    <Stone position={[side*1.04,.78,.66]} size={[.055,.47,.02]} color="#b8a080"/>
    <Stone position={[side*.81,.75,.04]} size={[.07,1.01,.85]} color="#514438"/>
    {Array.from({length:5},(_,row)=>Array.from({length:3},(_,col)=><Stone key={`${row}-${col}`} position={[side*.767,.39+row*.21,-.15+col*.27]} size={[.045,.194,.25]} color={['#66503d','#75604b','#594738'][(row+col)%3]} roughness={.7}/>))}
  </group>)}
  {Array.from({length:7},(_,row)=>Array.from({length:5},(_,col)=><Stone key={`${row}-${col}`} position={[-.65+col*.325,.38+row*.204,-.168]} size={[.305,.187,.055]} color={['#675140','#78604a','#584738'][(row*3+col)%3]} roughness={.68}/>))}
  {Array.from({length:11},(_,i)=><ArchStone key={i} index={i}/>)}
  <Stone position={[0,1.9,.1]} size={[2.4,.1,1.04]} color="#a58a65"/>
  <Stone position={[0,1.985,.13]} size={[2.64,.09,1.22]} color="#6e4931" roughness={.5}/>
  <Stone position={[0,2.07,.15]} size={[2.82,.08,1.34]} color="#946b46" roughness={.42}/>
  <Stone position={[0,2.02,.79]} size={[2.6,.035,.025]} color="#c19b64" roughness={.4}/>
  <group position={[0,.32,.07]} scale={[1.55,1.15,.9]}><OriginalFire/></group>
  <HearthGlow/>
  {/* Low iron firedogs with small brass finials frame the logs. */}
  {[-.57,.57].map(x=><group key={x}>
    <Stone position={[x,.36,.48]} size={[.08,.12,.38]} color="#282b28" metalness={.65}/>
    <Stone position={[x,.49,.6]} size={[.045,.3,.045]} color="#34332a" metalness={.7}/>
    <mesh position={[x,.66,.6]} castShadow><sphereGeometry args={[.045,12,12]}/><meshStandardMaterial color="#aa8850" metalness={.75} roughness={.32}/></mesh>
  </group>)}
</group>}
export function CandleStand({radius=.34}:{radius?:number}){return <group>
  <mesh position={[0,.025,0]} castShadow receiveShadow><cylinderGeometry args={[radius*.72,radius*.85,.05,40]}/><meshStandardMaterial color="#97713d" metalness={.72} roughness={.3}/></mesh>
  <mesh position={[0,.07,0]} castShadow><cylinderGeometry args={[radius*.25,radius*.37,.07,28]}/><meshStandardMaterial color="#c19c59" metalness={.75} roughness={.25}/></mesh>
  <mesh position={[0,.12,0]} castShadow receiveShadow><cylinderGeometry args={[radius,radius*.84,.045,48]}/><meshStandardMaterial color="#b18b4a" metalness={.72} roughness={.27}/></mesh>
  <mesh position={[0,.145,0]} rotation={[Math.PI/2,0,0]} castShadow><torusGeometry args={[radius-.015,.018,8,48]}/><meshStandardMaterial color="#e0be78" metalness={.78} roughness={.22}/></mesh>
</group>}

