import { useGLTF } from "@react-three/drei";

// Loads space_car.glb from /public and drops the loaded scene graph straight
// into the canvas with <primitive>. useGLTF suspends until the file is ready.
export default function CarModel({ position, scale = 1 }) {
  const { scene } = useGLTF("/space_car.glb");

  return <primitive object={scene} position={position} scale={scale} />;
}
