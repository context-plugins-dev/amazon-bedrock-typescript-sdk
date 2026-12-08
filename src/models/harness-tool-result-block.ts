import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessToolResultContentBlockSchema,
  type HarnessToolResultContentBlock,
} from "./harness-tool-result-content-block.js";
import { statusSuccessSchema, type StatusSuccess } from "./status-success.js";
import {
  typeHarnessToolResultBlockSchema,
  type TypeHarnessToolResultBlock,
} from "./type-harness-tool-result-block.js";

export type HarnessToolResultBlock = {
  /** The tool use ID that this result corresponds to. */
  toolUseId: string;
  /** The content of the tool result. */
  content: HarnessToolResultContentBlock[];
  /** The status of the tool execution. */
  status?: StatusSuccess;
  /** The type of tool use that produced this result. */
  type?: TypeHarnessToolResultBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessToolResultBlockSchema: Schema<HarnessToolResultBlock> = s.object<HarnessToolResultBlock>(
  {
    toolUseId: s.string(),
    content: s.array(s.lazy(() => harnessToolResultContentBlockSchema)),
    status: s.optional(s.lazy(() => statusSuccessSchema)),
    type: s.optional(s.lazy(() => typeHarnessToolResultBlockSchema)),
  },
  { additionalProperties: s.json() },
);
