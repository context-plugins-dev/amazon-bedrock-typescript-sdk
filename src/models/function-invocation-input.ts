import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionInvocationTypeFunctionInvocationInputSchema,
  type ActionInvocationTypeFunctionInvocationInput,
} from "./action-invocation-type-function-invocation-input.js";
import { functionParameterSchema, type FunctionParameter } from "./function-parameter.js";

export type FunctionInvocationInput = {
  /** The action group that the function belongs to. */
  actionGroup: string;
  /** A list of parameters of the function. */
  parameters?: FunctionParameter[];
  /** The name of the function. */
  function?: string;
  /** Contains information about the function to invoke, */
  actionInvocationType?: ActionInvocationTypeFunctionInvocationInput;
  /** The agent's ID. */
  agentId?: string;
  /** The collaborator's name. */
  collaboratorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionInvocationInputSchema: Schema<FunctionInvocationInput> =
  s.object<FunctionInvocationInput>(
    {
      actionGroup: s.string(),
      parameters: s.optional(s.array(s.lazy(() => functionParameterSchema))),
      function: s.optional(s.string()),
      actionInvocationType: s.optional(s.lazy(() => actionInvocationTypeFunctionInvocationInputSchema)),
      agentId: s.optional(s.string()),
      collaboratorName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
