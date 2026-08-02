/**
 * GSAP + ScrollTrigger registration.
 *
 * Per the project spec (§7), GSAP is scoped to exactly one place in this
 * project — the hero's pinned scroll sequence — and must be imported
 * dynamically (client-only) from that component, never from a Server
 * Component or the root layout. This file only centralizes the plugin
 * registration so it happens exactly once, guarded against SSR.
 *
 * Usage (in a later phase, from a "use client" component):
 *   import { gsap, ScrollTrigger } from "@/lib/gsap";
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
