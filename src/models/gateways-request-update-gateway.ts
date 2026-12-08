import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypeVariantNfnbwySchema,
  type AuthorizerTypeVariantNfnbwy,
} from "./authorizer-type-variant-nfnbwy.js";
import {
  customTransformConfigurationSchema,
  type CustomTransformConfiguration,
} from "./custom-transform-configuration.js";
import { domainOverrideSchema, type DomainOverride } from "./domain-override.js";
import { exceptionLevelSchema, type ExceptionLevel } from "./exception-level.js";
import {
  gatewayInterceptorConfigurationSchema,
  type GatewayInterceptorConfiguration,
} from "./gateway-interceptor-configuration.js";
import {
  gatewayPolicyEngineConfigurationSchema,
  type GatewayPolicyEngineConfiguration,
} from "./gateway-policy-engine-configuration.js";
import {
  gatewayProtocolConfigurationSchema,
  type GatewayProtocolConfiguration,
} from "./gateway-protocol-configuration.js";
import {
  protocolTypeVariantBagimaSchema,
  type ProtocolTypeVariantBagima,
} from "./protocol-type-variant-bagima.js";
import { wafConfigurationSchema, type WafConfiguration } from "./waf-configuration.js";

export type GatewaysRequestUpdateGateway = {
  /**
   * The name of the gateway. This name must be the same as the one when the gateway was created.
   */
  name: string;
  /** The updated description for the gateway. */
  description?: string;
  /** The updated IAM role ARN that provides permissions for the gateway. */
  roleArn: string;
  /** The updated protocol type for the gateway. */
  protocolType?: ProtocolTypeVariantBagima;
  /** Exactly one member is set. */
  protocolConfiguration?: GatewayProtocolConfiguration;
  /** The updated authorizer type for the gateway. */
  authorizerType: AuthorizerTypeVariantNfnbwy;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /** The updated ARN of the KMS key used to encrypt the gateway. */
  kmsKeyArn?: string;
  customTransformConfiguration?: CustomTransformConfiguration;
  /** The updated interceptor configurations for the gateway. */
  interceptorConfigurations?: GatewayInterceptorConfiguration[];
  policyEngineConfiguration?: GatewayPolicyEngineConfiguration;
  /**
   * The level of detail in error messages returned when invoking the gateway. If the value is
   * DEBUG, granular exception messages are returned to help a user debug the gateway. If the value
   * is omitted, a generic error message is returned to the end user.
   */
  exceptionLevel?: ExceptionLevel;
  wafConfiguration?: WafConfiguration;
  domainOverride?: DomainOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysRequestUpdateGatewaySchema: Schema<GatewaysRequestUpdateGateway> =
  s.object<GatewaysRequestUpdateGateway>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      roleArn: s.string(),
      protocolType: s.optional(s.lazy(() => protocolTypeVariantBagimaSchema)),
      protocolConfiguration: s.optional(s.lazy(() => gatewayProtocolConfigurationSchema)),
      authorizerType: authorizerTypeVariantNfnbwySchema,
      authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
      kmsKeyArn: s.optional(s.string()),
      customTransformConfiguration: s.optional(s.lazy(() => customTransformConfigurationSchema)),
      interceptorConfigurations: s.optional(s.array(s.lazy(() => gatewayInterceptorConfigurationSchema))),
      policyEngineConfiguration: s.optional(s.lazy(() => gatewayPolicyEngineConfigurationSchema)),
      exceptionLevel: s.optional(s.lazy(() => exceptionLevelSchema)),
      wafConfiguration: s.optional(s.lazy(() => wafConfigurationSchema)),
      domainOverride: s.optional(s.lazy(() => domainOverrideSchema)),
    },
    { additionalProperties: s.json() },
  );
