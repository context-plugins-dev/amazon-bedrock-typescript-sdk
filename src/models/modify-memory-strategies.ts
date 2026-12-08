import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deleteMemoryStrategyInputSchema,
  type DeleteMemoryStrategyInput,
} from "./delete-memory-strategy-input.js";
import { memoryStrategyInputSchema, type MemoryStrategyInput } from "./memory-strategy-input.js";
import {
  modifyMemoryStrategyInputSchema,
  type ModifyMemoryStrategyInput,
} from "./modify-memory-strategy-input.js";

export type ModifyMemoryStrategies = {
  /** The list of memory strategies to add. */
  addMemoryStrategies?: MemoryStrategyInput[];
  /** The list of memory strategies to modify. */
  modifyMemoryStrategies?: ModifyMemoryStrategyInput[];
  /** The list of memory strategies to delete. */
  deleteMemoryStrategies?: DeleteMemoryStrategyInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyMemoryStrategiesSchema: Schema<ModifyMemoryStrategies> = s.object<ModifyMemoryStrategies>(
  {
    addMemoryStrategies: s.optional(s.array(s.lazy(() => memoryStrategyInputSchema))),
    modifyMemoryStrategies: s.optional(s.array(s.lazy(() => modifyMemoryStrategyInputSchema))),
    deleteMemoryStrategies: s.optional(s.array(s.lazy(() => deleteMemoryStrategyInputSchema))),
  },
  { additionalProperties: s.json() },
);
