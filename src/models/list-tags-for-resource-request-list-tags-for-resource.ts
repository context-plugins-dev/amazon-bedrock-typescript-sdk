import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceRequestListTagsForResource = {
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceRequestListTagsForResourceSchema: Schema<ListTagsForResourceRequestListTagsForResource> =
  s.object<ListTagsForResourceRequestListTagsForResource>(
    {
      resourceArn: s.string(),
      _keysMap: {
        resourceArn: "resourceARN",
      },
    },
    { additionalProperties: s.json() },
  );
