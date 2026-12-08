import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InlineCodeFlowNodeConfiguration = {
  /**
   * The code that's executed in your inline code node. The code can access input data from previous
   * nodes in the flow, perform operations on that data, and produce output that can be used by
   * other nodes in your flow. The code must be valid in the programming language that you specify.
   */
  code: string;
  /**
   * The programming language used by your inline code node. The code must be valid in the
   * programming language that you specify. Currently, only Python 3 (Python_3) is supported.
   *
   * @default "Python_3"
   */
  language?: "Python_3";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineCodeFlowNodeConfigurationSchema: Schema<InlineCodeFlowNodeConfiguration> =
  s.object<InlineCodeFlowNodeConfiguration>(
    {
      code: s.string(),
      language: s.defaulted(s.literal("Python_3"), "Python_3"),
    },
    { additionalProperties: s.json() },
  );
