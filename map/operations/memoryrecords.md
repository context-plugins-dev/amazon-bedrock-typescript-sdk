<!-- Generated file — do not edit; regenerated with the SDK. -->

# Memoryrecords — operations

Accessor: `client.memoryrecords` · Source: `src/resources/memoryrecords.ts` · 6 operations · Request and error types: namespace `Memoryrecords`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchCreateMemoryRecords

- **Signature**: `batchCreateMemoryRecords(request: Memoryrecords.BatchCreateMemoryRecordsRequest, options?: RequestOptions): ApiPromise<BatchCreateMemoryRecordsOutput, Memoryrecords.BatchCreateMemoryRecordsError>`
- **Wire**: `POST /memories/{memoryId}/memoryRecords/batchCreate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchCreateMemoryRecordsOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memoryrecords.BatchCreateMemoryRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memoryrecords.BatchCreateMemoryRecordsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesMemoryRecordsBatchCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesMemoryRecordsBatchCreateRequest` | `memoriesMemoryRecordsBatchCreateRequestSchema` | `src/models/memories-memory-records-batch-create-request.ts` |
| `BatchCreateMemoryRecordsOutput` | `batchCreateMemoryRecordsOutputSchema` | `src/models/batch-create-memory-records-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### batchDeleteMemoryRecords

- **Signature**: `batchDeleteMemoryRecords(request: Memoryrecords.BatchDeleteMemoryRecordsRequest, options?: RequestOptions): ApiPromise<BatchDeleteMemoryRecordsOutput, Memoryrecords.BatchDeleteMemoryRecordsError>`
- **Wire**: `POST /memories/{memoryId}/memoryRecords/batchDelete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteMemoryRecordsOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memoryrecords.BatchDeleteMemoryRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memoryrecords.BatchDeleteMemoryRecordsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesMemoryRecordsBatchDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesMemoryRecordsBatchDeleteRequest` | `memoriesMemoryRecordsBatchDeleteRequestSchema` | `src/models/memories-memory-records-batch-delete-request.ts` |
| `BatchDeleteMemoryRecordsOutput` | `batchDeleteMemoryRecordsOutputSchema` | `src/models/batch-delete-memory-records-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### batchUpdateMemoryRecords

- **Signature**: `batchUpdateMemoryRecords(request: Memoryrecords.BatchUpdateMemoryRecordsRequest, options?: RequestOptions): ApiPromise<BatchUpdateMemoryRecordsOutput, Memoryrecords.BatchUpdateMemoryRecordsError>`
- **Wire**: `POST /memories/{memoryId}/memoryRecords/batchUpdate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateMemoryRecordsOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memoryrecords.BatchUpdateMemoryRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memoryrecords.BatchUpdateMemoryRecordsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesMemoryRecordsBatchUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesMemoryRecordsBatchUpdateRequest` | `memoriesMemoryRecordsBatchUpdateRequestSchema` | `src/models/memories-memory-records-batch-update-request.ts` |
| `BatchUpdateMemoryRecordsOutput` | `batchUpdateMemoryRecordsOutputSchema` | `src/models/batch-update-memory-records-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### deleteMemoryRecord

- **Signature**: `deleteMemoryRecord(request: Memoryrecords.DeleteMemoryRecordRequest, options?: RequestOptions): ApiPromise<DeleteMemoryRecordOutput, Memoryrecords.DeleteMemoryRecordError>`
- **Wire**: `DELETE /memories/{memoryId}/memoryRecords/{memoryRecordId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMemoryRecordOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memoryrecords.DeleteMemoryRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memoryrecords.DeleteMemoryRecordRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `memoryRecordId` | `path` | `string` | yes |
| `namespace` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteMemoryRecordOutput` | `deleteMemoryRecordOutputSchema` | `src/models/delete-memory-record-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### getMemoryRecord

- **Signature**: `getMemoryRecord(request: Memoryrecords.GetMemoryRecordRequest, options?: RequestOptions): ApiPromise<GetMemoryRecordOutput, Memoryrecords.GetMemoryRecordError>`
- **Wire**: `GET /memories/{memoryId}/memoryRecord/{memoryRecordId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMemoryRecordOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memoryrecords.GetMemoryRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memoryrecords.GetMemoryRecordRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `memoryRecordId` | `path` | `string` | yes |
| `namespace` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMemoryRecordOutput` | `getMemoryRecordOutputSchema` | `src/models/get-memory-record-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### listMemoryRecords

- **Signature**: `listMemoryRecords(request: Memoryrecords.ListMemoryRecordsRequest, options?: RequestOptions): ApiPromise<ListMemoryRecordsOutput, Memoryrecords.ListMemoryRecordsError>`
- **Wire**: `POST /memories/{memoryId}/memoryRecords`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListMemoryRecordsOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memoryrecords.ListMemoryRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memoryrecords.ListMemoryRecordsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesMemoryRecordsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesMemoryRecordsRequest` | `memoriesMemoryRecordsRequestSchema` | `src/models/memories-memory-records-request.ts` |
| `ListMemoryRecordsOutput` | `listMemoryRecordsOutputSchema` | `src/models/list-memory-records-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

