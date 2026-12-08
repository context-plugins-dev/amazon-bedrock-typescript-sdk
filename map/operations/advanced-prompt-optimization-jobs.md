<!-- Generated file — do not edit; regenerated with the SDK. -->

# AdvancedPromptOptimizationJobs — operations

Accessor: `client.advancedPromptOptimizationJobs` · Source: `src/resources/advanced-prompt-optimization-jobs.ts` · 4 operations · Request and error types: namespace `AdvancedPromptOptimizationJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchDeleteAdvancedPromptOptimizationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchDeleteAdvancedPromptOptimizationJob(request?: AdvancedPromptOptimizationJobs.BatchDeleteAdvancedPromptOptimizationJobRequest, options?: RequestOptions): ApiPromise<BatchDeleteAdvancedPromptOptimizationJobResponse, AdvancedPromptOptimizationJobs.BatchDeleteAdvancedPromptOptimizationJobApiError>`
- **Wire**: `POST /advanced-prompt-optimization-job/batch-delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteAdvancedPromptOptimizationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AdvancedPromptOptimizationJobs.BatchDeleteAdvancedPromptOptimizationJobApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdvancedPromptOptimizationJobs.BatchDeleteAdvancedPromptOptimizationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AdvancedPromptOptimizationJobBatchDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AdvancedPromptOptimizationJobBatchDeleteRequest` | `advancedPromptOptimizationJobBatchDeleteRequestSchema` | `src/models/advanced-prompt-optimization-job-batch-delete-request.ts` |
| `BatchDeleteAdvancedPromptOptimizationJobResponse` | `batchDeleteAdvancedPromptOptimizationJobResponseSchema` | `src/models/batch-delete-advanced-prompt-optimization-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createAdvancedPromptOptimizationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAdvancedPromptOptimizationJob(request?: AdvancedPromptOptimizationJobs.CreateAdvancedPromptOptimizationJobRequest, options?: RequestOptions): ApiPromise<CreateAdvancedPromptOptimizationJobResponse, AdvancedPromptOptimizationJobs.CreateAdvancedPromptOptimizationJobError>`
- **Wire**: `POST /advanced-prompt-optimization-jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAdvancedPromptOptimizationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AdvancedPromptOptimizationJobs.CreateAdvancedPromptOptimizationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdvancedPromptOptimizationJobs.CreateAdvancedPromptOptimizationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AdvancedPromptOptimizationJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AdvancedPromptOptimizationJobsRequest` | `advancedPromptOptimizationJobsRequestSchema` | `src/models/advanced-prompt-optimization-jobs-request.ts` |
| `CreateAdvancedPromptOptimizationJobResponse` | `createAdvancedPromptOptimizationJobResponseSchema` | `src/models/create-advanced-prompt-optimization-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAdvancedPromptOptimizationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAdvancedPromptOptimizationJob(request: AdvancedPromptOptimizationJobs.GetAdvancedPromptOptimizationJobRequest, options?: RequestOptions): ApiPromise<GetAdvancedPromptOptimizationJobResponse, AdvancedPromptOptimizationJobs.GetAdvancedPromptOptimizationJobError>`
- **Wire**: `GET /advanced-prompt-optimization-jobs/{jobIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAdvancedPromptOptimizationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AdvancedPromptOptimizationJobs.GetAdvancedPromptOptimizationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdvancedPromptOptimizationJobs.GetAdvancedPromptOptimizationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAdvancedPromptOptimizationJobResponse` | `getAdvancedPromptOptimizationJobResponseSchema` | `src/models/get-advanced-prompt-optimization-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAdvancedPromptOptimizationJobs

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAdvancedPromptOptimizationJobs(request?: AdvancedPromptOptimizationJobs.ListAdvancedPromptOptimizationJobsRequest, options?: RequestOptions): ApiPromise<ListAdvancedPromptOptimizationJobsResponse, AdvancedPromptOptimizationJobs.ListAdvancedPromptOptimizationJobsError>`
- **Wire**: `GET /advanced-prompt-optimization-jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAdvancedPromptOptimizationJobsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AdvancedPromptOptimizationJobs.ListAdvancedPromptOptimizationJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdvancedPromptOptimizationJobs.ListAdvancedPromptOptimizationJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListAdvancedPromptOptimizationJobsResponse` | `listAdvancedPromptOptimizationJobsResponseSchema` | `src/models/list-advanced-prompt-optimization-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

