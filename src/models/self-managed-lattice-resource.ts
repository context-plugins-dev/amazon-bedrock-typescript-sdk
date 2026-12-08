import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type SelfManagedLatticeResource = {
  /** The ARN or ID of the VPC Lattice resource configuration. */
  resourceConfigurationIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selfManagedLatticeResourceSchema: Schema<SelfManagedLatticeResource> =
  s.object<SelfManagedLatticeResource>(
    {
      resourceConfigurationIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
