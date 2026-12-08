import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Source stage to copy from */
export const SourceStage = {
  Development: "DEVELOPMENT",
  Live: "LIVE",
} as const;
export type SourceStage = (typeof SourceStage)[keyof typeof SourceStage] | (string & {});

export const sourceStageSchema: EnumSchema<SourceStage> = s.enumOf<SourceStage>(SourceStage);
