import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFlowAliasResponse = {
  /** The unique identifier of the flow that the alias belongs to. */
  flowId: string;
  /** The unique identifier of the flow. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFlowAliasResponseSchema: Schema<DeleteFlowAliasResponse> =
  s.object<DeleteFlowAliasResponse>(
    {
      flowId: s.string(),
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
