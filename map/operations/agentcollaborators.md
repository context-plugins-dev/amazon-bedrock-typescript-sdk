<!-- Generated file — do not edit; regenerated with the SDK. -->

# Agentcollaborators — operations

Accessor: `client.agentcollaborators` · Source: `src/resources/agentcollaborators.ts` · 5 operations · Request and error types: namespace `Agentcollaborators`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAgentCollaborator

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateAgentCollaborator(request: Agentcollaborators.AssociateAgentCollaboratorRequest, options?: RequestOptions): ApiPromise<AssociateAgentCollaboratorResponse, Agentcollaborators.AssociateAgentCollaboratorError>`
- **Wire**: `PUT /agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateAgentCollaboratorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentcollaborators.AssociateAgentCollaboratorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentcollaborators.AssociateAgentCollaboratorRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentversionsAgentcollaboratorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentversionsAgentcollaboratorsRequest` | `agentsAgentversionsAgentcollaboratorsRequestSchema` | `src/models/agents-agentversions-agentcollaborators-request.ts` |
| `AssociateAgentCollaboratorResponse` | `associateAgentCollaboratorResponseSchema` | `src/models/associate-agent-collaborator-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### disassociateAgentCollaborator

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateAgentCollaborator(request: Agentcollaborators.DisassociateAgentCollaboratorRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Agentcollaborators.DisassociateAgentCollaboratorError>`
- **Wire**: `DELETE /agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/{collaboratorId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentcollaborators.DisassociateAgentCollaboratorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentcollaborators.DisassociateAgentCollaboratorRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `collaboratorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getAgentCollaborator

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAgentCollaborator(request: Agentcollaborators.GetAgentCollaboratorRequest, options?: RequestOptions): ApiPromise<GetAgentCollaboratorResponse, Agentcollaborators.GetAgentCollaboratorError>`
- **Wire**: `GET /agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/{collaboratorId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentCollaboratorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentcollaborators.GetAgentCollaboratorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentcollaborators.GetAgentCollaboratorRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `collaboratorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentCollaboratorResponse` | `getAgentCollaboratorResponseSchema` | `src/models/get-agent-collaborator-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listAgentCollaborators

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAgentCollaborators(request: Agentcollaborators.ListAgentCollaboratorsRequest, options?: RequestOptions): ApiPromise<ListAgentCollaboratorsResponse, Agentcollaborators.ListAgentCollaboratorsError>`
- **Wire**: `POST /agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAgentCollaboratorsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentcollaborators.ListAgentCollaboratorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentcollaborators.ListAgentCollaboratorsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentversionsAgentcollaboratorsRequestListAgentCollaborators` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentversionsAgentcollaboratorsRequestListAgentCollaborators` | `agentsAgentversionsAgentcollaboratorsRequestListAgentCollaboratorsSchema` | `src/models/agents-agentversions-agentcollaborators-request-list-agent-collaborators.ts` |
| `ListAgentCollaboratorsResponse` | `listAgentCollaboratorsResponseSchema` | `src/models/list-agent-collaborators-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updateAgentCollaborator

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAgentCollaborator(request: Agentcollaborators.UpdateAgentCollaboratorRequest, options?: RequestOptions): ApiPromise<UpdateAgentCollaboratorResponse, Agentcollaborators.UpdateAgentCollaboratorError>`
- **Wire**: `PUT /agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/{collaboratorId}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAgentCollaboratorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentcollaborators.UpdateAgentCollaboratorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentcollaborators.UpdateAgentCollaboratorRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `collaboratorId` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentversionsAgentcollaboratorsCollaboratorIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentversionsAgentcollaboratorsCollaboratorIdRequest` | `agentsAgentversionsAgentcollaboratorsCollaboratorIdRequestSchema` | `src/models/agents-agentversions-agentcollaborators-collaborator-id-request.ts` |
| `UpdateAgentCollaboratorResponse` | `updateAgentCollaboratorResponseSchema` | `src/models/update-agent-collaborator-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

