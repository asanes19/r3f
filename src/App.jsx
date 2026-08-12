import "./App.css";
import Scene from "./components/three/Scene";
import Sphere from "./components/three/Sphere";
import CarModel from "./components/three/CarModel";
import TorusKnot from "./components/three/TorusKnot";

export default function App() {
  return (
    <>
      <h1 className="text-white text-center font-medium pt-4 text-4xl">React Three Fiber, drei, and Leva Playground</h1>
      <div className="flex items-center justify-center h-screen gap-8">
        <Scene>
          <Sphere position={[0, 0, 0]} size={[1, 20, 20]} color="orange" />
        </Scene>

        <Scene>
          <CarModel />
        </Scene>

        <Scene>
          <TorusKnot position={[0, 0, 0]} size={[0.7, 0.1, 100, 16]} />
        </Scene>
      </div>
    </>
  );
}
