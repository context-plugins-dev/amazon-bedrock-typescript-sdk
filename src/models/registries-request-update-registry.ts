import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updatedApprovalConfigurationSchema,
  type UpdatedApprovalConfiguration,
} from "./updated-approval-configuration.js";
import {
  updatedAuthorizerConfigurationSchema,
  type UpdatedAuthorizerConfiguration,
} from "./updated-authorizer-configuration.js";
import { updatedDescriptionSchema, type UpdatedDescription } from "./updated-description.js";

export type RegistriesRequestUpdateRegistry = {
  /** The updated name of the registry. */
  name?: string;
  description?: UpdatedDescription;
  authorizerConfiguration?: UpdatedAuthorizerConfiguration;
  approvalConfiguration?: UpdatedApprovalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registriesRequestUpdateRegistrySchema: Schema<RegistriesRequestUpdateRegistry> =
  s.object<RegistriesRequestUpdateRegistry>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.lazy(() => updatedDescriptionSchema)),
      authorizerConfiguration: s.optional(s.lazy(() => updatedAuthorizerConfigurationSchema)),
      approvalConfiguration: s.optional(s.lazy(() => updatedApprovalConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
