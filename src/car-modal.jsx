import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

function CarModal({ position, scale = 1 }) {
  const { scene } = useGLTF("/space_car.glb");
  const ref = useRef();
  
  // Optional: Add rotation animation
  // useFrame((_, delta) => {
  //   if (ref.current) {
  //     ref.current.rotation.y += delta * 0.5;
  //   }
  // });
  
  return (
    <primitive 
      ref={ref}
      object={scene}    
      position={position} 
      scale={scale}
    />
  );
}

export default CarModal
