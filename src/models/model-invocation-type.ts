import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The invocation endpoint for ModelInvocationJob */
export const ModelInvocationType = {
  InvokeModel: "InvokeModel",
  Converse: "Converse",
} as const;
export type ModelInvocationType =
  | (typeof ModelInvocationType)[keyof typeof ModelInvocationType]
  | (string & {});

export const modelInvocationTypeSchema: EnumSchema<ModelInvocationType> =
  s.enumOf<ModelInvocationType>(ModelInvocationType);
