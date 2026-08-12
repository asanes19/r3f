import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

// Practice component: the first thing I built here. Kept for reference even
// though App currently renders the sphere, the car and the torus knot instead.
// useFrame runs every frame and `delta` keeps the spin framerate-independent.
export default function Cube({ position, size, color }) {
  const ref = useRef();

  useFrame((_, delta) => (ref.current.rotation.y += delta));

  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  );
}
