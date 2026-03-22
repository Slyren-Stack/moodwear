"use client";

import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion
} from "framer-motion";
import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { AestheticWheel } from "@/components/aesthetic-wheel";
import {
  aesthetics as wheelAesthetics,
  getAestheticByAngle,
  getAngleFromPoint
} from "@/components/aesthetic-data";

const Silk = dynamic(() => import("@/components/Silk"), { ssr: false });

const AXES = [
  {
    key: "energy",
    step: "01",
    title: "The Energy Axis",
    prompt:
      "Do you want your presence to move like a held breath, or hit the room like a live wire?",
    leftLabel: "Calm / Grounded",
    rightLabel: "High-Octane / Bold",
    leftMood: "Grounded",
    rightMood: "Voltage",
    gradient:
      "linear-gradient(90deg, #143463 0%, #1f5a50 35%, #ff7a18 72%, #ffe761 100%)",
    halo:
      "radial-gradient(circle at 20% 50%, rgba(20, 52, 99, 0.35), transparent 50%), radial-gradient(circle at 86% 44%, rgba(255, 174, 52, 0.32), transparent 46%)"
  },
  {
    key: "intent",
    step: "02",
    title: "The Intent Axis",
    prompt:
      "Are you dressing to watch the room quietly, or to let the room orbit you?",
    leftLabel: "Introspective / Observer",
    rightLabel: "Commanding / Center of Attention",
    leftMood: "Observer",
    rightMood: "Magnetism",
    gradient:
      "linear-gradient(90deg, #4b3a58 0%, #72607f 38%, #c2a15a 76%, #f5f2ea 100%)",
    halo:
      "radial-gradient(circle at 14% 50%, rgba(73, 55, 93, 0.34), transparent 48%), radial-gradient(circle at 84% 42%, rgba(230, 208, 158, 0.28), transparent 44%)"
  },
  {
    key: "structure",
    step: "03",
    title: "The Structure Axis",
    prompt:
      "Should the look feel instinctive and undone, or cut with a precise, architectural edge?",
    leftLabel: "Raw / Deconstructed",
    rightLabel: "Polished / Architectural",
    leftMood: "Instinct",
    rightMood: "Precision",
    gradient:
      "linear-gradient(90deg, #5b4335 0%, #8b6850 28%, #8d8579 52%, #efefef 80%, #101010 100%)",
    halo:
      "radial-gradient(circle at 18% 46%, rgba(126, 91, 63, 0.34), transparent 46%), radial-gradient(circle at 86% 48%, rgba(240, 240, 240, 0.18), transparent 42%)"
  }
];

const ARCHETYPES = {
  streetwear: {
    id: "streetwear",
    name: "Streetwear / Subversive",
    description:
      "You’re dressing for impact, friction, and visible pulse. Nothing feels overly resolved. The thrill is in the edge.",
    backgroundStart: "#080808",
    backgroundMid: "#171717",
    backgroundEnd: "#0f1112",
    text: "#f5f2ea",
    muted: "rgba(245, 242, 234, 0.72)",
    subtle: "rgba(245, 242, 234, 0.42)",
    surface: "rgba(255, 255, 255, 0.05)",
    line: "rgba(190, 255, 83, 0.22)",
    accent: "#befe53",
    accentSoft: "#ff8b2f",
    glow: "rgba(190, 255, 83, 0.16)",
    displayFont: "\"Manrope\", var(--font-geist-sans), sans-serif",
    bodyFont: "\"Manrope\", var(--font-geist-sans), sans-serif",
    mode: "dark"
  },
  darkAcademia: {
    id: "darkAcademia",
    name: "Dark Academia / Classy Femme",
    description:
      "You want your look to read like a slow-burning sentence: intimate, composed, and rich with private symbolism.",
    backgroundStart: "#1a090d",
    backgroundMid: "#3a0f17",
    backgroundEnd: "#090909",
    text: "#efe7dc",
    muted: "rgba(239, 231, 220, 0.72)",
    subtle: "rgba(239, 231, 220, 0.42)",
    surface: "rgba(255, 248, 239, 0.05)",
    line: "rgba(194, 158, 92, 0.24)",
    accent: "#d0b07a",
    accentSoft: "#8c2432",
    glow: "rgba(143, 37, 52, 0.22)",
    displayFont: "\"Cormorant Garamond\", serif",
    bodyFont: "\"Cormorant Garamond\", serif",
    mode: "dark"
  },
  zen: {
    id: "zen",
    name: "Zen / Minimalist",
    description:
      "Your instinct is edited, breathable, and exact. The mood is quiet, but never anonymous. It stays with people after you’ve left.",
    backgroundStart: "#f5eee3",
    backgroundMid: "#ece4d8",
    backgroundEnd: "#dcd4c7",
    text: "#1f1c18",
    muted: "rgba(31, 28, 24, 0.66)",
    subtle: "rgba(31, 28, 24, 0.4)",
    surface: "rgba(255, 255, 255, 0.55)",
    line: "rgba(109, 108, 80, 0.18)",
    accent: "#7d7a61",
    accentSoft: "#9f8d6d",
    glow: "rgba(157, 140, 109, 0.14)",
    displayFont: "var(--font-geist-sans), \"Geist\", sans-serif",
    bodyFont: "var(--font-geist-sans), \"Geist\", sans-serif",
    mode: "light"
  },
  avant: {
    id: "avant",
    name: "Avant-Garde",
    description:
      "You want polish with force. The silhouette is intentional, the energy is confrontational, and every detail feels chosen on purpose.",
    backgroundStart: "#f7f7f4",
    backgroundMid: "#c7c8cb",
    backgroundEnd: "#ffffff",
    text: "#101010",
    muted: "rgba(16, 16, 16, 0.74)",
    subtle: "rgba(16, 16, 16, 0.42)",
    surface: "rgba(255, 255, 255, 0.58)",
    line: "rgba(171, 25, 25, 0.22)",
    accent: "#c21717",
    accentSoft: "#5a5a5a",
    glow: "rgba(194, 23, 23, 0.12)",
    displayFont: "\"Manrope\", var(--font-geist-sans), sans-serif",
    bodyFont: "var(--font-geist-sans), \"Geist\", sans-serif",
    mode: "light"
  }
};

const MOOD_CONTEXT = createContext(null);

function clamp(value) {
  return Math.min(100, Math.max(0, value));
}

function normalize(value) {
  return clamp(value) / 100;
}

function calculateArchetype(values) {
  const energy = normalize(values.energy);
  const intent = normalize(values.intent);
  const structure = normalize(values.structure);

  const scores = {
    streetwear:
      energy * 0.5 + (1 - structure) * 0.35 + intent * 0.15,
    darkAcademia:
      (1 - energy) * 0.24 + (1 - intent) * 0.36 + structure * 0.4,
    zen:
      (1 - energy) * 0.4 + (1 - intent) * 0.24 + structure * 0.36,
    avant:
      energy * 0.35 + intent * 0.38 + structure * 0.27
  };

  const dominantId = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];

  return {
    ...ARCHETYPES[dominantId],
    score: scores[dominantId],
    scores
  };
}

function describeValue(axisKey, value) {
  const ratio = clamp(value);

  if (axisKey === "energy") {
    if (ratio < 24) return "Soft static";
    if (ratio < 48) return "Low burn";
    if (ratio < 72) return "Charged ease";
    return "After-dark voltage";
  }

  if (axisKey === "intent") {
    if (ratio < 24) return "Private orbit";
    if (ratio < 48) return "Measured gaze";
    if (ratio < 72) return "Visible gravity";
    return "Center-stage pull";
  }

  if (ratio < 24) return "Unfinished instinct";
  if (ratio < 48) return "Loose tension";
  if (ratio < 72) return "Intentional form";
  return "Architectural cut";
}

function buildPsychologicalRead(values, archetype) {
  const energyRead = describeValue("energy", values.energy).toLowerCase();
  const intentRead = describeValue("intent", values.intent).toLowerCase();
  const structureRead = describeValue("structure", values.structure).toLowerCase();

  const base = {
    streetwear:
      "You are reaching for clothing that feels alive before it feels proper.",
    darkAcademia:
      "You are leaning toward clothes that feel intimate, deliberate, and quietly theatrical.",
    zen:
      "You are asking for calm that still carries personality, not purity for its own sake.",
    avant:
      "You want refinement with voltage, something polished enough to hold attention and sharp enough to redirect it."
  }[archetype.id];

  return `${base} Right now the mix reads as ${energyRead}, ${intentRead}, and ${structureRead}.`;
}

function getWheelAccentId(archetypeId) {
  return {
    streetwear: "vibrant_monolith",
    darkAcademia: "chroma_artisan",
    zen: "solar_coquette",
    avant: "azure_corpcore"
  }[archetypeId] ?? wheelAesthetics[0].id;
}

function getWheelAccent(archetypeId) {
  const activeId = getWheelAccentId(archetypeId);
  return (
    wheelAesthetics.find((aesthetic) => aesthetic.id === activeId) ?? wheelAesthetics[0]
  );
}

function MoodwearProvider({ children }) {
  const [stage, setStage] = useState("hero");
  const [stepIndex, setStepIndex] = useState(0);
  const [email, setEmail] = useState("");
  const [reserved, setReserved] = useState(false);
  const [mode, setMode] = useState("dark");
  const [activeAesthetic, setActiveAesthetic] = useState(() => getWheelAccent("darkAcademia"));
  const [values, setValues] = useState({
    energy: 52,
    intent: 44,
    structure: 62
  });
  const lastWheelUpdateRef = useRef(0);

  useEffect(() => {
    const savedMode =
      typeof window !== "undefined"
        ? window.localStorage.getItem("moodwear-engine-mode")
        : null;
    const preferredDark =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    setMode(
      savedMode === "light" || savedMode === "dark"
        ? savedMode
        : preferredDark
          ? "dark"
          : "light"
    );
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem("moodwear-engine-mode", mode);
  }, [mode]);

  const archetype = useMemo(() => calculateArchetype(values), [values]);
  const activeAxis = AXES[stepIndex] ?? AXES[0];
  const psychologicalRead = useMemo(
    () => buildPsychologicalRead(values, archetype),
    [archetype, values]
  );

  useEffect(() => {
    setActiveAesthetic((current) => current ?? getWheelAccent(archetype.id));
  }, [archetype.id]);

  const setAxisValue = useCallback((key, nextValue) => {
    startTransition(() => {
      setValues((current) => ({
        ...current,
        [key]: clamp(nextValue)
      }));
    });
  }, []);

  const begin = useCallback(() => setStage("test"), []);
  const back = useCallback(() => {
    if (stepIndex === 0) {
      setStage("hero");
      return;
    }

    setStepIndex((current) => Math.max(0, current - 1));
  }, [stepIndex]);

  const next = useCallback(() => {
    setStepIndex((current) => Math.min(AXES.length - 1, current + 1));
  }, []);

  const reveal = useCallback(() => setStage("reveal"), []);
  const restart = useCallback(() => {
    setStage("test");
    setStepIndex(0);
    setReserved(false);
  }, []);

  const toggleMode = useCallback(() => {
    setMode((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  const submitEmail = useCallback(
    (event) => {
      event.preventDefault();

      if (!email.trim()) {
        return;
      }

      setReserved(true);
      setEmail("");
    },
    [email]
  );

  const sampleWheel = useCallback((point, bounds) => {
    const now = Date.now();

    if (now - lastWheelUpdateRef.current < 50) {
      return;
    }

    lastWheelUpdateRef.current = now;

    startTransition(() => {
      const angle = getAngleFromPoint(point, bounds);
      setActiveAesthetic(getAestheticByAngle(angle));
    });
  }, []);

  const contextValue = useMemo(
    () => ({
      activeAesthetic,
      activeAxis,
      archetype,
      begin,
      back,
      email,
      mode,
      next,
      psychologicalRead,
      reserved,
      restart,
      reveal,
      sampleWheel,
      setAxisValue,
      setEmail,
      stage,
      stepIndex,
      submitEmail,
      toggleMode,
      values
    }),
    [
      activeAesthetic,
      activeAxis,
      archetype,
      begin,
      back,
      email,
      mode,
      next,
      psychologicalRead,
      reserved,
      restart,
      reveal,
      sampleWheel,
      setAxisValue,
      stage,
      stepIndex,
      submitEmail,
      toggleMode,
      values
    ]
  );

  return (
    <MOOD_CONTEXT.Provider value={contextValue}>{children}</MOOD_CONTEXT.Provider>
  );
}

function useMoodwear() {
  const context = useContext(MOOD_CONTEXT);

  if (!context) {
    throw new Error("useMoodwear must be used within MoodwearProvider");
  }

  return context;
}

function SliderDisplay({ axis }) {
  const { setAxisValue, values } = useMoodwear();
  const value = values[axis.key];

  return (
    <div className="mood-slider-zone">
      <div className="mood-slider-backdrop" style={{ backgroundImage: axis.halo }} />
      <div className="mood-slider-topline">
        <span>{axis.leftMood}</span>
        <span>{axis.rightMood}</span>
      </div>
      <div className="mood-slider-shell">
        <div className="mood-slider-track" />
        <motion.div
          className="mood-slider-fill"
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundImage: axis.gradient }}
        />
        <motion.div
          className="mood-slider-thumb"
          animate={{ left: `calc(${value}% - 1.65rem)` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundImage: axis.gradient }}
        />
        <input
          className="mood-slider-input"
          type="range"
          min="0"
          max="100"
          value={value}
          aria-label={axis.title}
          onChange={(event) => setAxisValue(axis.key, Number(event.target.value))}
        />
      </div>
      <div className="mood-slider-footer">
        <span>{axis.leftLabel}</span>
        <span>{axis.rightLabel}</span>
      </div>
      <div className="mood-slider-value">{value}</div>
    </div>
  );
}

function LiveArchetypeCard() {
  const { activeAxis, archetype, values } = useMoodwear();

  return (
    <div className="mood-card">
      <p className="mood-card-label">Live Canvas</p>
      <h3 className="mood-card-title">{archetype.name}</h3>
      <p className="mood-card-copy">{archetype.description}</p>
      <div className="mood-axis-readouts">
        {AXES.map((axis) => (
          <div key={axis.key} className="mood-axis-row">
            <span>{axis.title.replace("The ", "")}</span>
            <strong>{describeValue(axis.key, values[axis.key])}</strong>
          </div>
        ))}
      </div>
      <p className="mood-card-note">
        Right now the strongest pull is {activeAxis.leftMood.toLowerCase()} to{" "}
        {activeAxis.rightMood.toLowerCase()}.
      </p>
    </div>
  );
}

function HeroScreen() {
  const { activeAesthetic, begin, sampleWheel } = useMoodwear();

  return (
    <motion.section
      key="hero"
      className="mood-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mood-screen-grid mood-screen-grid-hero">
        <div className="mood-hero-copy">
          <p className="mood-kicker">Moodwear Beta</p>
          <h1 className="mood-hero-title">
            <span>What is your</span>
            <span className="mood-hero-title-mask">Moodwear</span>
            <span>today?</span>
          </h1>
          <p className="mood-hero-body">
            Not what you should buy. Not what’s trending. Start with how you want
            to feel in your clothes, and let the atmosphere answer back.
          </p>
          <button type="button" className="mood-primary-button" onClick={begin}>
            Begin
          </button>
        </div>
        <div
          className="mood-hero-wheel-wrap"
          onPointerMove={(event) =>
            sampleWheel(
              { x: event.clientX, y: event.clientY },
              event.currentTarget.getBoundingClientRect()
            )
          }
        >
          <motion.div
            className="mood-hero-wheel-shell"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <AestheticWheel
              aesthetics={wheelAesthetics}
              activeId={activeAesthetic.id}
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

function TestScreen() {
  const { activeAxis, back, next, reveal, stepIndex } = useMoodwear();
  const isLast = stepIndex === AXES.length - 1;

  return (
    <motion.section
      key={`test-${activeAxis.key}`}
      className="mood-screen"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mood-screen-grid mood-screen-grid-test">
        <div className="mood-test-copy">
          <div className="mood-progress">
            {AXES.map((axis, index) => (
              <span
                key={axis.key}
                className={`mood-progress-dot ${index <= stepIndex ? "is-active" : ""}`}
              />
            ))}
          </div>
          <p className="mood-kicker">Mood Test {activeAxis.step}</p>
          <h2 className="mood-step-title">{activeAxis.title}</h2>
          <p className="mood-step-body">{activeAxis.prompt}</p>
          <div className="mood-step-actions">
            <button type="button" className="mood-secondary-button" onClick={back}>
              {stepIndex === 0 ? "Back to opening" : "Previous axis"}
            </button>
            {isLast ? (
              <button type="button" className="mood-primary-button" onClick={reveal}>
                Reveal My Canvas
              </button>
            ) : (
              <button type="button" className="mood-primary-button" onClick={next}>
                Next axis
              </button>
            )}
          </div>
        </div>
        <div className="mood-test-stage">
          <SliderDisplay axis={activeAxis} />
          <LiveArchetypeCard />
        </div>
      </div>
    </motion.section>
  );
}

function RevealScreen() {
  const {
    archetype,
    email,
    psychologicalRead,
    reserved,
    restart,
    setEmail,
    submitEmail,
    values
  } = useMoodwear();

  return (
    <motion.section
      key="reveal"
      className="mood-screen"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mood-reveal-shell">
        <div className="mood-reveal-copy">
          <p className="mood-kicker">Your Matched Canvas</p>
          <h2 className="mood-reveal-title">{archetype.name}</h2>
          <p className="mood-reveal-body">{psychologicalRead}</p>
          <div className="mood-reveal-grid">
            {AXES.map((axis) => (
              <div key={axis.key} className="mood-reveal-stat">
                <span>{axis.title.replace("The ", "")}</span>
                <strong>{values[axis.key]}</strong>
              </div>
            ))}
          </div>
        </div>

        <form className="mood-waitlist-card" onSubmit={submitEmail}>
          <p className="mood-card-label">Reserve Your Wardrobe</p>
          <p className="mood-waitlist-copy">
            Join the Moodwear beta and we’ll send your canvas back when the first
            build opens.
          </p>
          <label className="mood-input-shell">
            <span className="sr-only">Email address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Reserve your wardrobe. Join the Moodwear beta."
              className="mood-input"
            />
          </label>
          <button type="submit" className="mood-primary-button mood-primary-button-full">
            Join the beta
          </button>
          {reserved ? (
            <p className="mood-confirmation">
              You’re in. We’ll send your first Moodwear canvas when the beta is
              ready.
            </p>
          ) : null}
          <button type="button" className="mood-secondary-button mood-inline-button" onClick={restart}>
            Retake the test
          </button>
        </form>
      </div>
    </motion.section>
  );
}

function MoodwearScene() {
  const { activeAesthetic, archetype, mode, stage, toggleMode } = useMoodwear();

  return (
    <motion.main
      className={`moodwear-lab ${mode}-mode`}
      style={{
        "--display-font": archetype.displayFont,
        "--body-font": archetype.bodyFont,
        "--wheel-color": activeAesthetic.color
      }}
      animate={{
        "--bg-1": archetype.backgroundStart,
        "--bg-2": archetype.backgroundMid,
        "--bg-3": archetype.backgroundEnd,
        "--text-color": archetype.text,
        "--muted-color": archetype.muted,
        "--subtle-color": archetype.subtle,
        "--surface-color": archetype.surface,
        "--line-color": archetype.line,
        "--accent-color": archetype.accent,
        "--accent-secondary": archetype.accentSoft,
        "--glow-color": archetype.glow
      }}
      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="moodwear-silk moodwear-silk-light">
        <Silk
          speed={1.4}
          scale={1}
          color={activeAesthetic.color}
          noiseIntensity={0.1}
          rotation={0}
        />
      </div>
      <div className="moodwear-silk moodwear-silk-dark">
        <Silk
          speed={5}
          scale={1}
          color={activeAesthetic.color}
          noiseIntensity={1.5}
          rotation={0}
        />
      </div>
      <div className="moodwear-grain" />
      <div className="moodwear-overlay" />

      <header className="mood-header">
        <p className="mood-header-brand mood-header-brand-mask">Moodwear</p>
        <button
          type="button"
          onClick={toggleMode}
          className="mood-mode-toggle"
          aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
        >
          <span>{mode === "dark" ? "☼" : "◐"}</span>
        </button>
      </header>

      <AnimatePresence mode="wait">
        {stage === "hero" ? <HeroScreen /> : null}
        {stage === "test" ? <TestScreen /> : null}
        {stage === "reveal" ? <RevealScreen /> : null}
      </AnimatePresence>
    </motion.main>
  );
}

export function WaitlistPage() {
  return (
    <MoodwearProvider>
      <MoodwearScene />
    </MoodwearProvider>
  );
}
