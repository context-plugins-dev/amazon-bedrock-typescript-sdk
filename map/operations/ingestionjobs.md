<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ingestionjobs — operations

Accessor: `client.ingestionjobs` · Source: `src/resources/ingestionjobs.ts` · 3 operations · Request and error types: namespace `Ingestionjobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getIngestionJob

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIngestionJob(request: Ingestionjobs.GetIngestionJobRequest, options?: RequestOptions): ApiPromise<GetIngestionJobResponse, Ingestionjobs.GetIngestionJobError>`
- **Wire**: `GET /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/ingestionjobs/{ingestionJobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIngestionJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Ingestionjobs.GetIngestionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ingestionjobs.GetIngestionJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `ingestionJobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIngestionJobResponse` | `getIngestionJobResponseSchema` | `src/models/get-ingestion-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listIngestionJobs

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIngestionJobs(request: Ingestionjobs.ListIngestionJobsRequest, options?: RequestOptions): ApiPromise<ListIngestionJobsResponse, Ingestionjobs.ListIngestionJobsError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/ingestionjobs/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListIngestionJobsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Ingestionjobs.ListIngestionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ingestionjobs.ListIngestionJobsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesIngestionjobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesIngestionjobsRequest` | `knowledgebasesDatasourcesIngestionjobsRequestSchema` | `src/models/knowledgebases-datasources-ingestionjobs-request.ts` |
| `ListIngestionJobsResponse` | `listIngestionJobsResponseSchema` | `src/models/list-ingestion-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### startIngestionJob

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startIngestionJob(request: Ingestionjobs.StartIngestionJobRequest, options?: RequestOptions): ApiPromise<StartIngestionJobResponse, Ingestionjobs.StartIngestionJobError>`
- **Wire**: `PUT /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/ingestionjobs/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartIngestionJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Ingestionjobs.StartIngestionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ingestionjobs.StartIngestionJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesIngestionjobsRequestStartIngestionJob` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesIngestionjobsRequestStartIngestionJob` | `knowledgebasesDatasourcesIngestionjobsRequestStartIngestionJobSchema` | `src/models/knowledgebases-datasources-ingestionjobs-request-start-ingestion-job.ts` |
| `StartIngestionJobResponse` | `startIngestionJobResponseSchema` | `src/models/start-ingestion-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

