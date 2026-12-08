import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentByteContentDoc = {
  /**
   * The MIME type of the content. For a list of MIME types, see Media Types. The following MIME
   * types are supported: text/plain text/html text/csv text/vtt message/rfc822
   * application/xhtml+xml application/pdf application/msword
   * application/vnd.ms-word.document.macroenabled.12
   * application/vnd.ms-word.template.macroenabled.12 application/vnd.ms-excel
   * application/vnd.ms-excel.addin.macroenabled.12 application/vnd.ms-excel.sheet.macroenabled.12
   * application/vnd.ms-excel.template.macroenabled.12
   * application/vnd.ms-excel.sheet.binary.macroenabled.12 application/vnd.ms-spreadsheetml
   * application/vnd.openxm
   */
  mimeType: string;
  /** The base64-encoded string of the content. */
  data: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentByteContentDocSchema: Schema<BedrockAgentByteContentDoc> =
  s.object<BedrockAgentByteContentDoc>(
    {
      mimeType: s.string(),
      data: s.string(),
    },
    { additionalProperties: s.json() },
  );
