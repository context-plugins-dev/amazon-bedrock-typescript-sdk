<!-- Generated file — do not edit; regenerated with the SDK. -->

# Examples — operations

Accessor: `client.examples` · Source: `src/resources/examples.ts` · 4 operations · Request and error types: namespace `Examples`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addDatasetExamples

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addDatasetExamples(request: Examples.AddDatasetExamplesRequest, options?: RequestOptions): ApiPromise<AddDatasetExamplesResponse, Examples.AddDatasetExamplesError>`
- **Wire**: `POST /datasets/{datasetId}/examples/add`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddDatasetExamplesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Examples.AddDatasetExamplesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Examples.AddDatasetExamplesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DatasetsExamplesAddRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsExamplesAddRequest` | `datasetsExamplesAddRequestSchema` | `src/models/datasets-examples-add-request.ts` |
| `AddDatasetExamplesResponse` | `addDatasetExamplesResponseSchema` | `src/models/add-dataset-examples-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteDatasetExamples

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDatasetExamples(request: Examples.DeleteDatasetExamplesRequest, options?: RequestOptions): ApiPromise<DeleteDatasetExamplesResponse, Examples.DeleteDatasetExamplesError>`
- **Wire**: `POST /datasets/{datasetId}/examples/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDatasetExamplesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Examples.DeleteDatasetExamplesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Examples.DeleteDatasetExamplesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DatasetsExamplesDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsExamplesDeleteRequest` | `datasetsExamplesDeleteRequestSchema` | `src/models/datasets-examples-delete-request.ts` |
| `DeleteDatasetExamplesResponse` | `deleteDatasetExamplesResponseSchema` | `src/models/delete-dataset-examples-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listDatasetExamples

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDatasetExamples(request: Examples.ListDatasetExamplesRequest, options?: RequestOptions): ApiPromise<ListDatasetExamplesResponse, Examples.ListDatasetExamplesError>`
- **Wire**: `GET /datasets/{datasetId}/examples`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDatasetExamplesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Examples.ListDatasetExamplesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Examples.ListDatasetExamplesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `datasetVersion` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDatasetExamplesResponse` | `listDatasetExamplesResponseSchema` | `src/models/list-dataset-examples-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateDatasetExamples

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDatasetExamples(request: Examples.UpdateDatasetExamplesRequest, options?: RequestOptions): ApiPromise<UpdateDatasetExamplesResponse, Examples.UpdateDatasetExamplesError>`
- **Wire**: `POST /datasets/{datasetId}/examples/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDatasetExamplesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Examples.UpdateDatasetExamplesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Examples.UpdateDatasetExamplesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DatasetsExamplesUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsExamplesUpdateRequest` | `datasetsExamplesUpdateRequestSchema` | `src/models/datasets-examples-update-request.ts` |
| `UpdateDatasetExamplesResponse` | `updateDatasetExamplesResponseSchema` | `src/models/update-dataset-examples-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

