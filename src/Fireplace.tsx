import {RoundedBox} from '@react-three/drei';
import {OriginalFire} from './ImportedModels';
function Stone({position,size,color,roughness=.8,metalness=0}:any){return <RoundedBox position={position} args={size} radius={.025} smoothness={2} castShadow receiveShadow><meshStandardMaterial color={color} roughness={roughness} metalness={metalness}/></RoundedBox>}
export function Fireplace(){return <group>
  <Stone position={[0,.12,.05]} size={[2.8,.22,1.42]} color="#9e8064"/>
  {[-1.02,1.02].map(x=><group key={x}>
    <Stone position={[x,1.06,-.03]} size={[.38,1.72,1.12]} color="#b99b7b"/>
    <Stone position={[x,.31,.02]} size={[.48,.18,1.23]} color="#c7a987"/>
    <Stone position={[x,1.78,.02]} size={[.48,.18,1.23]} color="#cfb18c"/>
  </group>)}
  <Stone position={[0,1.86,-.03]} size={[2.43,.24,1.12]} color="#b99b7b"/>
  <Stone position={[0,2.03,.04]} size={[2.75,.18,1.35]} color="#dfc49d"/>
  <Stone position={[0,1,-.58]} size={[1.68,1.56,.12]} color="#30251f"/>
  <Stone position={[0,.26,-.04]} size={[1.7,.08,1.05]} color="#403029" roughness={.38}/>
  {[-.82,.82].map(x=><Stone key={x} position={[x,1,-.05]} size={[.055,1.45,1]} color="#684431" roughness={.5}/>)}
  {Array.from({length:7},(_,row)=>Array.from({length:4},(_,col)=>{
    const w=.395,x=-.62+col*.415+(row%2?.09:0);
    return <Stone key={`${row}-${col}`} position={[Math.min(x,.64),.37+row*.195,-.495]} size={[w,.177,.055]} color={row%3===0?'#754b35':'#61432f'} roughness={.52}/>;
  }))}
  {[-.78,.78].map(x=><group key={x}>{Array.from({length:7},(_,row)=><Stone key={row} position={[x,.37+row*.195,-.04]} size={[.045,.177,.88]} color={row%2?'#6c4835':'#79503a'} roughness={.48}/>)}</group>)}
  <group position={[0,.31,.02]} scale={[1.75,1.3,1.1]}><OriginalFire/></group>
</group>}
export function CandleStand({radius=.34}:{radius?:number}){return <group>
  <mesh position={[0,.025,0]} castShadow receiveShadow><cylinderGeometry args={[radius*.72,radius*.85,.05,40]}/><meshStandardMaterial color="#97713d" metalness={.72} roughness={.3}/></mesh>
  <mesh position={[0,.07,0]} castShadow><cylinderGeometry args={[radius*.25,radius*.37,.07,28]}/><meshStandardMaterial color="#c19c59" metalness={.75} roughness={.25}/></mesh>
  <mesh position={[0,.12,0]} castShadow receiveShadow><cylinderGeometry args={[radius,radius*.84,.045,48]}/><meshStandardMaterial color="#b18b4a" metalness={.72} roughness={.27}/></mesh>
  <mesh position={[0,.145,0]} rotation={[Math.PI/2,0,0]} castShadow><torusGeometry args={[radius-.015,.018,8,48]}/><meshStandardMaterial color="#e0be78" metalness={.78} roughness={.22}/></mesh>
</group>}
