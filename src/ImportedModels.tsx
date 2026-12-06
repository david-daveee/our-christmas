import {useMemo,useRef} from 'react';
import {useGLTF} from '@react-three/drei';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
const path=(name:string)=>`${import.meta.env.BASE_URL}models/${name}-original.glb`;

export function OriginalGift({opened=false,index=0,reveal=false}:{opened?:boolean;index?:number;reveal?:boolean}){
  const {scene}=useGLTF(path('gift'));
  const model=useMemo(()=>{const clone=scene.clone(true);clone.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=true;o.receiveShadow=true;const m=(o.material as THREE.MeshStandardMaterial).clone();m.color.set('#ffffff');m.onBeforeCompile=shader=>{shader.uniforms.giftTint={value:new THREE.Color(['#a76d67','#738477','#7c9295','#a28a91','#bca078'][index%5])};shader.fragmentShader='uniform vec3 giftTint;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
float redPaper = smoothstep(0.025, 0.10, diffuseColor.r - diffuseColor.g * 2.0) * smoothstep(0.02, 0.08, diffuseColor.r - diffuseColor.b * 1.6);
vec3 coloredPaper = giftTint * (0.48 + diffuseColor.r * 0.8);
diffuseColor.rgb = mix(diffuseColor.rgb, coloredPaper, redPaper);`)};m.customProgramCacheKey=()=>`gift-color-${index}`;o.material=m;}});return clone},[scene,index]);
  const lid=useMemo(()=>model.getObjectByName('GiftLid'),[model]);const time=useRef(0);
  useFrame((_,dt)=>{time.current+=dt;if(!lid)return;const slide=reveal?THREE.MathUtils.smoothstep(time.current,.65,2):opened?1:0;lid.position.x=THREE.MathUtils.damp(lid.position.x,slide*.32,7,dt);lid.position.z=THREE.MathUtils.damp(lid.position.z,slide*-.12,7,dt);lid.position.y=THREE.MathUtils.damp(lid.position.y,slide*.012,7,dt);lid.rotation.y=THREE.MathUtils.damp(lid.rotation.y,slide*.08,7,dt)});
  return <primitive object={model}/>;
}

export function OriginalFire(){
  const {scene}=useGLTF(path('campfire'));const light=useRef<THREE.PointLight>(null);
  const {model,flameMap}=useMemo(()=>{const model=scene.clone(true);let flameMap:THREE.Texture|undefined;model.traverse(o=>{if(!(o instanceof THREE.Mesh))return;o.castShadow=!o.name.includes('Flame');o.receiveShadow=true;if(o.name==='FireFlame'){const original=o.material as THREE.MeshStandardMaterial;flameMap=original.map!.clone();flameMap.needsUpdate=true;flameMap.wrapS=flameMap.wrapT=THREE.RepeatWrapping;o.material=new THREE.MeshBasicMaterial({map:flameMap,color:'#ffc580',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});} });return {model,flameMap}},[scene]);
  useFrame(({clock})=>{const t=clock.elapsedTime,frame=Math.floor(t*24)%64;if(flameMap)flameMap.offset.set((frame%8)/8,Math.floor(frame/8)/8);if(light.current)light.current.intensity=4.2+Math.sin(t*7)*.65+Math.sin(t*13)*.3});
  return <group><primitive object={model}/><pointLight ref={light} position={[0,.46,.03]} color="#ff9b43" intensity={4.2} distance={4} decay={2}/></group>;
}

export function OriginalCandles(){
  const {scene}=useGLTF(path('candles'));
  const {model,flames}=useMemo(()=>{const model=scene.clone(true),flames:THREE.Mesh[]=[];model.traverse(o=>{if(!(o instanceof THREE.Mesh))return;if(o.name.startsWith('Flame')){const m=o.material as THREE.MeshStandardMaterial;o.material=new THREE.MeshBasicMaterial({map:m.emissiveMap||m.map,alphaMap:m.alphaMap,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,color:'#ffe3a6'});flames.push(o);}else{o.castShadow=true;o.receiveShadow=true}});return {model,flames}},[scene]);
  useFrame(({clock})=>{flames.forEach((o,i)=>{(o.material as THREE.MeshBasicMaterial).opacity=.8+Math.sin(clock.elapsedTime*5+i*2)*.13})});
  return <primitive object={model}/>;
}

function StaticModel({name}:{name:string}){const {scene}=useGLTF(path(name));const model=useMemo(()=>{const m=scene.clone(true);m.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=true;o.receiveShadow=true}});return m},[scene]);return <primitive object={model}/>}
export function OriginalChocolate(){return <StaticModel name="chocolate"/>}
export function OriginalStocking(){return <StaticModel name="stocking"/>}
