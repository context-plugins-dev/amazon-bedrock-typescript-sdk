import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteMemoryStrategyInput = {
  /** The unique identifier of the memory strategy to delete. */
  memoryStrategyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMemoryStrategyInputSchema: Schema<DeleteMemoryStrategyInput> =
  s.object<DeleteMemoryStrategyInput>(
    {
      memoryStrategyId: s.string(),
    },
    { additionalProperties: s.json() },
  );
