import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFlowVersionResponse = {
  /** The unique identifier of the flow. */
  id: string;
  /** The version of the flow being deleted. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFlowVersionResponseSchema: Schema<DeleteFlowVersionResponse> =
  s.object<DeleteFlowVersionResponse>(
    {
      id: s.string(),
      version: s.string(),
    },
    { additionalProperties: s.json() },
  );
