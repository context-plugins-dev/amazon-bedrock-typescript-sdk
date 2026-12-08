import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";
import { toolArgumentsSchema, type ToolArguments } from "./tool-arguments.js";

export type CodeInterpretersToolsInvokeRequest = {
  /** The name of the code interpreter to invoke. */
  name: Name;
  arguments?: ToolArguments;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpretersToolsInvokeRequestSchema: Schema<CodeInterpretersToolsInvokeRequest> =
  s.object<CodeInterpretersToolsInvokeRequest>(
    {
      name: nameSchema,
      arguments: s.optional(s.lazy(() => toolArgumentsSchema)),
    },
    { additionalProperties: s.json() },
  );
