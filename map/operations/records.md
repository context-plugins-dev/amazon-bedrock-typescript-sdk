<!-- Generated file — do not edit; regenerated with the SDK. -->

# Records — operations

Accessor: `client.records` · Source: `src/resources/records.ts` · 5 operations · Request and error types: namespace `Records`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRegistryRecord

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createRegistryRecord(request: Records.CreateRegistryRecordRequest, options?: RequestOptions): ApiPromise<CreateRegistryRecordResponse, Records.CreateRegistryRecordError>`
- **Wire**: `POST /registries/{registryId}/records`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRegistryRecordResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Records.CreateRegistryRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.CreateRegistryRecordRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |
| `body` | `body` | `RegistriesRecordsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegistriesRecordsRequest` | `registriesRecordsRequestSchema` | `src/models/registries-records-request.ts` |
| `CreateRegistryRecordResponse` | `createRegistryRecordResponseSchema` | `src/models/create-registry-record-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteRegistryRecord

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRegistryRecord(request: Records.DeleteRegistryRecordRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Records.DeleteRegistryRecordError>`
- **Wire**: `DELETE /registries/{registryId}/records/{recordId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Records.DeleteRegistryRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.DeleteRegistryRecordRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |
| `recordId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getRegistryRecord

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRegistryRecord(request: Records.GetRegistryRecordRequest, options?: RequestOptions): ApiPromise<GetRegistryRecordResponse, Records.GetRegistryRecordError>`
- **Wire**: `GET /registries/{registryId}/records/{recordId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRegistryRecordResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Records.GetRegistryRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.GetRegistryRecordRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |
| `recordId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRegistryRecordResponse` | `getRegistryRecordResponseSchema` | `src/models/get-registry-record-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listRegistryRecords

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRegistryRecords(request: Records.ListRegistryRecordsRequest, options?: RequestOptions): ApiPromise<ListRegistryRecordsResponse, Records.ListRegistryRecordsError>`
- **Wire**: `GET /registries/{registryId}/records`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRegistryRecordsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Records.ListRegistryRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.ListRegistryRecordsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `name` | `query` | `string` | no |
| `status` | `query` | `StatusListRegistryRecords` | no |
| `descriptorType` | `query` | `DescriptorTypeListRegistryRecords` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListRegistryRecords` | `statusListRegistryRecordsSchema` | `src/models/status-list-registry-records.ts` |
| `DescriptorTypeListRegistryRecords` | `descriptorTypeListRegistryRecordsSchema` | `src/models/descriptor-type-list-registry-records.ts` |
| `ListRegistryRecordsResponse` | `listRegistryRecordsResponseSchema` | `src/models/list-registry-records-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateRegistryRecord

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateRegistryRecord(request: Records.UpdateRegistryRecordRequest, options?: RequestOptions): ApiPromise<UpdateRegistryRecordResponse, Records.UpdateRegistryRecordError>`
- **Wire**: `PATCH /registries/{registryId}/records/{recordId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRegistryRecordResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Records.UpdateRegistryRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.UpdateRegistryRecordRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |
| `recordId` | `path` | `string` | yes |
| `body` | `body` | `RegistriesRecordsRequestUpdateRegistryRecord` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegistriesRecordsRequestUpdateRegistryRecord` | `registriesRecordsRequestUpdateRegistryRecordSchema` | `src/models/registries-records-request-update-registry-record.ts` |
| `UpdateRegistryRecordResponse` | `updateRegistryRecordResponseSchema` | `src/models/update-registry-record-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

