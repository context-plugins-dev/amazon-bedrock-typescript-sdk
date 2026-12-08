import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockCodeInterpretersApiSchema,
  type StatusAmazonBedrockCodeInterpretersApi,
} from "./status-amazon-bedrock-code-interpreters-api.js";

export type CreateCodeInterpreterResponse = {
  /** The unique identifier of the created code interpreter. */
  codeInterpreterId: string;
  /** The Amazon Resource Name (ARN) of the created code interpreter. */
  codeInterpreterArn: string;
  /** The timestamp when the code interpreter was created. */
  createdAt: Date;
  /** The current status of the code interpreter. */
  status: StatusAmazonBedrockCodeInterpretersApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCodeInterpreterResponseSchema: Schema<CreateCodeInterpreterResponse> =
  s.object<CreateCodeInterpreterResponse>(
    {
      codeInterpreterId: s.string(),
      codeInterpreterArn: s.string(),
      createdAt: s.dateTime(),
      status: statusAmazonBedrockCodeInterpretersApiSchema,
    },
    { additionalProperties: s.json() },
  );
