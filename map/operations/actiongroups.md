<!-- Generated file — do not edit; regenerated with the SDK. -->

# Actiongroups — operations

Accessor: `client.actiongroups` · Source: `src/resources/actiongroups.ts` · 5 operations · Request and error types: namespace `Actiongroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAgentActionGroup

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAgentActionGroup(request: Actiongroups.CreateAgentActionGroupRequest, options?: RequestOptions): ApiPromise<CreateAgentActionGroupResponse, Actiongroups.CreateAgentActionGroupError>`
- **Wire**: `PUT /agents/{agentId}/agentversions/{agentVersion}/actiongroups/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAgentActionGroupResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Actiongroups.CreateAgentActionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actiongroups.CreateAgentActionGroupRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentversionsActiongroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentversionsActiongroupsRequest` | `agentsAgentversionsActiongroupsRequestSchema` | `src/models/agents-agentversions-actiongroups-request.ts` |
| `CreateAgentActionGroupResponse` | `createAgentActionGroupResponseSchema` | `src/models/create-agent-action-group-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deleteAgentActionGroup

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAgentActionGroup(request: Actiongroups.DeleteAgentActionGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Actiongroups.DeleteAgentActionGroupError>`
- **Wire**: `DELETE /agents/{agentId}/agentversions/{agentVersion}/actiongroups/{actionGroupId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Actiongroups.DeleteAgentActionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actiongroups.DeleteAgentActionGroupRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `actionGroupId` | `path` | `string` | yes |
| `skipResourceInUseCheck` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getAgentActionGroup

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAgentActionGroup(request: Actiongroups.GetAgentActionGroupRequest, options?: RequestOptions): ApiPromise<GetAgentActionGroupResponse, Actiongroups.GetAgentActionGroupError>`
- **Wire**: `GET /agents/{agentId}/agentversions/{agentVersion}/actiongroups/{actionGroupId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentActionGroupResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Actiongroups.GetAgentActionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actiongroups.GetAgentActionGroupRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `actionGroupId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentActionGroupResponse` | `getAgentActionGroupResponseSchema` | `src/models/get-agent-action-group-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listAgentActionGroups

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAgentActionGroups(request: Actiongroups.ListAgentActionGroupsRequest, options?: RequestOptions): ApiPromise<ListAgentActionGroupsResponse, Actiongroups.ListAgentActionGroupsError>`
- **Wire**: `POST /agents/{agentId}/agentversions/{agentVersion}/actiongroups/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAgentActionGroupsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Actiongroups.ListAgentActionGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actiongroups.ListAgentActionGroupsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentversionsActiongroupsRequestListAgentActionGroups` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentversionsActiongroupsRequestListAgentActionGroups` | `agentsAgentversionsActiongroupsRequestListAgentActionGroupsSchema` | `src/models/agents-agentversions-actiongroups-request-list-agent-action-groups.ts` |
| `ListAgentActionGroupsResponse` | `listAgentActionGroupsResponseSchema` | `src/models/list-agent-action-groups-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updateAgentActionGroup

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAgentActionGroup(request: Actiongroups.UpdateAgentActionGroupRequest, options?: RequestOptions): ApiPromise<UpdateAgentActionGroupResponse, Actiongroups.UpdateAgentActionGroupError>`
- **Wire**: `PUT /agents/{agentId}/agentversions/{agentVersion}/actiongroups/{actionGroupId}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAgentActionGroupResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Actiongroups.UpdateAgentActionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actiongroups.UpdateAgentActionGroupRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `actionGroupId` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentversionsActiongroupsActionGroupIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentversionsActiongroupsActionGroupIdRequest` | `agentsAgentversionsActiongroupsActionGroupIdRequestSchema` | `src/models/agents-agentversions-actiongroups-action-group-id-request.ts` |
| `UpdateAgentActionGroupResponse` | `updateAgentActionGroupResponseSchema` | `src/models/update-agent-action-group-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

