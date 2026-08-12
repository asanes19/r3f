import { MeshWobbleMaterial } from "@react-three/drei";

// The wobble is driven entirely by MeshWobbleMaterial, so this mesh needs no
// useFrame of its own. `factor` controls how strongly the geometry distorts.
export default function TorusKnot({ position, size }) {
  return (
    <mesh position={position}>
      <torusKnotGeometry args={size} />
      <MeshWobbleMaterial factor={2} />
    </mesh>
  );
}
