import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConsentPortalSource = {
  /**
   * The identifier of the source resource. For an agentcore-gateway source, this is the gateway ID
   * or its Amazon Resource Name (ARN).
   */
  identifier: string;
  /** The type of the source resource. @default "agentcore-gateway" */
  type?: "agentcore-gateway";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consentPortalSourceSchema: Schema<ConsentPortalSource> = s.object<ConsentPortalSource>(
  {
    identifier: s.string(),
    type: s.defaulted(s.literal("agentcore-gateway"), "agentcore-gateway"),
  },
  { additionalProperties: s.json() },
);
