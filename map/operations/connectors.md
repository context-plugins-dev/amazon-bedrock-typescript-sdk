<!-- Generated file — do not edit; regenerated with the SDK. -->

# Connectors — operations

Accessor: `client.connectors` · Source: `src/resources/connectors.ts` · 4 operations · Request and error types: namespace `Connectors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPaymentConnector

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPaymentConnector(request: Connectors.CreatePaymentConnectorRequest, options?: RequestOptions): ApiPromise<CreatePaymentConnectorResponse, Connectors.CreatePaymentConnectorError>`
- **Wire**: `POST /payments/managers/{paymentManagerId}/connectors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePaymentConnectorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Connectors.CreatePaymentConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.CreatePaymentConnectorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `paymentManagerId` | `path` | `string` | yes |
| `body` | `body` | `PaymentsManagersConnectorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsManagersConnectorsRequest` | `paymentsManagersConnectorsRequestSchema` | `src/models/payments-managers-connectors-request.ts` |
| `CreatePaymentConnectorResponse` | `createPaymentConnectorResponseSchema` | `src/models/create-payment-connector-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deletePaymentConnector

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePaymentConnector(request: Connectors.DeletePaymentConnectorRequest, options?: RequestOptions): ApiPromise<DeletePaymentConnectorResponse, Connectors.DeletePaymentConnectorError>`
- **Wire**: `DELETE /payments/managers/{paymentManagerId}/connectors/{paymentConnectorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePaymentConnectorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Connectors.DeletePaymentConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.DeletePaymentConnectorRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `paymentManagerId` | `path` | `string` | yes |
| `paymentConnectorId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePaymentConnectorResponse` | `deletePaymentConnectorResponseSchema` | `src/models/delete-payment-connector-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getPaymentConnector

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPaymentConnector(request: Connectors.GetPaymentConnectorRequest, options?: RequestOptions): ApiPromise<GetPaymentConnectorResponse, Connectors.GetPaymentConnectorError>`
- **Wire**: `GET /payments/managers/{paymentManagerId}/connectors/{paymentConnectorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPaymentConnectorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Connectors.GetPaymentConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.GetPaymentConnectorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `paymentManagerId` | `path` | `string` | yes |
| `paymentConnectorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPaymentConnectorResponse` | `getPaymentConnectorResponseSchema` | `src/models/get-payment-connector-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updatePaymentConnector

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePaymentConnector(request: Connectors.UpdatePaymentConnectorRequest, options?: RequestOptions): ApiPromise<UpdatePaymentConnectorResponse, Connectors.UpdatePaymentConnectorError>`
- **Wire**: `PATCH /payments/managers/{paymentManagerId}/connectors/{paymentConnectorId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePaymentConnectorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Connectors.UpdatePaymentConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connectors.UpdatePaymentConnectorRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `paymentManagerId` | `path` | `string` | yes |
| `paymentConnectorId` | `path` | `string` | yes |
| `body` | `body` | `PaymentsManagersConnectorsRequestUpdatePaymentConnector` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsManagersConnectorsRequestUpdatePaymentConnector` | `paymentsManagersConnectorsRequestUpdatePaymentConnectorSchema` | `src/models/payments-managers-connectors-request-update-payment-connector.ts` |
| `UpdatePaymentConnectorResponse` | `updatePaymentConnectorResponseSchema` | `src/models/update-payment-connector-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

