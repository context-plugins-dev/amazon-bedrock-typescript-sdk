<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataAutomationProjects — operations

Accessor: `client.dataAutomationProjects` · Source: `src/resources/data-automation-projects.ts` · 5 operations · Request and error types: namespace `DataAutomationProjects`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataAutomationProject

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDataAutomationProject(request?: DataAutomationProjects.CreateDataAutomationProjectRequest, options?: RequestOptions): ApiPromise<CreateDataAutomationProjectResponse, DataAutomationProjects.CreateDataAutomationProjectError>`
- **Wire**: `PUT /data-automation-projects/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataAutomationProjectResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationProjects.CreateDataAutomationProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationProjects.CreateDataAutomationProjectRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DataAutomationProjectsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataAutomationProjectsRequest` | `dataAutomationProjectsRequestSchema` | `src/models/data-automation-projects-request.ts` |
| `CreateDataAutomationProjectResponse` | `createDataAutomationProjectResponseSchema` | `src/models/create-data-automation-project-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### deleteDataAutomationProject

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDataAutomationProject(request: DataAutomationProjects.DeleteDataAutomationProjectRequest, options?: RequestOptions): ApiPromise<DeleteDataAutomationProjectResponse, DataAutomationProjects.DeleteDataAutomationProjectError>`
- **Wire**: `DELETE /data-automation-projects/{projectArn}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDataAutomationProjectResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationProjects.DeleteDataAutomationProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationProjects.DeleteDataAutomationProjectRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `projectArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDataAutomationProjectResponse` | `deleteDataAutomationProjectResponseSchema` | `src/models/delete-data-automation-project-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### getDataAutomationProject

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDataAutomationProject(request: DataAutomationProjects.GetDataAutomationProjectRequest, options?: RequestOptions): ApiPromise<GetDataAutomationProjectResponse, DataAutomationProjects.GetDataAutomationProjectError>`
- **Wire**: `POST /data-automation-projects/{projectArn}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetDataAutomationProjectResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationProjects.GetDataAutomationProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationProjects.GetDataAutomationProjectRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `projectArn` | `path` | `string` | yes |
| `body` | `body` | `DataAutomationProjectsRequestGetDataAutomationProject` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataAutomationProjectsRequestGetDataAutomationProject` | `dataAutomationProjectsRequestGetDataAutomationProjectSchema` | `src/models/data-automation-projects-request-get-data-automation-project.ts` |
| `GetDataAutomationProjectResponse` | `getDataAutomationProjectResponseSchema` | `src/models/get-data-automation-project-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### listDataAutomationProjects

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDataAutomationProjects(request?: DataAutomationProjects.ListDataAutomationProjectsRequest, options?: RequestOptions): ApiPromise<ListDataAutomationProjectsResponse, DataAutomationProjects.ListDataAutomationProjectsError>`
- **Wire**: `POST /data-automation-projects/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDataAutomationProjectsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationProjects.ListDataAutomationProjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationProjects.ListDataAutomationProjectsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DataAutomationProjectsRequestListDataAutomationProjects` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataAutomationProjectsRequestListDataAutomationProjects` | `dataAutomationProjectsRequestListDataAutomationProjectsSchema` | `src/models/data-automation-projects-request-list-data-automation-projects.ts` |
| `ListDataAutomationProjectsResponse` | `listDataAutomationProjectsResponseSchema` | `src/models/list-data-automation-projects-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### updateDataAutomationProject

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDataAutomationProject(request: DataAutomationProjects.UpdateDataAutomationProjectRequest, options?: RequestOptions): ApiPromise<UpdateDataAutomationProjectResponse, DataAutomationProjects.UpdateDataAutomationProjectError>`
- **Wire**: `PUT /data-automation-projects/{projectArn}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDataAutomationProjectResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationProjects.UpdateDataAutomationProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationProjects.UpdateDataAutomationProjectRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `projectArn` | `path` | `string` | yes |
| `body` | `body` | `DataAutomationProjectsRequestUpdateDataAutomationProject` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataAutomationProjectsRequestUpdateDataAutomationProject` | `dataAutomationProjectsRequestUpdateDataAutomationProjectSchema` | `src/models/data-automation-projects-request-update-data-automation-project.ts` |
| `UpdateDataAutomationProjectResponse` | `updateDataAutomationProjectResponseSchema` | `src/models/update-data-automation-project-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

