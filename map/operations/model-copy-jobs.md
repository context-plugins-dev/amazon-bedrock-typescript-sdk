<!-- Generated file — do not edit; regenerated with the SDK. -->

# ModelCopyJobs — operations

Accessor: `client.modelCopyJobs` · Source: `src/resources/model-copy-jobs.ts` · 3 operations · Request and error types: namespace `ModelCopyJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createModelCopyJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createModelCopyJob(request?: ModelCopyJobs.CreateModelCopyJobRequest, options?: RequestOptions): ApiPromise<CreateModelCopyJobResponse, ModelCopyJobs.CreateModelCopyJobError>`
- **Wire**: `POST /model-copy-jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateModelCopyJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCopyJobs.CreateModelCopyJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyTagsException"` [400] `TooManyTagsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCopyJobs.CreateModelCopyJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ModelCopyJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelCopyJobsRequest` | `modelCopyJobsRequestSchema` | `src/models/model-copy-jobs-request.ts` |
| `CreateModelCopyJobResponse` | `createModelCopyJobResponseSchema` | `src/models/create-model-copy-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyTagsException` | `tooManyTagsExceptionSchema` | `src/models/too-many-tags-exception.ts` |

### getModelCopyJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getModelCopyJob(request: ModelCopyJobs.GetModelCopyJobRequest, options?: RequestOptions): ApiPromise<GetModelCopyJobResponse, ModelCopyJobs.GetModelCopyJobError>`
- **Wire**: `GET /model-copy-jobs/{jobArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetModelCopyJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCopyJobs.GetModelCopyJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCopyJobs.GetModelCopyJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetModelCopyJobResponse` | `getModelCopyJobResponseSchema` | `src/models/get-model-copy-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listModelCopyJobs

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listModelCopyJobs(request?: ModelCopyJobs.ListModelCopyJobsRequest, options?: RequestOptions): ApiPromise<ListModelCopyJobsResponse, ModelCopyJobs.ListModelCopyJobsError>`
- **Wire**: `GET /model-copy-jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListModelCopyJobsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCopyJobs.ListModelCopyJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCopyJobs.ListModelCopyJobsRequest` (10):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `creationTimeAfter` | `query` | `Date` (date-time) | no |
| `creationTimeBefore` | `query` | `Date` (date-time) | no |
| `statusEquals` | `query` | `StatusEquals` | no |
| `sourceAccountEquals` | `query` | `string` | no |
| `sourceModelArnEquals` | `query` | `string` | no |
| `outputModelNameContains` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusEquals` | `statusEqualsSchema` | `src/models/status-equals.ts` |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListModelCopyJobsResponse` | `listModelCopyJobsResponseSchema` | `src/models/list-model-copy-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

