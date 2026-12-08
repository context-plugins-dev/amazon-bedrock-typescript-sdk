import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFlowResponse = {
  /** The unique identifier of the flow. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFlowResponseSchema: Schema<DeleteFlowResponse> = s.object<DeleteFlowResponse>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
