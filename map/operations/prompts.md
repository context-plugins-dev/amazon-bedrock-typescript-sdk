<!-- Generated file — do not edit; regenerated with the SDK. -->

# Prompts — operations

Accessor: `client.prompts` · Source: `src/resources/prompts.ts` · 5 operations · Request and error types: namespace `Prompts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPrompt

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPrompt(request?: Prompts.CreatePromptRequest, options?: RequestOptions): ApiPromise<CreatePromptResponse, Prompts.CreatePromptError>`
- **Wire**: `POST /prompts/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePromptResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Prompts.CreatePromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.CreatePromptRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PromptsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PromptsRequest` | `promptsRequestSchema` | `src/models/prompts-request.ts` |
| `CreatePromptResponse` | `createPromptResponseSchema` | `src/models/create-prompt-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deletePrompt

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePrompt(request: Prompts.DeletePromptRequest, options?: RequestOptions): ApiPromise<DeletePromptResponse, Prompts.DeletePromptError>`
- **Wire**: `DELETE /prompts/{promptIdentifier}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePromptResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Prompts.DeletePromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.DeletePromptRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `promptIdentifier` | `path` | `string` | yes |
| `promptVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePromptResponse` | `deletePromptResponseSchema` | `src/models/delete-prompt-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getPrompt

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPrompt(request: Prompts.GetPromptRequest, options?: RequestOptions): ApiPromise<GetPromptResponse, Prompts.GetPromptError>`
- **Wire**: `GET /prompts/{promptIdentifier}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPromptResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Prompts.GetPromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.GetPromptRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `promptIdentifier` | `path` | `string` | yes |
| `promptVersion` | `query` | `string` | no |
| `includedData` | `query` | `IncludedData` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IncludedData` | `includedDataSchema` | `src/models/included-data.ts` |
| `GetPromptResponse` | `getPromptResponseSchema` | `src/models/get-prompt-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listPrompts

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPrompts(request?: Prompts.ListPromptsRequest, options?: RequestOptions): ApiPromise<ListPromptsResponse, Prompts.ListPromptsError>`
- **Wire**: `GET /prompts/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPromptsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Prompts.ListPromptsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.ListPromptsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `promptIdentifier` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPromptsResponse` | `listPromptsResponseSchema` | `src/models/list-prompts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updatePrompt

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePrompt(request: Prompts.UpdatePromptRequest, options?: RequestOptions): ApiPromise<UpdatePromptResponse, Prompts.UpdatePromptError>`
- **Wire**: `PUT /prompts/{promptIdentifier}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePromptResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Prompts.UpdatePromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.UpdatePromptRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `promptIdentifier` | `path` | `string` | yes |
| `body` | `body` | `PromptsRequestUpdatePrompt` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PromptsRequestUpdatePrompt` | `promptsRequestUpdatePromptSchema` | `src/models/prompts-request-update-prompt.ts` |
| `UpdatePromptResponse` | `updatePromptResponseSchema` | `src/models/update-prompt-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

