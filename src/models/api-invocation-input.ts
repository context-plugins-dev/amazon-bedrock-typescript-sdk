import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionInvocationTypeSchema, type ActionInvocationType } from "./action-invocation-type.js";
import { apiParameterSchema, type ApiParameter } from "./api-parameter.js";
import { apiRequestBodySchema, type ApiRequestBody } from "./api-request-body.js";

export type ApiInvocationInput = {
  /** The action group that the API operation belongs to. */
  actionGroup: string;
  /** The HTTP method of the API operation. */
  httpMethod?: string;
  /** The path to the API operation. */
  apiPath?: string;
  /** The parameters to provide for the API request, as the agent elicited from the user. */
  parameters?: ApiParameter[];
  requestBody?: ApiRequestBody;
  /** Contains information about the API operation to invoke. */
  actionInvocationType?: ActionInvocationType;
  /** The agent's ID. */
  agentId?: string;
  /** The agent collaborator's name. */
  collaboratorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiInvocationInputSchema: Schema<ApiInvocationInput> = s.object<ApiInvocationInput>(
  {
    actionGroup: s.string(),
    httpMethod: s.optional(s.string()),
    apiPath: s.optional(s.string()),
    parameters: s.optional(s.array(s.lazy(() => apiParameterSchema))),
    requestBody: s.optional(s.lazy(() => apiRequestBodySchema)),
    actionInvocationType: s.optional(s.lazy(() => actionInvocationTypeSchema)),
    agentId: s.optional(s.string()),
    collaboratorName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
