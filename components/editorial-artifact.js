"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, MathUtils } from "three";

function useWheelTexture(colors) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;

    const context = canvas.getContext("2d");

    if (!context) {
      return null;
    }

    const gradient = context.createConicGradient(-Math.PI / 2, 512, 512);

    colors.forEach((color, index) => {
      gradient.addColorStop(index / colors.length, color);
    });
    gradient.addColorStop(1, colors[0]);

    context.fillStyle = gradient;
    context.fillRect(0, 0, 1024, 1024);

    const radial = context.createRadialGradient(512, 512, 40, 512, 512, 512);
    radial.addColorStop(0, "rgba(255,255,255,0.34)");
    radial.addColorStop(0.55, "rgba(255,255,255,0)");
    radial.addColorStop(1, "rgba(0,0,0,0.36)");
    context.fillStyle = radial;
    context.fillRect(0, 0, 1024, 1024);

    const nextTexture = new CanvasTexture(canvas);
    nextTexture.needsUpdate = true;
    return nextTexture;
  }, [colors]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  return texture;
}

function LiquidBlob({
  color,
  secondaryColor,
  scrollVelocityRef,
  isActive,
  position = [0, 0, 0],
  scale = 1,
  distort = 0.42,
  speed = 1.6,
  wheelTexture = null
}) {
  const meshRef = useRef(null);
  const materialRef = useRef(null);

  useFrame((state, delta) => {
    if (!meshRef.current || !materialRef.current) {
      return;
    }

    const energy = Math.min(scrollVelocityRef.current / 1800, 1.05);
    const pulse = (Math.sin(state.clock.elapsedTime * 0.65) + 1) / 2;
    const targetScale = scale + (isActive ? 0.14 : 0.02) + energy * 0.14 + pulse * 0.02;
    const nextScale = MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.08);
    const speedBoost = 1 + energy * 0.6 + (isActive ? 0.12 : 0);

    meshRef.current.scale.setScalar(nextScale);
    meshRef.current.rotation.x += delta * 0.08 * speedBoost;
    meshRef.current.rotation.y += delta * 0.14 * speed * speedBoost;
    meshRef.current.rotation.z += delta * 0.05 * speedBoost;

    materialRef.current.distort = MathUtils.lerp(
      materialRef.current.distort,
      distort + energy * 0.16 + (isActive ? 0.08 : 0),
      0.08
    );
    materialRef.current.speed = MathUtils.lerp(
      materialRef.current.speed,
      speed + energy * 0.9,
      0.08
    );
    materialRef.current.emissiveIntensity = MathUtils.lerp(
      materialRef.current.emissiveIntensity,
      0.38 + energy * 0.28 + (isActive ? 0.18 : 0),
      0.08
    );
  });

  return (
    <Float speed={1.1} rotationIntensity={0.2} floatIntensity={0.25}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[1.55, 96, 96]} />
        <MeshDistortMaterial
          ref={materialRef}
          color={color}
          emissive={secondaryColor ?? color}
          roughness={0.12}
          metalness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.16}
          distort={distort}
          speed={speed}
          map={wheelTexture ?? undefined}
        />
      </mesh>
    </Float>
  );
}

function ArtifactScene({
  type,
  activeColor,
  sectionColor,
  scrollVelocityRef,
  palette,
  isActive
}) {
  const wheelTexture = useWheelTexture(palette);

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} color={activeColor} />
      <pointLight position={[-4, -1, 3]} intensity={18} color={sectionColor} />
      <pointLight position={[0, 2, 6]} intensity={14} color="#ffffff" />

      {type === "wheel" ? (
        <>
          <LiquidBlob
            color="#ffffff"
            secondaryColor={activeColor}
            scrollVelocityRef={scrollVelocityRef}
            isActive={isActive}
            scale={1.24}
            distort={0.34}
            speed={1.1}
            wheelTexture={wheelTexture}
          />
          <LiquidBlob
            color={activeColor}
            secondaryColor={sectionColor}
            scrollVelocityRef={scrollVelocityRef}
            isActive={isActive}
            position={[1.6, -1.2, -0.7]}
            scale={0.42}
            distort={0.5}
            speed={1.8}
          />
        </>
      ) : null}

      {type === "silk" ? (
        <>
          <LiquidBlob
            color={sectionColor}
            secondaryColor={activeColor}
            scrollVelocityRef={scrollVelocityRef}
            isActive={isActive}
            position={[-0.8, 0.4, 0]}
            scale={1.16}
            distort={0.56}
            speed={1.9}
          />
          <LiquidBlob
            color="#d5e6ff"
            secondaryColor={sectionColor}
            scrollVelocityRef={scrollVelocityRef}
            isActive={isActive}
            position={[1.5, -1.1, -1]}
            scale={0.46}
            distort={0.46}
            speed={1.3}
          />
        </>
      ) : null}

      {type === "monolith" ? (
        <>
          <LiquidBlob
            color={activeColor}
            secondaryColor="#ffffff"
            scrollVelocityRef={scrollVelocityRef}
            isActive={isActive}
            position={[0.4, 0.2, 0]}
            scale={1.2}
            distort={0.5}
            speed={1.45}
          />
          <LiquidBlob
            color="#0f1116"
            secondaryColor={activeColor}
            scrollVelocityRef={scrollVelocityRef}
            isActive={isActive}
            position={[-1.4, -1.2, -1.2]}
            scale={0.38}
            distort={0.34}
            speed={0.95}
          />
        </>
      ) : null}
    </>
  );
}

export function EditorialArtifact(props) {
  return (
    <div className="relative h-full w-full">
      <div
        className="absolute inset-[12%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--active-color) 22%, transparent), transparent 68%)"
        }}
      />
      <Canvas
        className="h-full w-full"
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 5.8], fov: 32 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ArtifactScene {...props} />
      </Canvas>
    </div>
  );
}
