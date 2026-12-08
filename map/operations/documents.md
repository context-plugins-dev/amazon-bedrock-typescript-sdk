<!-- Generated file — do not edit; regenerated with the SDK. -->

# Documents — operations

Accessor: `client.documents` · Source: `src/resources/documents.ts` · 4 operations · Request and error types: namespace `Documents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteKnowledgeBaseDocuments

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteKnowledgeBaseDocuments(request: Documents.DeleteKnowledgeBaseDocumentsRequest, options?: RequestOptions): ApiPromise<DeleteKnowledgeBaseDocumentsResponse, Documents.DeleteKnowledgeBaseDocumentsError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents/deleteDocuments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteKnowledgeBaseDocumentsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Documents.DeleteKnowledgeBaseDocumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DeleteKnowledgeBaseDocumentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesDocumentsDeleteDocumentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesDocumentsDeleteDocumentsRequest` | `knowledgebasesDatasourcesDocumentsDeleteDocumentsRequestSchema` | `src/models/knowledgebases-datasources-documents-delete-documents-request.ts` |
| `DeleteKnowledgeBaseDocumentsResponse` | `deleteKnowledgeBaseDocumentsResponseSchema` | `src/models/delete-knowledge-base-documents-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getKnowledgeBaseDocuments

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getKnowledgeBaseDocuments(request: Documents.GetKnowledgeBaseDocumentsRequest, options?: RequestOptions): ApiPromise<GetKnowledgeBaseDocumentsResponse, Documents.GetKnowledgeBaseDocumentsError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents/getDocuments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetKnowledgeBaseDocumentsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Documents.GetKnowledgeBaseDocumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.GetKnowledgeBaseDocumentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesDocumentsGetDocumentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesDocumentsGetDocumentsRequest` | `knowledgebasesDatasourcesDocumentsGetDocumentsRequestSchema` | `src/models/knowledgebases-datasources-documents-get-documents-request.ts` |
| `GetKnowledgeBaseDocumentsResponse` | `getKnowledgeBaseDocumentsResponseSchema` | `src/models/get-knowledge-base-documents-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### ingestKnowledgeBaseDocuments

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `ingestKnowledgeBaseDocuments(request: Documents.IngestKnowledgeBaseDocumentsRequest, options?: RequestOptions): ApiPromise<IngestKnowledgeBaseDocumentsResponse, Documents.IngestKnowledgeBaseDocumentsError>`
- **Wire**: `PUT /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `IngestKnowledgeBaseDocumentsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Documents.IngestKnowledgeBaseDocumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.IngestKnowledgeBaseDocumentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesDocumentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesDocumentsRequest` | `knowledgebasesDatasourcesDocumentsRequestSchema` | `src/models/knowledgebases-datasources-documents-request.ts` |
| `IngestKnowledgeBaseDocumentsResponse` | `ingestKnowledgeBaseDocumentsResponseSchema` | `src/models/ingest-knowledge-base-documents-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listKnowledgeBaseDocuments

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listKnowledgeBaseDocuments(request: Documents.ListKnowledgeBaseDocumentsRequest, options?: RequestOptions): ApiPromise<ListKnowledgeBaseDocumentsResponse, Documents.ListKnowledgeBaseDocumentsError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListKnowledgeBaseDocumentsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Documents.ListKnowledgeBaseDocumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.ListKnowledgeBaseDocumentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocuments` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocuments` | `knowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocumentsSchema` | `src/models/knowledgebases-datasources-documents-request-list-knowledge-base-documents.ts` |
| `ListKnowledgeBaseDocumentsResponse` | `listKnowledgeBaseDocumentsResponseSchema` | `src/models/list-knowledge-base-documents-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

