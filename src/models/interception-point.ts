import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InterceptionPoint = {
  Request: "REQUEST",
  Response: "RESPONSE",
} as const;
export type InterceptionPoint = (typeof InterceptionPoint)[keyof typeof InterceptionPoint] | (string & {});

export const interceptionPointSchema: EnumSchema<InterceptionPoint> =
  s.enumOf<InterceptionPoint>(InterceptionPoint);
