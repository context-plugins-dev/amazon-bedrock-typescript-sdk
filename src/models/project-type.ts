import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ProjectType = {
  Async: "ASYNC",
  Sync: "SYNC",
} as const;
export type ProjectType = (typeof ProjectType)[keyof typeof ProjectType] | (string & {});

export const projectTypeSchema: EnumSchema<ProjectType> = s.enumOf<ProjectType>(ProjectType);
