import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewaysSynchronizeTargetsRequest = {
  /** The target ID list. */
  targetIdList: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysSynchronizeTargetsRequestSchema: Schema<GatewaysSynchronizeTargetsRequest> =
  s.object<GatewaysSynchronizeTargetsRequest>(
    {
      targetIdList: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
