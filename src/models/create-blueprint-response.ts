import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintSchema, type Blueprint } from "./blueprint.js";

export type CreateBlueprintResponse = {
  blueprint: Blueprint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBlueprintResponseSchema: Schema<CreateBlueprintResponse> =
  s.object<CreateBlueprintResponse>(
    {
      blueprint: blueprintSchema,
    },
    { additionalProperties: s.json() },
  );
