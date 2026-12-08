<!-- Generated file — do not edit; regenerated with the SDK. -->

# Retrievalinstructions — operations

Accessor: `client.retrievalinstructions` · Source: `src/resources/retrievalinstructions.ts` · 5 operations · Request and error types: namespace `Retrievalinstructions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRetrievalInstruction

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createRetrievalInstruction(request?: Retrievalinstructions.CreateRetrievalInstructionRequest, options?: RequestOptions): ApiPromise<CreateRetrievalInstructionResponse, Retrievalinstructions.CreateRetrievalInstructionError>`
- **Wire**: `POST /retrievalinstructions/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRetrievalInstructionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Retrievalinstructions.CreateRetrievalInstructionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Retrievalinstructions.CreateRetrievalInstructionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RetrievalinstructionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RetrievalinstructionsRequest` | `retrievalinstructionsRequestSchema` | `src/models/retrievalinstructions-request.ts` |
| `CreateRetrievalInstructionResponse` | `createRetrievalInstructionResponseSchema` | `src/models/create-retrieval-instruction-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deleteRetrievalInstruction

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRetrievalInstruction(request: Retrievalinstructions.DeleteRetrievalInstructionRequest, options?: RequestOptions): ApiPromise<DeleteRetrievalInstructionResponse, Retrievalinstructions.DeleteRetrievalInstructionError>`
- **Wire**: `DELETE /retrievalinstructions/{retrievalInstructionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRetrievalInstructionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Retrievalinstructions.DeleteRetrievalInstructionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Retrievalinstructions.DeleteRetrievalInstructionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `retrievalInstructionId` | `path` | `string` | yes |
| `retrievalInstructionVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRetrievalInstructionResponse` | `deleteRetrievalInstructionResponseSchema` | `src/models/delete-retrieval-instruction-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getRetrievalInstruction

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRetrievalInstruction(request: Retrievalinstructions.GetRetrievalInstructionRequest, options?: RequestOptions): ApiPromise<GetRetrievalInstructionResponse, Retrievalinstructions.GetRetrievalInstructionError>`
- **Wire**: `GET /retrievalinstructions/{retrievalInstructionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRetrievalInstructionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Retrievalinstructions.GetRetrievalInstructionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Retrievalinstructions.GetRetrievalInstructionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `retrievalInstructionId` | `path` | `string` | yes |
| `retrievalInstructionVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRetrievalInstructionResponse` | `getRetrievalInstructionResponseSchema` | `src/models/get-retrieval-instruction-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listRetrievalInstructions

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRetrievalInstructions(request?: Retrievalinstructions.ListRetrievalInstructionsRequest, options?: RequestOptions): ApiPromise<ListRetrievalInstructionsResponse, Retrievalinstructions.ListRetrievalInstructionsError>`
- **Wire**: `GET /retrievalinstructions/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRetrievalInstructionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Retrievalinstructions.ListRetrievalInstructionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Retrievalinstructions.ListRetrievalInstructionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `status` | `query` | `StatusListRetrievalInstructions` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListRetrievalInstructions` | `statusListRetrievalInstructionsSchema` | `src/models/status-list-retrieval-instructions.ts` |
| `ListRetrievalInstructionsResponse` | `listRetrievalInstructionsResponseSchema` | `src/models/list-retrieval-instructions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updateRetrievalInstruction

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateRetrievalInstruction(request: Retrievalinstructions.UpdateRetrievalInstructionRequest, options?: RequestOptions): ApiPromise<UpdateRetrievalInstructionResponse, Retrievalinstructions.UpdateRetrievalInstructionError>`
- **Wire**: `PUT /retrievalinstructions/{retrievalInstructionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRetrievalInstructionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Retrievalinstructions.UpdateRetrievalInstructionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Retrievalinstructions.UpdateRetrievalInstructionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `retrievalInstructionId` | `path` | `string` | yes |
| `body` | `body` | `RetrievalinstructionsRequestUpdateRetrievalInstruction` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RetrievalinstructionsRequestUpdateRetrievalInstruction` | `retrievalinstructionsRequestUpdateRetrievalInstructionSchema` | `src/models/retrievalinstructions-request-update-retrieval-instruction.ts` |
| `UpdateRetrievalInstructionResponse` | `updateRetrievalInstructionResponseSchema` | `src/models/update-retrieval-instruction-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

