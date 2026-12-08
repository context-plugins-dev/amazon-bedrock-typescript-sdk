import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteGatewayResponseSchema,
  type StatusDeleteGatewayResponse,
} from "./status-delete-gateway-response.js";

export type DeleteGatewayResponse = {
  /** The unique identifier of the deleted gateway. */
  gatewayId: string;
  /** The current status of the gateway deletion. */
  status: StatusDeleteGatewayResponse;
  /** The reasons for the current status of the gateway deletion. */
  statusReasons?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGatewayResponseSchema: Schema<DeleteGatewayResponse> = s.object<DeleteGatewayResponse>(
  {
    gatewayId: s.string(),
    status: statusDeleteGatewayResponseSchema,
    statusReasons: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
