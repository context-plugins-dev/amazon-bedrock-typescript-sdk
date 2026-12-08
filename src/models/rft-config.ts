import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { graderConfigSchema, type GraderConfig } from "./grader-config.js";
import { rftHyperParametersSchema, type RftHyperParameters } from "./rft-hyper-parameters.js";

export type RftConfig = {
  /** Exactly one member is set. */
  graderConfig?: GraderConfig;
  hyperParameters?: RftHyperParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rftConfigSchema: Schema<RftConfig> = s.object<RftConfig>(
  {
    graderConfig: s.optional(s.lazy(() => graderConfigSchema)),
    hyperParameters: s.optional(s.lazy(() => rftHyperParametersSchema)),
  },
  { additionalProperties: s.json() },
);
