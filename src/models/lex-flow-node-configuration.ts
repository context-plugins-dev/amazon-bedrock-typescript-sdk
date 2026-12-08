import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LexFlowNodeConfiguration = {
  /** The Amazon Resource Name (ARN) of the Amazon Lex bot alias to invoke. */
  botAliasArn: string;
  /** The Region to invoke the Amazon Lex bot in. */
  localeId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lexFlowNodeConfigurationSchema: Schema<LexFlowNodeConfiguration> =
  s.object<LexFlowNodeConfiguration>(
    {
      botAliasArn: s.string(),
      localeId: s.string(),
    },
    { additionalProperties: s.json() },
  );
