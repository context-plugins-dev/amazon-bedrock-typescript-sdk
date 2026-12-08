import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KendraKnowledgeBaseConfiguration = {
  /** The ARN of the Amazon Kendra index. */
  kendraIndexArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kendraKnowledgeBaseConfigurationSchema: Schema<KendraKnowledgeBaseConfiguration> =
  s.object<KendraKnowledgeBaseConfiguration>(
    {
      kendraIndexArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
