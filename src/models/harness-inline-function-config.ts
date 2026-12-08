import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessInlineFunctionConfig = {
  /** Description of what the tool does, provided to the model. */
  description: string;
  /** JSON Schema describing the tool's input parameters. */
  inputSchema: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessInlineFunctionConfigSchema: Schema<HarnessInlineFunctionConfig> =
  s.object<HarnessInlineFunctionConfig>(
    {
      description: s.string(),
      inputSchema: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );
