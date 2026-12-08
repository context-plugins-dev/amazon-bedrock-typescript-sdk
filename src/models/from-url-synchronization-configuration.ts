import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registryRecordCredentialProviderConfigurationSchema,
  type RegistryRecordCredentialProviderConfiguration,
} from "./registry-record-credential-provider-configuration.js";

export type FromUrlSynchronizationConfiguration = {
  /** The HTTPS URL of the MCP server to synchronize from. */
  url: string;
  /**
   * Optional list of credential provider configurations for authenticating with the MCP server. At
   * most one credential provider configuration can be specified.
   */
  credentialProviderConfigurations?: RegistryRecordCredentialProviderConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fromUrlSynchronizationConfigurationSchema: Schema<FromUrlSynchronizationConfiguration> =
  s.object<FromUrlSynchronizationConfiguration>(
    {
      url: s.string(),
      credentialProviderConfigurations: s.optional(
        s.array(s.lazy(() => registryRecordCredentialProviderConfigurationSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
