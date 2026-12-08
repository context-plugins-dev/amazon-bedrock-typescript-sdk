import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  parameterDetailAmazonBedrockAgentsApiSchema,
  type ParameterDetailAmazonBedrockAgentsApi,
} from "./parameter-detail-amazon-bedrock-agents-api.js";
import { requireConfirmationSchema, type RequireConfirmation } from "./require-confirmation.js";

export type FunctionDefinition = {
  /** A name for the function. */
  name: string;
  /** A description of the function and its purpose. */
  description?: string;
  /** The parameters that the agent elicits from the user to fulfill the function. */
  parameters?: Record<string, ParameterDetailAmazonBedrockAgentsApi>;
  /** Contains information if user confirmation is required to invoke the function. */
  requireConfirmation?: RequireConfirmation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionDefinitionSchema: Schema<FunctionDefinition> = s.object<FunctionDefinition>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    parameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => parameterDetailAmazonBedrockAgentsApiSchema),
      ),
    ),
    requireConfirmation: s.optional(s.lazy(() => requireConfirmationSchema)),
  },
  { additionalProperties: s.json() },
);
