import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteGatewayTargetResponseSchema,
  type StatusDeleteGatewayTargetResponse,
} from "./status-delete-gateway-target-response.js";

export type DeleteGatewayTargetResponse = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn: string;
  /** The unique identifier of the deleted gateway target. */
  targetId: string;
  /** The current status of the gateway target deletion. */
  status: StatusDeleteGatewayTargetResponse;
  /** The reasons for the current status of the gateway target deletion. */
  statusReasons?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGatewayTargetResponseSchema: Schema<DeleteGatewayTargetResponse> =
  s.object<DeleteGatewayTargetResponse>(
    {
      gatewayArn: s.string(),
      targetId: s.string(),
      status: statusDeleteGatewayTargetResponseSchema,
      statusReasons: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
