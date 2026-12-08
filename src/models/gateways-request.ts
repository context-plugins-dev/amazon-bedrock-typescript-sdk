import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypeGatewaysRequestSchema,
  type AuthorizerTypeGatewaysRequest,
} from "./authorizer-type-gateways-request.js";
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
  protocolTypeGatewaysRequestVariantGlsbuqSchema,
  type ProtocolTypeGatewaysRequestVariantGlsbuq,
} from "./protocol-type-gateways-request-variant-glsbuq.js";

export type GatewaysRequest = {
  /** The name of the gateway. The name must be unique within your account. */
  name: string;
  /** The description of the gateway. */
  description?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that provides permissions for the gateway to
   * access Amazon Web Services services.
   */
  roleArn: string;
  /** The protocol type for the gateway. */
  protocolType?: ProtocolTypeGatewaysRequestVariantGlsbuq;
  /** Exactly one member is set. */
  protocolConfiguration?: GatewayProtocolConfiguration;
  /**
   * The type of authorizer to use for the gateway. CUSTOM_JWT - Authorize with a bearer token.
   * AWS_IAM - Authorize with your Amazon Web Services IAM credentials. NONE - No authorization
   */
  authorizerType: AuthorizerTypeGatewaysRequest;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt data associated with the gateway.
   */
  kmsKeyArn?: string;
  /**
   * A list of configuration settings for a gateway interceptor. Gateway interceptors allow custom
   * code to be invoked during gateway invocations.
   */
  interceptorConfigurations?: GatewayInterceptorConfiguration[];
  policyEngineConfiguration?: GatewayPolicyEngineConfiguration;
  /**
   * The level of detail in error messages returned when invoking the gateway. If the value is
   * DEBUG, granular exception messages are returned to help a user debug the gateway. If the value
   * is omitted, a generic error message is returned to the end user.
   */
  exceptionLevel?: ExceptionLevel;
  /** A map of key-value pairs to associate with the gateway as metadata tags. */
  tags?: Record<string, string>;
  domainOverride?: DomainOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysRequestSchema: Schema<GatewaysRequest> = s.object<GatewaysRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    roleArn: s.string(),
    protocolType: s.optional(s.lazy(() => protocolTypeGatewaysRequestVariantGlsbuqSchema)),
    protocolConfiguration: s.optional(s.lazy(() => gatewayProtocolConfigurationSchema)),
    authorizerType: authorizerTypeGatewaysRequestSchema,
    authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
    kmsKeyArn: s.optional(s.string()),
    interceptorConfigurations: s.optional(s.array(s.lazy(() => gatewayInterceptorConfigurationSchema))),
    policyEngineConfiguration: s.optional(s.lazy(() => gatewayPolicyEngineConfigurationSchema)),
    exceptionLevel: s.optional(s.lazy(() => exceptionLevelSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    domainOverride: s.optional(s.lazy(() => domainOverrideSchema)),
  },
  { additionalProperties: s.json() },
);
