import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated gateway. */
export const StatusUpdateGatewayResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  UpdateUnsuccessful: "UPDATE_UNSUCCESSFUL",
  Deleting: "DELETING",
  Ready: "READY",
  Failed: "FAILED",
} as const;
export type StatusUpdateGatewayResponse =
  | (typeof StatusUpdateGatewayResponse)[keyof typeof StatusUpdateGatewayResponse]
  | (string & {});

export const statusUpdateGatewayResponseSchema: EnumSchema<StatusUpdateGatewayResponse> =
  s.enumOf<StatusUpdateGatewayResponse>(StatusUpdateGatewayResponse);
