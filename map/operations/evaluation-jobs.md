<!-- Generated file — do not edit; regenerated with the SDK. -->

# EvaluationJobs — operations

Accessor: `client.evaluationJobs` · Source: `src/resources/evaluation-jobs.ts` · 4 operations · Request and error types: namespace `EvaluationJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchDeleteEvaluationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchDeleteEvaluationJob(request?: EvaluationJobs.BatchDeleteEvaluationJobRequest, options?: RequestOptions): ApiPromise<BatchDeleteEvaluationJobResponse, EvaluationJobs.BatchDeleteEvaluationJobApiError>`
- **Wire**: `POST /evaluation-jobs/batch-delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteEvaluationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `EvaluationJobs.BatchDeleteEvaluationJobApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvaluationJobs.BatchDeleteEvaluationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EvaluationJobsBatchDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluationJobsBatchDeleteRequest` | `evaluationJobsBatchDeleteRequestSchema` | `src/models/evaluation-jobs-batch-delete-request.ts` |
| `BatchDeleteEvaluationJobResponse` | `batchDeleteEvaluationJobResponseSchema` | `src/models/batch-delete-evaluation-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createEvaluationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createEvaluationJob(request?: EvaluationJobs.CreateEvaluationJobRequest, options?: RequestOptions): ApiPromise<CreateEvaluationJobResponse, EvaluationJobs.CreateEvaluationJobError>`
- **Wire**: `POST /evaluation-jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEvaluationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `EvaluationJobs.CreateEvaluationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvaluationJobs.CreateEvaluationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EvaluationJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluationJobsRequest` | `evaluationJobsRequestSchema` | `src/models/evaluation-jobs-request.ts` |
| `CreateEvaluationJobResponse` | `createEvaluationJobResponseSchema` | `src/models/create-evaluation-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getEvaluationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEvaluationJob(request: EvaluationJobs.GetEvaluationJobRequest, options?: RequestOptions): ApiPromise<GetEvaluationJobResponse, EvaluationJobs.GetEvaluationJobError>`
- **Wire**: `GET /evaluation-jobs/{jobIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvaluationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `EvaluationJobs.GetEvaluationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvaluationJobs.GetEvaluationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEvaluationJobResponse` | `getEvaluationJobResponseSchema` | `src/models/get-evaluation-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEvaluationJobs

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEvaluationJobs(request?: EvaluationJobs.ListEvaluationJobsRequest, options?: RequestOptions): ApiPromise<ListEvaluationJobsResponse, EvaluationJobs.ListEvaluationJobsError>`
- **Wire**: `GET /evaluation-jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEvaluationJobsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `EvaluationJobs.ListEvaluationJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvaluationJobs.ListEvaluationJobsRequest` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `creationTimeAfter` | `query` | `Date` (date-time) | no |
| `creationTimeBefore` | `query` | `Date` (date-time) | no |
| `statusEquals` | `query` | `StatusEqualsAmazonBedrockEvaluationJobsApi` | no |
| `applicationTypeEquals` | `query` | `ApplicationTypeEquals` | no |
| `nameContains` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusEqualsAmazonBedrockEvaluationJobsApi` | `statusEqualsAmazonBedrockEvaluationJobsApiSchema` | `src/models/status-equals-amazon-bedrock-evaluation-jobs-api.ts` |
| `ApplicationTypeEquals` | `applicationTypeEqualsSchema` | `src/models/application-type-equals.ts` |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListEvaluationJobsResponse` | `listEvaluationJobsResponseSchema` | `src/models/list-evaluation-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

