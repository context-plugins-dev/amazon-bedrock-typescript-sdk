import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessAgentCoreCodeInterpreterConfig = {
  /** If not populated, the built-in Code Interpreter ARN is used. */
  codeInterpreterArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessAgentCoreCodeInterpreterConfigSchema: Schema<HarnessAgentCoreCodeInterpreterConfig> =
  s.object<HarnessAgentCoreCodeInterpreterConfig>(
    {
      codeInterpreterArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
