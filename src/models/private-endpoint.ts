import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedVpcResourceSchema, type ManagedVpcResource } from "./managed-vpc-resource.js";
import {
  selfManagedLatticeResourceSchema,
  type SelfManagedLatticeResource,
} from "./self-managed-lattice-resource.js";

/** Exactly one member is set. */
export type PrivateEndpoint = {
  /** Exactly one member is set. */
  selfManagedLatticeResource?: SelfManagedLatticeResource;
  managedVpcResource?: ManagedVpcResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateEndpointSchema: Schema<PrivateEndpoint> = s.object<PrivateEndpoint>(
  {
    selfManagedLatticeResource: s.optional(s.lazy(() => selfManagedLatticeResourceSchema)),
    managedVpcResource: s.optional(s.lazy(() => managedVpcResourceSchema)),
  },
  { additionalProperties: s.json() },
);
