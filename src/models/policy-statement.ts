import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyStatement = {
  /**
   * The body of the AgentCore Cedar or Dogwood policy statement. Contains the policy logic, which
   * can be a Cedar policy, a temporal policy, or a guardrails definition.
   */
  statement: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyStatementSchema: Schema<PolicyStatement> = s.object<PolicyStatement>(
  {
    statement: s.string(),
  },
  { additionalProperties: s.json() },
);
