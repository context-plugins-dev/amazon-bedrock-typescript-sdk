import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteOnlineEvaluationConfigResponseSchema,
  type StatusDeleteOnlineEvaluationConfigResponse,
} from "./status-delete-online-evaluation-config-response.js";

export type DeleteOnlineEvaluationConfigResponse = {
  /** The Amazon Resource Name (ARN) of the deleted online evaluation configuration. */
  onlineEvaluationConfigArn: string;
  /** The unique identifier of the deleted online evaluation configuration. */
  onlineEvaluationConfigId: string;
  /** The status of the online evaluation configuration deletion operation. */
  status: StatusDeleteOnlineEvaluationConfigResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteOnlineEvaluationConfigResponseSchema: Schema<DeleteOnlineEvaluationConfigResponse> =
  s.object<DeleteOnlineEvaluationConfigResponse>(
    {
      onlineEvaluationConfigArn: s.string(),
      onlineEvaluationConfigId: s.string(),
      status: statusDeleteOnlineEvaluationConfigResponseSchema,
    },
    { additionalProperties: s.json() },
  );
