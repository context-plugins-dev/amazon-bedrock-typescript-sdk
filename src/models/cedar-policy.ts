import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CedarPolicy = {
  /**
   * The Cedar policy statement that defines the authorization logic. This statement follows Cedar
   * syntax and specifies principals, actions, resources, and conditions that determine when access
   * should be allowed or denied.
   */
  statement: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cedarPolicySchema: Schema<CedarPolicy> = s.object<CedarPolicy>(
  {
    statement: s.string(),
  },
  { additionalProperties: s.json() },
);
