<!-- Generated file — do not edit; regenerated with the SDK. -->

# ImportedModels — operations

Accessor: `client.importedModels` · Source: `src/resources/imported-models.ts` · 3 operations · Request and error types: namespace `ImportedModels`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteImportedModel

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteImportedModel(request: ImportedModels.DeleteImportedModelRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ImportedModels.DeleteImportedModelError>`
- **Wire**: `DELETE /imported-models/{modelIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ImportedModels.DeleteImportedModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ImportedModels.DeleteImportedModelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getImportedModel

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getImportedModel(request: ImportedModels.GetImportedModelRequest, options?: RequestOptions): ApiPromise<GetImportedModelResponse, ImportedModels.GetImportedModelError>`
- **Wire**: `GET /imported-models/{modelIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetImportedModelResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ImportedModels.GetImportedModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ImportedModels.GetImportedModelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetImportedModelResponse` | `getImportedModelResponseSchema` | `src/models/get-imported-model-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listImportedModels

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listImportedModels(request?: ImportedModels.ListImportedModelsRequest, options?: RequestOptions): ApiPromise<ListImportedModelsResponse, ImportedModels.ListImportedModelsError>`
- **Wire**: `GET /imported-models`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListImportedModelsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ImportedModels.ListImportedModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ImportedModels.ListImportedModelsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `creationTimeBefore` | `query` | `Date` (date-time) | no |
| `creationTimeAfter` | `query` | `Date` (date-time) | no |
| `nameContains` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListImportedModelsResponse` | `listImportedModelsResponseSchema` | `src/models/list-imported-models-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

