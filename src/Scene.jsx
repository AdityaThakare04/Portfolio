import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
function World() {
  const g = useRef(),
    s = useRef();
  const pts = useMemo(
    () => Float32Array.from({ length: 2400 }, () => (Math.random() - 0.5) * 16),
    [],
  );
  useFrame(({ pointer, clock }, d) => {
    g.current.rotation.y += d * 0.03;
    g.current.rotation.x += (pointer.y * 0.2 - g.current.rotation.x) * 0.03;
    s.current.rotation.x += d * 0.2;
    s.current.rotation.y += d * 0.15;
    s.current.position.y = Math.sin(clock.elapsedTime) * 0.25;
    s.current.position.x = 2.8 + pointer.x * 0.4;
  });
  return (
    <>
      <group ref={g}>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={pts}
              count={800}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial size={0.035} color="#a78bfa" />
        </points>
      </group>
      <mesh ref={s}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial
          wireframe
          color="#6366f1"
          transparent
          opacity={0.45}
        />
      </mesh>
    </>
  );
}
export default () => (
  <Canvas
    className="!absolute inset-0"
    camera={{ position: [0, 0, 6] }}
    dpr={[1, 1.5]}
    eventSource={document.body}
    eventPrefix="client"
  >
    <World />
  </Canvas>
);
