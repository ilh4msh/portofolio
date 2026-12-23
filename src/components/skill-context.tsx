"use client";

import { createContext, useContext } from "react";
import { skills, type SkillId } from "@/data/skills";

export const SkillLabels = createContext<Record<SkillId, string>>(skills);
export const useSkillLabels = () => useContext(SkillLabels);
