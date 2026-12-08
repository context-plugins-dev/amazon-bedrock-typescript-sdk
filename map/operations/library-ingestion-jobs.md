<!-- Generated file — do not edit; regenerated with the SDK. -->

# LibraryIngestionJobs — operations

Accessor: `client.libraryIngestionJobs` · Source: `src/resources/library-ingestion-jobs.ts` · 3 operations · Request and error types: namespace `LibraryIngestionJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getDataAutomationLibraryIngestionJob

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDataAutomationLibraryIngestionJob(request: LibraryIngestionJobs.GetDataAutomationLibraryIngestionJobRequest, options?: RequestOptions): ApiPromise<GetDataAutomationLibraryIngestionJobResponse, LibraryIngestionJobs.GetDataAutomationLibraryIngestionJobError>`
- **Wire**: `POST /data-automation-libraries/{libraryArn}/library-ingestion-jobs/{jobArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetDataAutomationLibraryIngestionJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `LibraryIngestionJobs.GetDataAutomationLibraryIngestionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LibraryIngestionJobs.GetDataAutomationLibraryIngestionJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `libraryArn` | `path` | `string` | yes |
| `jobArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataAutomationLibraryIngestionJobResponse` | `getDataAutomationLibraryIngestionJobResponseSchema` | `src/models/get-data-automation-library-ingestion-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### invokeDataAutomationLibraryIngestionJob

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeDataAutomationLibraryIngestionJob(request: LibraryIngestionJobs.InvokeDataAutomationLibraryIngestionJobRequest, options?: RequestOptions): ApiPromise<InvokeDataAutomationLibraryIngestionJobResponse, LibraryIngestionJobs.InvokeDataAutomationLibraryIngestionJobError>`
- **Wire**: `PUT /data-automation-libraries/{libraryArn}/library-ingestion-jobs/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeDataAutomationLibraryIngestionJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `LibraryIngestionJobs.InvokeDataAutomationLibraryIngestionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LibraryIngestionJobs.InvokeDataAutomationLibraryIngestionJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `libraryArn` | `path` | `string` | yes |
| `body` | `body` | `DataAutomationLibrariesLibraryIngestionJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataAutomationLibrariesLibraryIngestionJobsRequest` | `dataAutomationLibrariesLibraryIngestionJobsRequestSchema` | `src/models/data-automation-libraries-library-ingestion-jobs-request.ts` |
| `InvokeDataAutomationLibraryIngestionJobResponse` | `invokeDataAutomationLibraryIngestionJobResponseSchema` | `src/models/invoke-data-automation-library-ingestion-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### listDataAutomationLibraryIngestionJobs

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDataAutomationLibraryIngestionJobs(request: LibraryIngestionJobs.ListDataAutomationLibraryIngestionJobsRequest, options?: RequestOptions): ApiPromise<ListDataAutomationLibraryIngestionJobsResponse, LibraryIngestionJobs.ListDataAutomationLibraryIngestionJobsError>`
- **Wire**: `POST /data-automation-libraries/{libraryArn}/library-ingestion-jobs/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDataAutomationLibraryIngestionJobsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `LibraryIngestionJobs.ListDataAutomationLibraryIngestionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LibraryIngestionJobs.ListDataAutomationLibraryIngestionJobsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `libraryArn` | `path` | `string` | yes |
| `body` | `body` | `DataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobs` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobs` | `dataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobsSchema` | `src/models/data-automation-libraries-library-ingestion-jobs-request-list-data-automation-library-ingestion-jobs.ts` |
| `ListDataAutomationLibraryIngestionJobsResponse` | `listDataAutomationLibraryIngestionJobsResponseSchema` | `src/models/list-data-automation-library-ingestion-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

