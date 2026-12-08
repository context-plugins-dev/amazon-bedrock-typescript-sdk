import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintSchema, type Blueprint } from "./blueprint.js";

export type GetBlueprintResponse = {
  blueprint: Blueprint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBlueprintResponseSchema: Schema<GetBlueprintResponse> = s.object<GetBlueprintResponse>(
  {
    blueprint: blueprintSchema,
  },
  { additionalProperties: s.json() },
);
