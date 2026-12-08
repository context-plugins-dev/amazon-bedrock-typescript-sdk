import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputContentBlockSchema, type InputContentBlock } from "./input-content-block.js";
import { languageToolArgumentsSchema, type LanguageToolArguments } from "./language-tool-arguments.js";
import { runtimeSchema, type Runtime } from "./runtime.js";

export type ToolArguments = {
  /**
   * The code to execute in a code interpreter session. This is the source code in the specified
   * programming language that will be executed by the code interpreter.
   */
  code?: string;
  /**
   * The programming language of the code to execute. This tells the code interpreter which language
   * runtime to use for execution.
   */
  language?: LanguageToolArguments;
  /** Whether to clear the context for the tool. */
  clearContext?: boolean;
  /** The command to execute with the tool. */
  command?: string;
  /** The path for the tool operation. */
  path?: string;
  /** The paths for the tool operation. */
  paths?: string[];
  /** The content for the tool operation. */
  content?: InputContentBlock[];
  /** The directory path for the tool operation. */
  directoryPath?: string;
  /** The identifier of the task for the tool operation. */
  taskId?: string;
  /**
   * The runtime environment to use for code execution. If not specified, defaults to deno for
   * JavaScript and TypeScript.
   */
  runtime?: Runtime;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolArgumentsSchema: Schema<ToolArguments> = s.object<ToolArguments>(
  {
    code: s.optional(s.string()),
    language: s.optional(s.lazy(() => languageToolArgumentsSchema)),
    clearContext: s.optional(s.boolean()),
    command: s.optional(s.string()),
    path: s.optional(s.string()),
    paths: s.optional(s.array(s.string())),
    content: s.optional(s.array(s.lazy(() => inputContentBlockSchema))),
    directoryPath: s.optional(s.string()),
    taskId: s.optional(s.string()),
    runtime: s.optional(s.lazy(() => runtimeSchema)),
  },
  { additionalProperties: s.json() },
);
