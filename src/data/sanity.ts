// These public identifiers are shared by Next.js and Studio. No token is required for published content.
export const defaultProjectId = "asboam1q";
export const defaultDataset = "production";
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || defaultProjectId;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || defaultDataset;
