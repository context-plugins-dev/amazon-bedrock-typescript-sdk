import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteAbTestResponseSchema,
  type StatusDeleteAbTestResponse,
} from "./status-delete-ab-test-response.js";

export type DeleteAbTestResponse = {
  /** The unique identifier of the deleted A/B test. */
  abTestId: string;
  /** The Amazon Resource Name (ARN) of the deleted A/B test. */
  abTestArn: string;
  /** The status of the A/B test deletion operation. */
  status: StatusDeleteAbTestResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAbTestResponseSchema: Schema<DeleteAbTestResponse> = s.object<DeleteAbTestResponse>(
  {
    abTestId: s.string(),
    abTestArn: s.string(),
    status: statusDeleteAbTestResponseSchema,
  },
  { additionalProperties: s.json() },
);
