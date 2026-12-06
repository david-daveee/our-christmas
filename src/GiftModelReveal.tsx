import {Suspense} from 'react';
import {Canvas} from '@react-three/fiber';
import {OriginalGift} from './ImportedModels';
export default function GiftModelReveal({index}:{index:number}){return <Canvas dpr={[1,1.5]} camera={{position:[1.6,1.25,2.7],fov:36}} gl={{alpha:true,antialias:true}}><ambientLight intensity={1.6}/><directionalLight position={[2,4,3]} intensity={3} color="#ffe5b4"/><directionalLight position={[-3,2,-1]} intensity={2} color="#e3ebff"/><Suspense fallback={null}><group position={[0,-.45,0]}><OriginalGift index={index} reveal/></group></Suspense></Canvas>}
