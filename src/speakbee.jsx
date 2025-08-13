import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles, Float, Environment } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Mic, Waves, Database, Shield, Zap } from "lucide-react";

// ====== 3D CONTENT ======
function Robot() {
  const group = useRef();
  const [hover, setHover] = useState(false);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.25;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.1;
  });

  return (
    <group ref={group} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
      {/* Head */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <boxGeometry args={[0.8, 0.6, 0.6]} />
        <meshStandardMaterial metalness={0.6} roughness={0.2} color={hover ? "#8ab4ff" : "#a3b8ff"} />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.22, 1.1, 0.31]}>
        <boxGeometry args={[0.18, 0.12, 0.06]} />
        <meshStandardMaterial emissive="#66ccff" emissiveIntensity={2} color="#111826" />
      </mesh>
      <mesh position={[0.22, 1.1, 0.31]}>
        <boxGeometry args={[0.18, 0.12, 0.06]} />
        <meshStandardMaterial emissive="#66ccff" emissiveIntensity={2} color="#111826" />
      </mesh>
      {/* Antenna */}
      <mesh position={[0, 1.45, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.6, 16]} />
        <meshStandardMaterial color="#c7d2fe" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.8, 0]}>
        <icosahedronGeometry args={[0.08, 0]} />
        <meshStandardMaterial emissive="#88ddff" emissiveIntensity={3} color="#1e293b" />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[1.1, 1.1, 0.7]} />
        <meshStandardMaterial color="#94a3ff" metalness={0.7} roughness={0.25} />
      </mesh>
      {/* Chest light */}
      <mesh position={[0, 0.45, 0.36]}>
        <circleGeometry args={[0.18, 32]} />
        <meshStandardMaterial emissive="#7cf3ff" emissiveIntensity={2.5} color="#0f172a" />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.8, 0.4, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.9, 20]} />
        <meshStandardMaterial color="#b4c3ff" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.8, 0.4, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.9, 20]} />
        <meshStandardMaterial color="#b4c3ff" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.3, -0.75, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.9, 20]} />
        <meshStandardMaterial color="#c7d2fe" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0.3, -0.75, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.9, 20]} />
        <meshStandardMaterial color="#c7d2fe" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* Halo ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.6, 0]}>
        <torusGeometry args={[1.4, 0.02, 16, 120]} />
        <meshStandardMaterial emissive="#70c0ff" emissiveIntensity={1.5} color="#0ea5e9" />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#0b1020"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 2]} intensity={1.2} castShadow />
      <Float speed={2} rotationIntensity={0.7} floatIntensity={0.6}>
        <Robot />
      </Float>
      <Sparkles count={250} scale={[20, 10, 10]} size={2} speed={0.6} noise={1} />
      <Environment preset="city" />
      <OrbitControls enablePan={false} minDistance={2.2} maxDistance={6} autoRotate autoRotateSpeed={0.7} />
      <EffectComposer>
        <Bloom intensity={1.1} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
        <Vignette eskil={false} offset={0.2} darkness={0.8} />
      </EffectComposer>
    </>
  );
}

const Section = ({ id, kicker, title, subtitle, children, icon: Icon, imageSrc, imageAlt }) => {
  const normalizeSrc = (src) => {
    if (!src) return "/images/placeholder-feature.svg";
    if (/^(https?:)?\/\//.test(src) || src.startsWith("/assets/") || src.startsWith("data:") || src.startsWith("blob:")) return src;
    if (src.startsWith("public/")) return "/" + src.slice(7);
    if (src.startsWith("/")) return src;
    return "/" + src; // e.g. "identify.png" -> "/identify.png"
  };
  const resolvedSrc = normalizeSrc(imageSrc);

  return (
    <section id={id} className="snap-start min-h-screen w-full relative flex items-center justify-center p-6 md:p-12">
      <div className="max-w-6xl w-full grid md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-6 space-y-4">
          <div className="text-xs tracking-widest uppercase text-sky-300/80">{kicker}</div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
            {title}
          </motion.h2>
          <p className="text-slate-300/90 text-base md:text-lg">{subtitle}</p>
          <div className="pt-2">{children}</div>
        </div>
        <div className="md:col-span-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl backdrop-blur">
            <div className="flex items-center gap-3 mb-4">
              {Icon && <Icon className="w-6 h-6 text-sky-300" />}
              <span className="text-slate-200 font-medium">{kicker}</span>
            </div>
            <div className="h-40 md:h-56 w-full rounded-xl overflow-hidden border border-white/10 flex items-center justify-center bg-black/20">
              <img
                src={resolvedSrc}
                alt={imageAlt || "Feature visual"}
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = "/images/placeholder-feature.svg"; }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function SpeakBeeLanding() {
  // Configurable link for the external app/website. Set VITE_APP_URL in a .env file to override.
  const APP_URL = (import.meta?.env?.VITE_APP_URL) ?? "https://your-website.com";
  return (
    <div className="bg-[#0b1020] text-white h-screen w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar">
  {/* 3D robot will render in the hero right column */}

      {/* HERO */}
      <section className="snap-start min-h-screen relative flex items-center">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-6">
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-4xl md:text-6xl font-black leading-tight">
              SpeakBee — Your Real‑Time <span className="text-sky-300">Voice AI</span>
            </motion.h1>
            <p className="text-slate-300/90 text-lg md:text-xl max-w-2xl">
              Voice identification, transcription, diarization, and secure storage — all in one system.
              Cloud‑powered for real‑time scale and reliability.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#features" className="px-5 py-3 rounded-2xl bg-sky-500/90 hover:bg-sky-400 transition shadow-lg shadow-sky-500/20 flex items-center gap-2">
                Explore Features <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#demo" className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition">Watch Demo</a>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-6 text-slate-300/80">
              {[
                { k: "<10ms", v: "Wake word" },
                { k: "98.7%", v: "Speaker match" },
                { k: "99.9%", v: "Uptime" },
              ].map((m) => (
                <div key={m.v} className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold text-white">{m.k}</div>
                  <div className="text-xs tracking-wide uppercase">{m.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="relative h-[320px] sm:h-[380px] md:h-[520px] rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
              <Canvas shadows gl={{ antialias: true, alpha: true }} camera={{ position: [0, 1.4, 4.4], fov: 55 }}>
                <Scene />
              </Canvas>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <div id="features">
  <Section
  id="voice-id"
  kicker="Voice Identification"
  title="Know who is speaking, instantly."
  subtitle={`Embeddings + clustering enable robust speaker recognition across environments.
  Works with tiny samples (3s) and adapts automatically.`}
  icon={Cpu}
  imageSrc="/images/identify.png" // file at: public/images/identify.png
  imageAlt="Enrolled speaker vs audio input visualization"
>
          <ul className="text-slate-300/90 space-y-2 list-disc list-inside">
            <li>Speaker enrollment with short mono WAV or live mic</li>
            <li>Cosine-similarity matching, threshold tuning</li>
            <li>Real‑time updates to enrolled profiles</li>
          </ul>
        </Section>

  <Section id="transcribe" kicker="Transcription" title="Streaming ASR you can trust." subtitle="Low-latency token streaming with timestamped words for precise edits and captions." icon={Mic} imageSrc="/images/voice.png" imageAlt="Transcription visualization">
          <div className="grid grid-cols-2 gap-3">
            {["Streaming tokens", "Punctuation & casing", "Multilingual", "Noise resilience"].map((t) => (
              <div key={t} className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm">{t}</div>
            ))}
          </div>
        </Section>

    <Section id="diarize" kicker="Diarization" title="Separate every voice, perfectly." subtitle="Online diarization merges segments as they appear, with cross-talk detection and channel-aware models." icon={Waves} imageSrc="/images/der.png" imageAlt="Diarization visualization">
          <p className="text-slate-300/90">Automatic speaker turns with millisecond accuracy, visualized in your dashboard.
          </p>
        </Section>

  <Section id="storage" kicker="Storage" title="Own your data, end to end." subtitle="Encrypted, queryable, and cloud‑friendly. Export to S3/MinIO when you choose." icon={Database} imageSrc="/images/data.png" imageAlt="Secure storage visualization">
          <div className="grid grid-cols-3 gap-3 text-sm text-slate-300/90">
            <div className="rounded-xl overflow-hidden border border-white/10">
              <img src="/images/placeholder-chunk.svg" alt="Chunked audio store" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10">
              <img src="/images/placeholder-vector.svg" alt="Vector index" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10">
              <img src="/images/placeholder-transcript.svg" alt="Immutable transcripts" className="w-full h-full object-cover" />
            </div>
          </div>
        </Section>

    <Section id="cloud" kicker="Cloud‑Powered" title="No limits. No hassle." subtitle="Processing in the cloud: ASR, embeddings, diarization, and synthesis at scale." icon={Shield} imageSrc="/images/last.png" imageAlt="Cloud processing visualization">
          <div className="flex gap-3">
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10">Auto scaling</div>
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10">GPU acceleration</div>
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10">Model hot‑swap</div>
          </div>
        </Section>
      </div>

      {/* DEMO / CTA */}
      <section id="demo" className="snap-start min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <h3 className="text-3xl md:text-5xl font-extrabold">See it in action</h3>
            <p className="text-slate-300/90 md:text-lg">Press &ldquo;Connect&rdquo; in your app and hold the mic. Our 3D assistant rotates with your cursor — just click and drag. Responses are generated in the cloud.
            </p>
            <div className="flex gap-3 pt-2">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-2xl bg-emerald-500/90 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/20 flex items-center gap-2">
                Start App <Zap className="w-4 h-4" />
              </a>
              <a href="#" className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition">Read Docs</a>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="aspect-video rounded-xl overflow-hidden border border-white/10 bg-black/40 flex items-center justify-center text-slate-300">
                <img src="/images/placeholder-video.svg" alt="Live demo" className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-slate-400 mt-3">Hook this card to your local demo route or an embedded video.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="snap-end py-10 border-t border-white/10 bg-gradient-to-b from-transparent to-black/20">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-slate-400 text-sm">© {new Date().getFullYear()} SpeakBee. Built for private, real‑time voice AI.</div>
          <div className="flex items-center gap-4 text-slate-300/80 text-sm">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#demo" className="hover:text-white">Demo</a>
            <a href="#" className="hover:text-white">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ====== TAILWIND helpers for no visible scrollbar ======
const styles = `
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

if (typeof document !== "undefined") {
  const id = "speakbee-inline-styles";
  if (!document.getElementById(id)) {
    const s = document.createElement("style");
    s.id = id; s.innerHTML = styles; document.head.appendChild(s);
  }
}
