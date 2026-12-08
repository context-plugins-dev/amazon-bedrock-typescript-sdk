import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { claimMatchOperatorSchema, type ClaimMatchOperator } from "./claim-match-operator.js";
import { claimMatchValueTypeSchema, type ClaimMatchValueType } from "./claim-match-value-type.js";

export type AuthorizingClaimMatchValueType = {
  /** Exactly one member is set. */
  claimMatchValue: ClaimMatchValueType;
  /**
   * Defines the relationship between the claim field value and the value or values you're matching
   * for.
   */
  claimMatchOperator: ClaimMatchOperator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizingClaimMatchValueTypeSchema: Schema<AuthorizingClaimMatchValueType> =
  s.object<AuthorizingClaimMatchValueType>(
    {
      claimMatchValue: claimMatchValueTypeSchema,
      claimMatchOperator: claimMatchOperatorSchema,
    },
    { additionalProperties: s.json() },
  );
