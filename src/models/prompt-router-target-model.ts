import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptRouterTargetModel = {
  /** The target model's ARN. */
  modelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptRouterTargetModelSchema: Schema<PromptRouterTargetModel> =
  s.object<PromptRouterTargetModel>(
    {
      modelArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
