export type EvolutionTrackId = "ai" | "cyber";

export function parseEvolutionTrack(value?: string | string[] | null): EvolutionTrackId {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === "cyber" ? "cyber" : "ai";
}

export function trackHref(pathname: string, track: EvolutionTrackId): string {
  return track === "cyber" ? `${pathname}?track=cyber` : pathname;
}
