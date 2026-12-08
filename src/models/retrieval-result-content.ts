import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioSegmentSchema, type AudioSegment } from "./audio-segment.js";
import {
  retrievalResultContentColumnSchema,
  type RetrievalResultContentColumn,
} from "./retrieval-result-content-column.js";
import {
  typeRetrievalResultContentSchema,
  type TypeRetrievalResultContent,
} from "./type-retrieval-result-content.js";
import { videoSegmentSchema, type VideoSegment } from "./video-segment.js";

export type RetrievalResultContent = {
  /** The type of content in the retrieval result. */
  type?: TypeRetrievalResultContent;
  /** The cited text from the data source. */
  text?: string;
  /**
   * A data URI with base64-encoded content from the data source. The URI is in the following
   * format: returned in the following format: data:image/jpeg;base64,${base64-encoded string}.
   */
  byteContent?: string;
  video?: VideoSegment;
  audio?: AudioSegment;
  /** Specifies information about the rows with the cells to return in retrieval. */
  row?: RetrievalResultContentColumn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultContentSchema: Schema<RetrievalResultContent> = s.object<RetrievalResultContent>(
  {
    type: s.optional(s.lazy(() => typeRetrievalResultContentSchema)),
    text: s.optional(s.string()),
    byteContent: s.optional(s.string()),
    video: s.optional(s.lazy(() => videoSegmentSchema)),
    audio: s.optional(s.lazy(() => audioSegmentSchema)),
    row: s.optional(s.array(s.lazy(() => retrievalResultContentColumnSchema))),
  },
  { additionalProperties: s.json() },
);
