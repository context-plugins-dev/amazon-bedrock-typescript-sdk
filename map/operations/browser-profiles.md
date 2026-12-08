<!-- Generated file — do not edit; regenerated with the SDK. -->

# BrowserProfiles — operations

Accessor: `client.browserProfiles` · Source: `src/resources/browser-profiles.ts` · 4 operations · Request and error types: namespace `BrowserProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBrowserProfile

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createBrowserProfile(request?: BrowserProfiles.CreateBrowserProfileRequest, options?: RequestOptions): ApiPromise<CreateBrowserProfileResponse, BrowserProfiles.CreateBrowserProfileError>`
- **Wire**: `PUT /browser-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBrowserProfileResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `BrowserProfiles.CreateBrowserProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BrowserProfiles.CreateBrowserProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BrowserProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowserProfilesRequest` | `browserProfilesRequestSchema` | `src/models/browser-profiles-request.ts` |
| `CreateBrowserProfileResponse` | `createBrowserProfileResponseSchema` | `src/models/create-browser-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteBrowserProfile

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteBrowserProfile(request: BrowserProfiles.DeleteBrowserProfileRequest, options?: RequestOptions): ApiPromise<DeleteBrowserProfileResponse, BrowserProfiles.DeleteBrowserProfileError>`
- **Wire**: `DELETE /browser-profiles/{profileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteBrowserProfileResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `BrowserProfiles.DeleteBrowserProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BrowserProfiles.DeleteBrowserProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profileId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteBrowserProfileResponse` | `deleteBrowserProfileResponseSchema` | `src/models/delete-browser-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getBrowserProfile

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBrowserProfile(request: BrowserProfiles.GetBrowserProfileRequest, options?: RequestOptions): ApiPromise<GetBrowserProfileResponse, BrowserProfiles.GetBrowserProfileError>`
- **Wire**: `GET /browser-profiles/{profileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBrowserProfileResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `BrowserProfiles.GetBrowserProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BrowserProfiles.GetBrowserProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBrowserProfileResponse` | `getBrowserProfileResponseSchema` | `src/models/get-browser-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listBrowserProfiles

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBrowserProfiles(request?: BrowserProfiles.ListBrowserProfilesRequest, options?: RequestOptions): ApiPromise<ListBrowserProfilesResponse, BrowserProfiles.ListBrowserProfilesError>`
- **Wire**: `POST /browser-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListBrowserProfilesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `BrowserProfiles.ListBrowserProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BrowserProfiles.ListBrowserProfilesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `BrowserProfilesRequestListBrowserProfiles` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowserProfilesRequestListBrowserProfiles` | `browserProfilesRequestListBrowserProfilesSchema` | `src/models/browser-profiles-request-list-browser-profiles.ts` |
| `ListBrowserProfilesResponse` | `listBrowserProfilesResponseSchema` | `src/models/list-browser-profiles-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

