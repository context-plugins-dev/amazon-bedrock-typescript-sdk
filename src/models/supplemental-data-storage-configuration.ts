import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  supplementalDataStorageLocationSchema,
  type SupplementalDataStorageLocation,
} from "./supplemental-data-storage-location.js";

export type SupplementalDataStorageConfiguration = {
  /**
   * A list of objects specifying storage locations for multimedia content (images, audio, and
   * video) extracted from multimodal documents in your data source.
   */
  storageLocations: SupplementalDataStorageLocation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supplementalDataStorageConfigurationSchema: Schema<SupplementalDataStorageConfiguration> =
  s.object<SupplementalDataStorageConfiguration>(
    {
      storageLocations: s.array(s.lazy(() => supplementalDataStorageLocationSchema)),
    },
    { additionalProperties: s.json() },
  );
