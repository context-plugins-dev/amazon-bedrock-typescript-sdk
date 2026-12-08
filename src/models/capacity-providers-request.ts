import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigurationSchema, type ComputeConfiguration } from "./compute-configuration.js";
import {
  permissionsConfigurationSchema,
  type PermissionsConfiguration,
} from "./permissions-configuration.js";

export type CapacityProvidersRequest = {
  /** The name of the capacity provider. The name must be unique within your account. */
  name: string;
  /**
   * An optional description of the capacity provider. If you don't specify a description, the
   * service creates the capacity provider without one.
   */
  description?: string;
  permissionsConfiguration: PermissionsConfiguration;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * A map of tag keys and values to associate with the capacity provider. If you don't specify
   * tags, the capacity provider is created with no tags.
   */
  tags?: Record<string, string>;
  /** Exactly one member is set. */
  computeConfiguration: ComputeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityProvidersRequestSchema: Schema<CapacityProvidersRequest> =
  s.object<CapacityProvidersRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      permissionsConfiguration: permissionsConfigurationSchema,
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      computeConfiguration: computeConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
