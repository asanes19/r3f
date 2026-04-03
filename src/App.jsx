import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, MeshWobbleMaterial, OrbitControls, useHelper } from "@react-three/drei";
import { useRef, useState } from "react";
import "./App.css";
import { DirectionalLightHelper } from "three";
import CarModal from "./car-modal";

function Cube({ position, size, color }) {
  const ref = useRef();
  useFrame((_, delta) => (ref.current.rotation.y += delta));

  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} wireframe  />
    </mesh>
  );
}

function Sphere({ position, size, color }) {
  const ref = useRef();
  const [isHovered, setIsHovered] = useState(false);

  useFrame((_, delta) => (ref.current.rotation.y += delta));

  return (
    <mesh
      ref={ref}
      position={position}
      onPointerEnter={(e) => (e.stopPropagation(), setIsHovered(true))}
      onPointerLeave={() => setIsHovered(false)}
    >
      <sphereGeometry args={size} />
      <meshStandardMaterial
        color={isHovered ? "lightblue" : color}
        wireframe
      />
    </mesh>
  );
}

function TorusKnot({ position, size, color }) {

  return (
    <mesh position={position}>
      <torusKnotGeometry args={size} />
      <MeshWobbleMaterial factor={2} />
    </mesh>
  );
}


function SceneContent({ children }) {
  const directionalLightRef = useRef();

  useHelper(directionalLightRef, DirectionalLightHelper, 0.1, "white");

  return (
    <>
      <directionalLight
        ref={directionalLightRef}
        position={[2, 2, 2]}
      />
      {/* <ambientLight intensity={0.5} /> */}
      {children}
    </>
  );
}


function Scene({ children }) {
  return (
    <div className="relative w-[100%] h-[100%] bg-black">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <SceneContent>{children}</SceneContent>
        <OrbitControls enableDamping />
      </Canvas>
    </div>
  );
}

export default function App() {
  return (
    <>
      <h1 className="text-white text-center font-medium pt-4 text-4xl">React Three Fiber, drei, and Leva Playground</h1>
        <div className="flex items-center justify-center h-screen gap-8">
      <Scene>
        <Sphere position={[0, 0, 0]} size={[1, 20, 20]} color="orange" />
      </Scene>

      <Scene>
       <CarModal />
      </Scene>

      <Scene>
        <TorusKnot
          position={[0, 0, 0]}
          size={[0.7, 0.1, 100, 16]}
          color="red"
        />
      </Scene>
    </div>
    </>

  );
}
