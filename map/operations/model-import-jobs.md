<!-- Generated file — do not edit; regenerated with the SDK. -->

# ModelImportJobs — operations

Accessor: `client.modelImportJobs` · Source: `src/resources/model-import-jobs.ts` · 3 operations · Request and error types: namespace `ModelImportJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createModelImportJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createModelImportJob(request?: ModelImportJobs.CreateModelImportJobRequest, options?: RequestOptions): ApiPromise<CreateModelImportJobResponse, ModelImportJobs.CreateModelImportJobError>`
- **Wire**: `POST /model-import-jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateModelImportJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelImportJobs.CreateModelImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelImportJobs.CreateModelImportJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ModelImportJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelImportJobsRequest` | `modelImportJobsRequestSchema` | `src/models/model-import-jobs-request.ts` |
| `CreateModelImportJobResponse` | `createModelImportJobResponseSchema` | `src/models/create-model-import-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getModelImportJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getModelImportJob(request: ModelImportJobs.GetModelImportJobRequest, options?: RequestOptions): ApiPromise<GetModelImportJobResponse, ModelImportJobs.GetModelImportJobError>`
- **Wire**: `GET /model-import-jobs/{jobIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetModelImportJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelImportJobs.GetModelImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelImportJobs.GetModelImportJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetModelImportJobResponse` | `getModelImportJobResponseSchema` | `src/models/get-model-import-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listModelImportJobs

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listModelImportJobs(request?: ModelImportJobs.ListModelImportJobsRequest, options?: RequestOptions): ApiPromise<ListModelImportJobsResponse, ModelImportJobs.ListModelImportJobsError>`
- **Wire**: `GET /model-import-jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListModelImportJobsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelImportJobs.ListModelImportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelImportJobs.ListModelImportJobsRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `creationTimeAfter` | `query` | `Date` (date-time) | no |
| `creationTimeBefore` | `query` | `Date` (date-time) | no |
| `statusEquals` | `query` | `StatusEquals` | no |
| `nameContains` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusEquals` | `statusEqualsSchema` | `src/models/status-equals.ts` |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListModelImportJobsResponse` | `listModelImportJobsResponseSchema` | `src/models/list-model-import-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

