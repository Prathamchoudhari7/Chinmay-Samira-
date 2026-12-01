"use client";

import { createContext, useContext } from "react";

/**
 * intro     — curtain closed, waiting for the guest's tap
 * revealing — curtains parting; first scene animates in, scroll still locked
 * open      — invitation fully open, native scrolling enabled
 */
export type Phase = "intro" | "revealing" | "open";

type ExperienceValue = {
  phase: Phase;
  replay: () => void;
};

export const ExperienceContext = createContext<ExperienceValue>({
  phase: "open",
  replay: () => {},
});

export const useExperience = () => useContext(ExperienceContext);
