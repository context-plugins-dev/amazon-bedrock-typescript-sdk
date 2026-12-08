<!-- Generated file — do not edit; regenerated with the SDK. -->

# InferenceProfiles — operations

Accessor: `client.inferenceProfiles` · Source: `src/resources/inference-profiles.ts` · 4 operations · Request and error types: namespace `InferenceProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createInferenceProfile

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createInferenceProfile(request?: InferenceProfiles.CreateInferenceProfileRequest, options?: RequestOptions): ApiPromise<CreateInferenceProfileResponse, InferenceProfiles.CreateInferenceProfileError>`
- **Wire**: `POST /inference-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateInferenceProfileResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `InferenceProfiles.CreateInferenceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InferenceProfiles.CreateInferenceProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InferenceProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InferenceProfilesRequest` | `inferenceProfilesRequestSchema` | `src/models/inference-profiles-request.ts` |
| `CreateInferenceProfileResponse` | `createInferenceProfileResponseSchema` | `src/models/create-inference-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteInferenceProfile

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteInferenceProfile(request: InferenceProfiles.DeleteInferenceProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, InferenceProfiles.DeleteInferenceProfileError>`
- **Wire**: `DELETE /inference-profiles/{inferenceProfileIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `InferenceProfiles.DeleteInferenceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InferenceProfiles.DeleteInferenceProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `inferenceProfileIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getInferenceProfile

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInferenceProfile(request: InferenceProfiles.GetInferenceProfileRequest, options?: RequestOptions): ApiPromise<GetInferenceProfileResponse, InferenceProfiles.GetInferenceProfileError>`
- **Wire**: `GET /inference-profiles/{inferenceProfileIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInferenceProfileResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `InferenceProfiles.GetInferenceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InferenceProfiles.GetInferenceProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `inferenceProfileIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInferenceProfileResponse` | `getInferenceProfileResponseSchema` | `src/models/get-inference-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listInferenceProfiles

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInferenceProfiles(request?: InferenceProfiles.ListInferenceProfilesRequest, options?: RequestOptions): ApiPromise<ListInferenceProfilesResponse, InferenceProfiles.ListInferenceProfilesError>`
- **Wire**: `GET /inference-profiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInferenceProfilesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `InferenceProfiles.ListInferenceProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InferenceProfiles.ListInferenceProfilesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `type` | `query` | `TypeListInferenceProfiles` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeListInferenceProfiles` | `typeListInferenceProfilesSchema` | `src/models/type-list-inference-profiles.ts` |
| `ListInferenceProfilesResponse` | `listInferenceProfilesResponseSchema` | `src/models/list-inference-profiles-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

