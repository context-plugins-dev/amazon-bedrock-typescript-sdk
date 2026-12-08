import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedResourceDetails = {
  /** The domain associated with this managed resource. */
  domain?: string;
  /** The ARN of the VPC Lattice resource gateway created in your account. */
  resourceGatewayArn?: string;
  /** The ARN of the service network resource association. */
  resourceAssociationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedResourceDetailsSchema: Schema<ManagedResourceDetails> = s.object<ManagedResourceDetails>(
  {
    domain: s.optional(s.string()),
    resourceGatewayArn: s.optional(s.string()),
    resourceAssociationArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
