import {useMemo,useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';

// Scalloped branch skirts create a full silhouette without external models.
function branches(radius:number,height:number,phase:number){
  const g=new THREE.ConeGeometry(radius,height,64,8,true);
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),a=Math.atan2(z,x),t=(height/2-p.getY(i))/height;
    const ridge=1+Math.sin(a*11+phase)*.065*t+Math.sin(a*23+phase)*.025;
    p.setXYZ(i,x*ridge,p.getY(i)+Math.cos(a*11+phase)*.065*t*t,z*ridge);
  }
  g.computeVertexNormals();return g;
}
export default function ChristmasTree({lights,finale}:{lights:boolean;finale:boolean}){
  const bulbs=useRef<THREE.Group>(null);
  const layers=useMemo(()=>Array.from({length:8},(_,i)=>({y:.78+i*.37,r:1.32-i*.145,h:1.02-i*.055,g:branches(1.32-i*.145,1.02-i*.055,i*.9)})),[]);
  const garland=useMemo(()=>{const points=Array.from({length:241},(_,i)=>{const t=i/240,a=t*Math.PI*10,r=1.31-t*1.12;return new THREE.Vector3(Math.cos(a)*r,.49+t*3.06,Math.sin(a)*r)});return new THREE.CatmullRomCurve3(points)},[]);
  const star=useMemo(()=>{const shape=new THREE.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.12:.29;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?shape.lineTo(x,y):shape.moveTo(x,y)}shape.closePath();return shape},[]);
  useFrame(({clock})=>{bulbs.current?.children.forEach((child,i)=>{const mat=(child as THREE.Mesh).material as THREE.MeshStandardMaterial;const glow=THREE.MathUtils.smoothstep(Math.sin(clock.elapsedTime*2.2+(i%3)*2.1),-.35,.45);mat.emissiveIntensity=lights?.05+glow*(finale?4:3):0;mat.color.set(lights&&glow>.3?'#fff0c9':'#795b30')})});
  return <group>
    <mesh position={[0,.27,0]} castShadow><cylinderGeometry args={[.18,.23,.5,16]}/><meshStandardMaterial color="#70503b"/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.06,0]}><circleGeometry args={[1.48,64]}/><meshStandardMaterial color="#b89b70" roughness={1}/></mesh>
    {layers.map((l,i)=><mesh key={i} position={[0,l.y,0]} geometry={l.g} castShadow receiveShadow><meshStandardMaterial color={['#244d3d','#2d6048','#356a4e'][i%3]} roughness={.87} side={THREE.DoubleSide}/></mesh>)}
    <mesh><tubeGeometry args={[garland,240,.017,5,false]}/><meshStandardMaterial color="#c69b4d" metalness={.7} roughness={.32}/></mesh>
    <group ref={bulbs}>{Array.from({length:110},(_,i)=><mesh key={i} position={garland.getPoint(i/109)}><sphereGeometry args={[i%3===0?.035:.025,8,8]}/><meshStandardMaterial color="#fff0c9" emissive="#ffc65e" toneMapped={false}/></mesh>)}</group>
    {Array.from({length:38},(_,i)=>{const t=(i+.5)/38,y=.59+t*2.78,a=i*2.39996,r=1.30-t*1.10;return <group key={i} position={[Math.cos(a)*r,y,Math.sin(a)*r]}>
      <mesh castShadow><sphereGeometry args={[i%5===0?.115:.085,16,16]}/><meshStandardMaterial color={['#a92f40','#e3b965','#e8dcc0','#883b48'][i%4]} metalness={.65} roughness={.24}/></mesh>
      <mesh position={[0,.092,0]}><cylinderGeometry args={[.024,.028,.035,8]}/><meshStandardMaterial color="#dbb55c" metalness={.8} roughness={.25}/></mesh>
      <mesh position={[0,.12,0]}><torusGeometry args={[.019,.005,5,10]}/><meshStandardMaterial color="#e0ba69"/></mesh>
    </group>})}
    {[0,1,2,3,4,5].map(i=>{const a=i*2.4,r=1.05-i*.13;return <group key={i} position={[Math.cos(a)*r,1+i*.38,Math.sin(a)*r]} rotation={[0,-a+Math.PI/2,0]}>{[-1,1].map(n=><mesh key={n} position={[n*.07,0,0]} scale={[1.2,.65,.35]} rotation={[0,0,n*.5]}><torusGeometry args={[.08,.025,8,20]}/><meshStandardMaterial color="#a43d45" roughness={.6}/></mesh>)}</group>})}
    <group position={[0,3.82,0]} rotation={[0,.6,0]}><mesh castShadow><extrudeGeometry args={[star,{depth:.065,bevelEnabled:true,bevelThickness:.025,bevelSize:.018,bevelSegments:2,steps:1}]}/><meshStandardMaterial color="#ffdf8d" metalness={.65} roughness={.23} emissive="#e8ab39" emissiveIntensity={lights?1.3:0}/></mesh></group>
    {lights&&<pointLight position={[0,2.6,.5]} color="#ffcd79" intensity={finale?5:2.3} distance={4}/>}
  </group>
}
