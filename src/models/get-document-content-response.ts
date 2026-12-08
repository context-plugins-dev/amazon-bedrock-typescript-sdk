import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDocumentContentResponse = {
  /**
   * The MIME type of the returned content. For RAW format, this is the original file type (for
   * example, application/pdf), or the image type (for example, image/png) if you specify mediaId.
   * For EXTRACTED format, this is always application/json.
   */
  mimeType: string;
  /**
   * A pre-signed URL for downloading the document content, or the selected image if you specify
   * mediaId. The URL expires after 5 minutes.
   */
  presignedUrl: string;
  /** The size, in bytes, of the content available at the pre-signed URL. */
  documentContentLength?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDocumentContentResponseSchema: Schema<GetDocumentContentResponse> =
  s.object<GetDocumentContentResponse>(
    {
      mimeType: s.string(),
      presignedUrl: s.string(),
      documentContentLength: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
