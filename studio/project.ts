import { defaultProjectId, defaultDataset } from "../src/data/sanity";
export const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID || defaultProjectId;
export const dataset = process.env.SANITY_STUDIO_DATASET || defaultDataset;
