<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataAutomationLibraries — operations

Accessor: `client.dataAutomationLibraries` · Source: `src/resources/data-automation-libraries.ts` · 5 operations · Request and error types: namespace `DataAutomationLibraries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataAutomationLibrary

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDataAutomationLibrary(request?: DataAutomationLibraries.CreateDataAutomationLibraryRequest, options?: RequestOptions): ApiPromise<CreateDataAutomationLibraryResponse, DataAutomationLibraries.CreateDataAutomationLibraryError>`
- **Wire**: `PUT /data-automation-libraries/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataAutomationLibraryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationLibraries.CreateDataAutomationLibraryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationLibraries.CreateDataAutomationLibraryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DataAutomationLibrariesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataAutomationLibrariesRequest` | `dataAutomationLibrariesRequestSchema` | `src/models/data-automation-libraries-request.ts` |
| `CreateDataAutomationLibraryResponse` | `createDataAutomationLibraryResponseSchema` | `src/models/create-data-automation-library-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### deleteDataAutomationLibrary

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDataAutomationLibrary(request: DataAutomationLibraries.DeleteDataAutomationLibraryRequest, options?: RequestOptions): ApiPromise<DeleteDataAutomationLibraryResponse, DataAutomationLibraries.DeleteDataAutomationLibraryError>`
- **Wire**: `DELETE /data-automation-libraries/{libraryArn}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDataAutomationLibraryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationLibraries.DeleteDataAutomationLibraryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationLibraries.DeleteDataAutomationLibraryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `libraryArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDataAutomationLibraryResponse` | `deleteDataAutomationLibraryResponseSchema` | `src/models/delete-data-automation-library-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### getDataAutomationLibrary

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDataAutomationLibrary(request: DataAutomationLibraries.GetDataAutomationLibraryRequest, options?: RequestOptions): ApiPromise<GetDataAutomationLibraryResponse, DataAutomationLibraries.GetDataAutomationLibraryError>`
- **Wire**: `POST /data-automation-libraries/{libraryArn}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetDataAutomationLibraryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationLibraries.GetDataAutomationLibraryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationLibraries.GetDataAutomationLibraryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `libraryArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataAutomationLibraryResponse` | `getDataAutomationLibraryResponseSchema` | `src/models/get-data-automation-library-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### listDataAutomationLibraries

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDataAutomationLibraries(request?: DataAutomationLibraries.ListDataAutomationLibrariesRequest, options?: RequestOptions): ApiPromise<ListDataAutomationLibrariesResponse, DataAutomationLibraries.ListDataAutomationLibrariesError>`
- **Wire**: `POST /data-automation-libraries/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDataAutomationLibrariesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationLibraries.ListDataAutomationLibrariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationLibraries.ListDataAutomationLibrariesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DataAutomationLibrariesRequestListDataAutomationLibraries` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataAutomationLibrariesRequestListDataAutomationLibraries` | `dataAutomationLibrariesRequestListDataAutomationLibrariesSchema` | `src/models/data-automation-libraries-request-list-data-automation-libraries.ts` |
| `ListDataAutomationLibrariesResponse` | `listDataAutomationLibrariesResponseSchema` | `src/models/list-data-automation-libraries-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### updateDataAutomationLibrary

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDataAutomationLibrary(request: DataAutomationLibraries.UpdateDataAutomationLibraryRequest, options?: RequestOptions): ApiPromise<UpdateDataAutomationLibraryResponse, DataAutomationLibraries.UpdateDataAutomationLibraryError>`
- **Wire**: `PUT /data-automation-libraries/{libraryArn}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDataAutomationLibraryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `DataAutomationLibraries.UpdateDataAutomationLibraryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataAutomationLibraries.UpdateDataAutomationLibraryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `libraryArn` | `path` | `string` | yes |
| `body` | `body` | `DataAutomationLibrariesRequestUpdateDataAutomationLibrary` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataAutomationLibrariesRequestUpdateDataAutomationLibrary` | `dataAutomationLibrariesRequestUpdateDataAutomationLibrarySchema` | `src/models/data-automation-libraries-request-update-data-automation-library.ts` |
| `UpdateDataAutomationLibraryResponse` | `updateDataAutomationLibraryResponseSchema` | `src/models/update-data-automation-library-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

