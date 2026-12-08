<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomModels — operations

Accessor: `client.customModels` · Source: `src/resources/custom-models.ts` · 4 operations · Request and error types: namespace `CustomModels`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCustomModel

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCustomModel(request?: CustomModels.CreateCustomModelRequest, options?: RequestOptions): ApiPromise<CreateCustomModelResponse, CustomModels.CreateCustomModelError>`
- **Wire**: `POST /custom-models/create-custom-model`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCustomModelResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CustomModels.CreateCustomModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomModels.CreateCustomModelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomModelsCreateCustomModelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomModelsCreateCustomModelRequest` | `customModelsCreateCustomModelRequestSchema` | `src/models/custom-models-create-custom-model-request.ts` |
| `CreateCustomModelResponse` | `createCustomModelResponseSchema` | `src/models/create-custom-model-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteCustomModel

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCustomModel(request: CustomModels.DeleteCustomModelRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomModels.DeleteCustomModelError>`
- **Wire**: `DELETE /custom-models/{modelIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CustomModels.DeleteCustomModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomModels.DeleteCustomModelRequest` (1):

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

### getCustomModel

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCustomModel(request: CustomModels.GetCustomModelRequest, options?: RequestOptions): ApiPromise<GetCustomModelResponse, CustomModels.GetCustomModelError>`
- **Wire**: `GET /custom-models/{modelIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCustomModelResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CustomModels.GetCustomModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomModels.GetCustomModelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCustomModelResponse` | `getCustomModelResponseSchema` | `src/models/get-custom-model-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCustomModels

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCustomModels(request?: CustomModels.ListCustomModelsRequest, options?: RequestOptions): ApiPromise<ListCustomModelsResponse, CustomModels.ListCustomModelsError>`
- **Wire**: `GET /custom-models`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCustomModelsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CustomModels.ListCustomModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomModels.ListCustomModelsRequest` (11):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `creationTimeBefore` | `query` | `Date` (date-time) | no |
| `creationTimeAfter` | `query` | `Date` (date-time) | no |
| `nameContains` | `query` | `string` | no |
| `baseModelArnEquals` | `query` | `string` | no |
| `foundationModelArnEquals` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `isOwned` | `query` | `boolean` | no |
| `modelStatus` | `query` | `ModelStatusListCustomModels` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ModelStatusListCustomModels` | `modelStatusListCustomModelsSchema` | `src/models/model-status-list-custom-models.ts` |
| `ListCustomModelsResponse` | `listCustomModelsResponseSchema` | `src/models/list-custom-models-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

