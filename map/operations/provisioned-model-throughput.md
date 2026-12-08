<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProvisionedModelThroughput — operations

Accessor: `client.provisionedModelThroughput` · Source: `src/resources/provisioned-model-throughput.ts` · 5 operations · Request and error types: namespace `ProvisionedModelThroughput`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProvisionedModelThroughput

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createProvisionedModelThroughput(request?: ProvisionedModelThroughput.CreateProvisionedModelThroughputRequest, options?: RequestOptions): ApiPromise<CreateProvisionedModelThroughputResponse, ProvisionedModelThroughput.CreateProvisionedModelThroughputError>`
- **Wire**: `POST /provisioned-model-throughput`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProvisionedModelThroughputResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ProvisionedModelThroughput.CreateProvisionedModelThroughputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisionedModelThroughput.CreateProvisionedModelThroughputRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProvisionedModelThroughputRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisionedModelThroughputRequest` | `provisionedModelThroughputRequestSchema` | `src/models/provisioned-model-throughput-request.ts` |
| `CreateProvisionedModelThroughputResponse` | `createProvisionedModelThroughputResponseSchema` | `src/models/create-provisioned-model-throughput-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteProvisionedModelThroughput

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteProvisionedModelThroughput(request: ProvisionedModelThroughput.DeleteProvisionedModelThroughputRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProvisionedModelThroughput.DeleteProvisionedModelThroughputError>`
- **Wire**: `DELETE /provisioned-model-throughput/{provisionedModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ProvisionedModelThroughput.DeleteProvisionedModelThroughputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisionedModelThroughput.DeleteProvisionedModelThroughputRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `provisionedModelId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getProvisionedModelThroughput

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getProvisionedModelThroughput(request: ProvisionedModelThroughput.GetProvisionedModelThroughputRequest, options?: RequestOptions): ApiPromise<GetProvisionedModelThroughputResponse, ProvisionedModelThroughput.GetProvisionedModelThroughputError>`
- **Wire**: `GET /provisioned-model-throughput/{provisionedModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProvisionedModelThroughputResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ProvisionedModelThroughput.GetProvisionedModelThroughputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisionedModelThroughput.GetProvisionedModelThroughputRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `provisionedModelId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProvisionedModelThroughputResponse` | `getProvisionedModelThroughputResponseSchema` | `src/models/get-provisioned-model-throughput-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listProvisionedModelThroughputs

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProvisionedModelThroughputs(request?: ProvisionedModelThroughput.ListProvisionedModelThroughputsRequest, options?: RequestOptions): ApiPromise<ListProvisionedModelThroughputsResponse, ProvisionedModelThroughput.ListProvisionedModelThroughputsError>`
- **Wire**: `GET /provisioned-model-throughputs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProvisionedModelThroughputsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ProvisionedModelThroughput.ListProvisionedModelThroughputsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisionedModelThroughput.ListProvisionedModelThroughputsRequest` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `creationTimeAfter` | `query` | `Date` (date-time) | no |
| `creationTimeBefore` | `query` | `Date` (date-time) | no |
| `statusEquals` | `query` | `StatusEqualsAmazonBedrockProvisionedModelThroughputApi` | no |
| `modelArnEquals` | `query` | `string` | no |
| `nameContains` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusEqualsAmazonBedrockProvisionedModelThroughputApi` | `statusEqualsAmazonBedrockProvisionedModelThroughputApiSchema` | `src/models/status-equals-amazon-bedrock-provisioned-model-throughput-api.ts` |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListProvisionedModelThroughputsResponse` | `listProvisionedModelThroughputsResponseSchema` | `src/models/list-provisioned-model-throughputs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateProvisionedModelThroughput

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateProvisionedModelThroughput(request: ProvisionedModelThroughput.UpdateProvisionedModelThroughputRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProvisionedModelThroughput.UpdateProvisionedModelThroughputError>`
- **Wire**: `PATCH /provisioned-model-throughput/{provisionedModelId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ProvisionedModelThroughput.UpdateProvisionedModelThroughputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisionedModelThroughput.UpdateProvisionedModelThroughputRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `provisionedModelId` | `path` | `string` | yes |
| `body` | `body` | `ProvisionedModelThroughputRequestUpdateProvisionedModelThroughput` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisionedModelThroughputRequestUpdateProvisionedModelThroughput` | `provisionedModelThroughputRequestUpdateProvisionedModelThroughputSchema` | `src/models/provisioned-model-throughput-request-update-provisioned-model-throughput.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

