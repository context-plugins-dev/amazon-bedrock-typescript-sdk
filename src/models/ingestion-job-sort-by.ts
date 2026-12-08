import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { orderSchema, type Order } from "./order.js";

export type IngestionJobSortBy = {
  /** The name of field or attribute to apply sorting of data. */
  attribute: Attribute;
  /** The order for sorting the data. */
  order: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionJobSortBySchema: Schema<IngestionJobSortBy> = s.object<IngestionJobSortBy>(
  {
    attribute: attributeSchema,
    order: orderSchema,
  },
  { additionalProperties: s.json() },
);
