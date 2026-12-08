<!-- Generated file — do not edit; regenerated with the SDK. -->

# Blueprints — operations

Accessor: `client.blueprints` · Source: `src/resources/blueprints.ts` · 5 operations · Request and error types: namespace `Blueprints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBlueprint

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createBlueprint(request?: Blueprints.CreateBlueprintRequest, options?: RequestOptions): ApiPromise<CreateBlueprintResponse, Blueprints.CreateBlueprintError>`
- **Wire**: `PUT /blueprints/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBlueprintResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Blueprints.CreateBlueprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blueprints.CreateBlueprintRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BlueprintsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BlueprintsRequest` | `blueprintsRequestSchema` | `src/models/blueprints-request.ts` |
| `CreateBlueprintResponse` | `createBlueprintResponseSchema` | `src/models/create-blueprint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### deleteBlueprint

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteBlueprint(request: Blueprints.DeleteBlueprintRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Blueprints.DeleteBlueprintError>`
- **Wire**: `DELETE /blueprints/{blueprintArn}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Blueprints.DeleteBlueprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blueprints.DeleteBlueprintRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `blueprintArn` | `path` | `string` | yes |
| `blueprintVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### getBlueprint

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBlueprint(request: Blueprints.GetBlueprintRequest, options?: RequestOptions): ApiPromise<GetBlueprintResponse, Blueprints.GetBlueprintError>`
- **Wire**: `POST /blueprints/{blueprintArn}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBlueprintResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Blueprints.GetBlueprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blueprints.GetBlueprintRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `blueprintArn` | `path` | `string` | yes |
| `body` | `body` | `BlueprintsRequestGetBlueprint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BlueprintsRequestGetBlueprint` | `blueprintsRequestGetBlueprintSchema` | `src/models/blueprints-request-get-blueprint.ts` |
| `GetBlueprintResponse` | `getBlueprintResponseSchema` | `src/models/get-blueprint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### listBlueprints

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBlueprints(request?: Blueprints.ListBlueprintsRequest, options?: RequestOptions): ApiPromise<ListBlueprintsResponse, Blueprints.ListBlueprintsError>`
- **Wire**: `POST /blueprints/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListBlueprintsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Blueprints.ListBlueprintsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blueprints.ListBlueprintsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BlueprintsRequestListBlueprints` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BlueprintsRequestListBlueprints` | `blueprintsRequestListBlueprintsSchema` | `src/models/blueprints-request-list-blueprints.ts` |
| `ListBlueprintsResponse` | `listBlueprintsResponseSchema` | `src/models/list-blueprints-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### updateBlueprint

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateBlueprint(request: Blueprints.UpdateBlueprintRequest, options?: RequestOptions): ApiPromise<UpdateBlueprintResponse, Blueprints.UpdateBlueprintError>`
- **Wire**: `PUT /blueprints/{blueprintArn}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBlueprintResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Blueprints.UpdateBlueprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blueprints.UpdateBlueprintRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `blueprintArn` | `path` | `string` | yes |
| `body` | `body` | `BlueprintsRequestUpdateBlueprint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BlueprintsRequestUpdateBlueprint` | `blueprintsRequestUpdateBlueprintSchema` | `src/models/blueprints-request-update-blueprint.ts` |
| `UpdateBlueprintResponse` | `updateBlueprintResponseSchema` | `src/models/update-blueprint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

