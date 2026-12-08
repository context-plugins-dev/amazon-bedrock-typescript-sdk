import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayTargetSchema, type GatewayTarget } from "./gateway-target.js";

export type SynchronizeGatewayTargetsResponse = {
  /** The gateway targets for synchronization. */
  targets?: GatewayTarget[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const synchronizeGatewayTargetsResponseSchema: Schema<SynchronizeGatewayTargetsResponse> =
  s.object<SynchronizeGatewayTargetsResponse>(
    {
      targets: s.optional(s.array(s.lazy(() => gatewayTargetSchema))),
    },
    { additionalProperties: s.json() },
  );
