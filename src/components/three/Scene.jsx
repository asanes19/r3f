import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

// Reusable wrapper around a single R3F canvas: it owns the camera, the light
// and the orbit controls, so each practice object only has to describe itself.
export default function Scene({ children }) {
  return (
    <div className="relative w-[100%] h-[100%] bg-black">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <directionalLight position={[2, 2, 2]} />
        {children}
        <OrbitControls enableDamping />
      </Canvas>
    </div>
  );
}
