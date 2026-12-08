import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source of the evaluator's logic: Amazon Web Services, a third-party library, or you. */
export const Provider = {
  Aws: "AWS",
  DeepEval: "DeepEval",
  AutoEval: "AutoEval",
  Custom: "Custom",
} as const;
export type Provider = (typeof Provider)[keyof typeof Provider] | (string & {});

export const providerSchema: EnumSchema<Provider> = s.enumOf<Provider>(Provider);
