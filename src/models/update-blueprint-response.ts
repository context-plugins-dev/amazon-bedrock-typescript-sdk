import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintSchema, type Blueprint } from "./blueprint.js";

export type UpdateBlueprintResponse = {
  blueprint: Blueprint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBlueprintResponseSchema: Schema<UpdateBlueprintResponse> =
  s.object<UpdateBlueprintResponse>(
    {
      blueprint: blueprintSchema,
    },
    { additionalProperties: s.json() },
  );
