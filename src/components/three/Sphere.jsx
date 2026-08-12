import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";

// Spins on the Y axis and swaps its material colour while the pointer is over it.
// stopPropagation keeps the hover from also hitting anything behind the sphere.
export default function Sphere({ position, size, color }) {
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
      <meshStandardMaterial color={isHovered ? "lightblue" : color} wireframe />
    </mesh>
  );
}
