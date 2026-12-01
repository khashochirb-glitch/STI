import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Shape } from "three";
import type { Group } from "three";

const bodyShape = new Shape();
bodyShape.moveTo(-2.25, 0.44);
bodyShape.lineTo(-2.17, 0.72);
bodyShape.lineTo(-1.55, 0.79);
bodyShape.lineTo(-0.94, 0.94);
bodyShape.lineTo(-0.56, 1.27);
bodyShape.lineTo(-0.26, 1.34);
bodyShape.lineTo(0.43, 1.31);
bodyShape.lineTo(0.93, 0.83);
bodyShape.lineTo(1.53, 0.73);
bodyShape.lineTo(2.16, 0.64);
bodyShape.lineTo(2.24, 0.45);
bodyShape.lineTo(2.08, 0.34);
bodyShape.lineTo(-2.07, 0.34);
bodyShape.closePath();

const cabinShape = new Shape();
cabinShape.moveTo(-0.91, 0.88);
cabinShape.lineTo(-0.49, 1.22);
cabinShape.lineTo(-0.24, 1.26);
cabinShape.lineTo(0.39, 1.24);
cabinShape.lineTo(0.78, 0.86);
cabinShape.closePath();

function Wheel({ position }: { position: readonly [number, number, number] }) {
  const wheel = useRef<Group>(null);

  useFrame((_, delta) => {
    if (wheel.current) wheel.current.rotation.y -= delta * 0.18;
  });

  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <group ref={wheel}>
        <mesh castShadow>
          <cylinderGeometry args={[0.37, 0.37, 0.2, 40]} />
          <meshStandardMaterial color="#111315" metalness={0.45} roughness={0.5} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.2, 0.2, 0.21, 8]} />
          <meshStandardMaterial color="#adb4b5" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.108, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.012, 24]} />
          <meshStandardMaterial color="#272b2c" metalness={0.8} roughness={0.28} />
        </mesh>
      </group>
    </group>
  );
}

function Car() {
  const car = useRef<Group>(null);
  const wheels = [
    [-1.34, 0.39, 0.49],
    [1.32, 0.39, 0.49],
    [-1.34, 0.39, -0.49],
    [1.32, 0.39, -0.49],
  ] as const;

  useFrame(({ clock }) => {
    if (car.current) {
      car.current.rotation.y = -0.35 + Math.sin(clock.elapsedTime * 0.18) * 0.08;
      car.current.position.y = Math.sin(clock.elapsedTime * 0.7) * 0.045;
      car.current.rotation.x = Math.sin(clock.elapsedTime * 0.22) * 0.012;
    }
  });

  return (
    <group ref={car} rotation={[0, -0.35, 0]} position={[0, -0.15, 0]}>
      <mesh castShadow receiveShadow position={[0, 0, -0.64]}>
        <extrudeGeometry args={[bodyShape, { depth: 1.28, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.06, bevelThickness: 0.05 }]} />
        <meshPhysicalMaterial color="#9bddd0" metalness={0.72} roughness={0.22} clearcoat={1} />
      </mesh>
      <mesh castShadow position={[0, 0, -0.43]}>
        <extrudeGeometry args={[cabinShape, { depth: 0.86, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.025, bevelThickness: 0.025 }]} />
        <meshPhysicalMaterial color="#16272a" metalness={0.48} roughness={0.17} clearcoat={1} />
      </mesh>
      <mesh position={[1.95, 0.73, 0]}>
        <boxGeometry args={[0.08, 0.055, 1.34]} />
        <meshBasicMaterial color="#e0fff3" />
      </mesh>
      <mesh position={[-2.08, 0.67, 0]}>
        <boxGeometry args={[0.06, 0.055, 1.31]} />
        <meshBasicMaterial color="#ff4863" />
      </mesh>
      <mesh position={[0, 0.31, 0]}>
        <boxGeometry args={[3.5, 0.13, 1.24]} />
        <meshStandardMaterial color="#121719" metalness={0.4} roughness={0.4} />
      </mesh>
      {wheels.map((position, index) => (
        <Wheel key={index} position={position} />
      ))}
    </group>
  );
}

export default function VehicleScene() {
  return (
    <Canvas
      camera={{ position: [5.4, 2.45, 6.7], fov: 34 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      shadows
    >
      <ambientLight intensity={1.3} />
      <directionalLight position={[4, 6, 4]} intensity={3} castShadow />
      <pointLight position={[-4, 2, -3]} intensity={18} color="#56e6ce" />
      <pointLight position={[4, 0.5, -2]} intensity={10} color="#ff805f" />
      <Car />
    </Canvas>
  );
}
