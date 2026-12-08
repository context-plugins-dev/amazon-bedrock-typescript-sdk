import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TextToSqlKnowledgeBaseConfiguration = {
  /** The ARN of the knowledge base */
  knowledgeBaseArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textToSqlKnowledgeBaseConfigurationSchema: Schema<TextToSqlKnowledgeBaseConfiguration> =
  s.object<TextToSqlKnowledgeBaseConfiguration>(
    {
      knowledgeBaseArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
