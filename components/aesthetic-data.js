// Framework-neutral wheel data and math so the same engine can be reused
// from React hooks or ported into a Vue composable/watch/watchEffect flow.
export const aesthetics = [
  {
    id: "pop_minimalism",
    color: "#F06292",
    name: "Pop Minimalism",
    description:
      "Luminous clean lines with a high-energy pink punch. The rhetoric of bold clarity."
  },
  {
    id: "solar_coquette",
    color: "#FFF176",
    name: "Solar Coquette",
    description:
      "Ribbons and lace drenched in sun-drenched yellow. A delicate, warm nostalgia."
  },
  {
    id: "azure_corpcore",
    color: "#64B5F6",
    name: "Azure Corpcore",
    description:
      "The logic of a 90s blue-chip silhouette. A cold, structured, refined efficiency."
  },
  {
    id: "verdant_gorpcore",
    color: "#81C784",
    name: "Verdant Gorpcore",
    description:
      "Finding beauty in technically advanced green. Resilience decoded by nature."
  },
  {
    id: "chroma_artisan",
    color: "#BA68C8",
    name: "Chroma Artisan",
    description:
      "A rotating moodboard of texture and purple light. The bridge between idea and reality."
  },
  {
    id: "vibrant_monolith",
    color: "#1A1A1A",
    name: "Vibrant Monolith",
    description:
      "The essential core. The antidote to standardized dress, waiting for your color input."
  }
];

export const defaultAesthetic = aesthetics[0];

export function buildSeamlessGradient(items) {
  return `conic-gradient(from -90deg, ${items.map((item) => item.color).join(", ")}, ${items[0].color})`;
}

export function getAngleFromPoint(point, bounds) {
  if (!point || !bounds) {
    return 0;
  }

  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const deltaX = point.x - centerX;
  const deltaY = point.y - centerY;
  const radians = Math.atan2(deltaY, deltaX);
  const degrees = (radians * 180) / Math.PI;
  return (degrees + 450) % 360;
}

export function getAestheticByAngle(angle) {
  const segmentAngle = 360 / aesthetics.length;
  const normalizedAngle = ((angle % 360) + 360) % 360;
  const index = Math.min(
    aesthetics.length - 1,
    Math.floor(normalizedAngle / segmentAngle)
  );
  return aesthetics[index];
}
