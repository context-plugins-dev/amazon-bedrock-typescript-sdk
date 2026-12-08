import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizingClaimMatchValueTypeSchema,
  type AuthorizingClaimMatchValueType,
} from "./authorizing-claim-match-value-type.js";
import {
  inboundTokenClaimValueTypeSchema,
  type InboundTokenClaimValueType,
} from "./inbound-token-claim-value-type.js";

export type CustomClaimValidationType = {
  /** The name of the custom claim field to check. */
  inboundTokenClaimName: string;
  /**
   * The data type of the claim value to check for. Use STRING if you want to find an exact match to
   * a string you define. Use STRING_ARRAY if you want to fnd a match to at least one value in an
   * array you define.
   */
  inboundTokenClaimValueType: InboundTokenClaimValueType;
  authorizingClaimMatchValue: AuthorizingClaimMatchValueType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customClaimValidationTypeSchema: Schema<CustomClaimValidationType> =
  s.object<CustomClaimValidationType>(
    {
      inboundTokenClaimName: s.string(),
      inboundTokenClaimValueType: inboundTokenClaimValueTypeSchema,
      authorizingClaimMatchValue: authorizingClaimMatchValueTypeSchema,
    },
    { additionalProperties: s.json() },
  );
