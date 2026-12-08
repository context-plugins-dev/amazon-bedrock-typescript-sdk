import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { functionDefinitionSchema, type FunctionDefinition } from "./function-definition.js";

/** Exactly one member is set. */
export type BedrockAgentRuntimeFunctionSchema = {
  /** A list of functions that each define an action in the action group. */
  functions?: FunctionDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeFunctionSchemaSchema: Schema<BedrockAgentRuntimeFunctionSchema> =
  s.object<BedrockAgentRuntimeFunctionSchema>(
    {
      functions: s.optional(s.array(s.lazy(() => functionDefinitionSchema))),
    },
    { additionalProperties: s.json() },
  );
