import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockCodeInterpretersApiSchema,
  type StatusAmazonBedrockCodeInterpretersApi,
} from "./status-amazon-bedrock-code-interpreters-api.js";

export type CodeInterpreterSummary = {
  /** The unique identifier of the code interpreter. */
  codeInterpreterId: string;
  /** The Amazon Resource Name (ARN) of the code interpreter. */
  codeInterpreterArn: string;
  /** The name of the code interpreter. */
  name?: string;
  /** The description of the code interpreter. */
  description?: string;
  /** The current status of the code interpreter. */
  status: StatusAmazonBedrockCodeInterpretersApi;
  /** The timestamp when the code interpreter was created. */
  createdAt: Date;
  /** The timestamp when the code interpreter was last updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpreterSummarySchema: Schema<CodeInterpreterSummary> = s.object<CodeInterpreterSummary>(
  {
    codeInterpreterId: s.string(),
    codeInterpreterArn: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    status: statusAmazonBedrockCodeInterpretersApiSchema,
    createdAt: s.dateTime(),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
