import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the gateway deletion. */
export const StatusDeleteGatewayResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  UpdateUnsuccessful: "UPDATE_UNSUCCESSFUL",
  Deleting: "DELETING",
  Ready: "READY",
  Failed: "FAILED",
} as const;
export type StatusDeleteGatewayResponse =
  | (typeof StatusDeleteGatewayResponse)[keyof typeof StatusDeleteGatewayResponse]
  | (string & {});

export const statusDeleteGatewayResponseSchema: EnumSchema<StatusDeleteGatewayResponse> =
  s.enumOf<StatusDeleteGatewayResponse>(StatusDeleteGatewayResponse);
