<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataSources — operations

Accessor: `client.dataSources` · Source: `src/resources/data-sources.ts` · 5 operations · Request and error types: namespace `DataSources`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataSource

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDataSource(request: DataSources.CreateDataSourceRequest, options?: RequestOptions): ApiPromise<CreateDataSourceResponse, DataSources.CreateDataSourceError>`
- **Wire**: `PUT /knowledgebases/{knowledgeBaseId}/datasources/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataSourceResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataSources.CreateDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.CreateDataSourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesRequest` | `knowledgebasesDatasourcesRequestSchema` | `src/models/knowledgebases-datasources-request.ts` |
| `CreateDataSourceResponse` | `createDataSourceResponseSchema` | `src/models/create-data-source-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deleteDataSource

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDataSource(request: DataSources.DeleteDataSourceRequest, options?: RequestOptions): ApiPromise<DeleteDataSourceResponse, DataSources.DeleteDataSourceError>`
- **Wire**: `DELETE /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDataSourceResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataSources.DeleteDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.DeleteDataSourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDataSourceResponse` | `deleteDataSourceResponseSchema` | `src/models/delete-data-source-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getDataSource

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDataSource(request: DataSources.GetDataSourceRequest, options?: RequestOptions): ApiPromise<GetDataSourceResponse, DataSources.GetDataSourceError>`
- **Wire**: `GET /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataSourceResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataSources.GetDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.GetDataSourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataSourceResponse` | `getDataSourceResponseSchema` | `src/models/get-data-source-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listDataSources

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDataSources(request: DataSources.ListDataSourcesRequest, options?: RequestOptions): ApiPromise<ListDataSourcesResponse, DataSources.ListDataSourcesError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/datasources/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDataSourcesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataSources.ListDataSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.ListDataSourcesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesRequestListDataSources` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesRequestListDataSources` | `knowledgebasesDatasourcesRequestListDataSourcesSchema` | `src/models/knowledgebases-datasources-request-list-data-sources.ts` |
| `ListDataSourcesResponse` | `listDataSourcesResponseSchema` | `src/models/list-data-sources-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updateDataSource

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDataSource(request: DataSources.UpdateDataSourceRequest, options?: RequestOptions): ApiPromise<UpdateDataSourceResponse, DataSources.UpdateDataSourceError>`
- **Wire**: `PUT /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDataSourceResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataSources.UpdateDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.UpdateDataSourceRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesRequestUpdateDataSource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesRequestUpdateDataSource` | `knowledgebasesDatasourcesRequestUpdateDataSourceSchema` | `src/models/knowledgebases-datasources-request-update-data-source.ts` |
| `UpdateDataSourceResponse` | `updateDataSourceResponseSchema` | `src/models/update-data-source-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

