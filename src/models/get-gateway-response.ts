import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypeGetGatewayResponseSchema,
  type AuthorizerTypeGetGatewayResponse,
} from "./authorizer-type-get-gateway-response.js";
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
  protocolTypeGetGatewayResponseSchema,
  type ProtocolTypeGetGatewayResponse,
} from "./protocol-type-get-gateway-response.js";
import {
  statusAmazonBedrockGatewaysApiSchema,
  type StatusAmazonBedrockGatewaysApi,
} from "./status-amazon-bedrock-gateways-api.js";
import { wafConfigurationSchema, type WafConfiguration } from "./waf-configuration.js";
import { workloadIdentityDetailsSchema, type WorkloadIdentityDetails } from "./workload-identity-details.js";

export type GetGatewayResponse = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn: string;
  /** The unique identifier of the gateway. */
  gatewayId: string;
  /** An endpoint for invoking gateway. */
  gatewayUrl?: string;
  /** The timestamp when the gateway was created. */
  createdAt: Date;
  /** The timestamp when the gateway was last updated. */
  updatedAt: Date;
  /** The current status of the gateway. */
  status: StatusAmazonBedrockGatewaysApi;
  /** The reasons for the current status of the gateway. */
  statusReasons?: string[];
  /** The name of the gateway. */
  name: string;
  /** The description of the gateway. */
  description?: string;
  /** The IAM role ARN that provides permissions for the gateway. */
  roleArn?: string;
  /** Protocol applied to a gateway. */
  protocolType?: ProtocolTypeGetGatewayResponse;
  /** Exactly one member is set. */
  protocolConfiguration?: GatewayProtocolConfiguration;
  /** Authorizer type for the gateway. */
  authorizerType: AuthorizerTypeGetGatewayResponse;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the gateway. */
  kmsKeyArn?: string;
  customTransformConfiguration?: CustomTransformConfiguration;
  /** The interceptors configured on the gateway. */
  interceptorConfigurations?: GatewayInterceptorConfiguration[];
  policyEngineConfiguration?: GatewayPolicyEngineConfiguration;
  workloadIdentityDetails?: WorkloadIdentityDetails;
  /**
   * The level of detail in error messages returned when invoking the gateway. If the value is
   * DEBUG, granular exception messages are returned to help a user debug the gateway. If the value
   * is omitted, a generic error message is returned to the end user.
   */
  exceptionLevel?: ExceptionLevel;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services WAF web ACL associated with the
   * gateway.
   */
  webAclArn?: string;
  wafConfiguration?: WafConfiguration;
  domainOverride?: DomainOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGatewayResponseSchema: Schema<GetGatewayResponse> = s.object<GetGatewayResponse>(
  {
    gatewayArn: s.string(),
    gatewayId: s.string(),
    gatewayUrl: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    status: statusAmazonBedrockGatewaysApiSchema,
    statusReasons: s.optional(s.array(s.string())),
    name: s.string(),
    description: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    protocolType: s.optional(s.lazy(() => protocolTypeGetGatewayResponseSchema)),
    protocolConfiguration: s.optional(s.lazy(() => gatewayProtocolConfigurationSchema)),
    authorizerType: authorizerTypeGetGatewayResponseSchema,
    authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
    kmsKeyArn: s.optional(s.string()),
    customTransformConfiguration: s.optional(s.lazy(() => customTransformConfigurationSchema)),
    interceptorConfigurations: s.optional(s.array(s.lazy(() => gatewayInterceptorConfigurationSchema))),
    policyEngineConfiguration: s.optional(s.lazy(() => gatewayPolicyEngineConfigurationSchema)),
    workloadIdentityDetails: s.optional(s.lazy(() => workloadIdentityDetailsSchema)),
    exceptionLevel: s.optional(s.lazy(() => exceptionLevelSchema)),
    webAclArn: s.optional(s.string()),
    wafConfiguration: s.optional(s.lazy(() => wafConfigurationSchema)),
    domainOverride: s.optional(s.lazy(() => domainOverrideSchema)),
  },
  { additionalProperties: s.json() },
);
