import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import { statusTerminatedSchema, type StatusTerminated } from "./status-terminated.js";
import {
  toolsFileSystemConfigurationSchema,
  type ToolsFileSystemConfiguration,
} from "./tools-file-system-configuration.js";

export type GetCodeInterpreterSessionResponse = {
  /** The identifier of the code interpreter. */
  codeInterpreterIdentifier: string;
  /** The identifier of the code interpreter session. */
  sessionId: string;
  /** The name of the code interpreter session. */
  name?: string;
  /** The time at which the code interpreter session was created. */
  createdAt: Date;
  /** The timeout period for the code interpreter session in seconds. */
  sessionTimeoutSeconds?: number;
  /**
   * The current status of the code interpreter session. Possible values include ACTIVE, STOPPING,
   * and STOPPED.
   */
  status?: StatusTerminated;
  /** The list of certificates installed in the code interpreter session. */
  certificates?: Certificate[];
  /**
   * The file system configurations for the code interpreter session. Each entry describes an access
   * point and its mount path.
   */
  filesystemConfigurations?: ToolsFileSystemConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCodeInterpreterSessionResponseSchema: Schema<GetCodeInterpreterSessionResponse> =
  s.object<GetCodeInterpreterSessionResponse>(
    {
      codeInterpreterIdentifier: s.string(),
      sessionId: s.string(),
      name: s.optional(s.string()),
      createdAt: s.dateTime(),
      sessionTimeoutSeconds: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusTerminatedSchema)),
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      filesystemConfigurations: s.optional(s.array(s.lazy(() => toolsFileSystemConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
