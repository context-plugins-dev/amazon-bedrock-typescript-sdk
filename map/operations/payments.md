<!-- Generated file — do not edit; regenerated with the SDK. -->

# Payments — operations

Accessor: `client.payments` · Source: `src/resources/payments.ts` · 15 operations · Request and error types: namespace `Payments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPaymentInstrument

- **Signature**: `createPaymentInstrument(request?: Payments.CreatePaymentInstrumentRequest, options?: RequestOptions): ApiPromise<CreatePaymentInstrumentResponse, Payments.CreatePaymentInstrumentError>`
- **Wire**: `POST /payments/createPaymentInstrument`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePaymentInstrumentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.CreatePaymentInstrumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.CreatePaymentInstrumentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `xAmznBedrockAgentCorePaymentsAgentName` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-Agent-Name` | `string` | no |
| `body` | `body` | — | `PaymentsCreatePaymentInstrumentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsCreatePaymentInstrumentRequest` | `paymentsCreatePaymentInstrumentRequestSchema` | `src/models/payments-create-payment-instrument-request.ts` |
| `CreatePaymentInstrumentResponse` | `createPaymentInstrumentResponseSchema` | `src/models/create-payment-instrument-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### createPaymentManager

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPaymentManager(request?: Payments.CreatePaymentManagerRequest, options?: RequestOptions): ApiPromise<CreatePaymentManagerResponse, Payments.CreatePaymentManagerError>`
- **Wire**: `POST /payments/managers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePaymentManagerResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.CreatePaymentManagerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.CreatePaymentManagerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PaymentsManagersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsManagersRequest` | `paymentsManagersRequestSchema` | `src/models/payments-managers-request.ts` |
| `CreatePaymentManagerResponse` | `createPaymentManagerResponseSchema` | `src/models/create-payment-manager-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### createPaymentSession

- **Signature**: `createPaymentSession(request?: Payments.CreatePaymentSessionRequest, options?: RequestOptions): ApiPromise<CreatePaymentSessionResponse, Payments.CreatePaymentSessionError>`
- **Wire**: `POST /payments/createPaymentSession`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePaymentSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.CreatePaymentSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.CreatePaymentSessionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `xAmznBedrockAgentCorePaymentsAgentName` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-Agent-Name` | `string` | no |
| `body` | `body` | — | `PaymentsCreatePaymentSessionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsCreatePaymentSessionRequest` | `paymentsCreatePaymentSessionRequestSchema` | `src/models/payments-create-payment-session-request.ts` |
| `CreatePaymentSessionResponse` | `createPaymentSessionResponseSchema` | `src/models/create-payment-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### deletePaymentInstrument

- **Signature**: `deletePaymentInstrument(request?: Payments.DeletePaymentInstrumentRequest, options?: RequestOptions): ApiPromise<DeletePaymentInstrumentResponse, Payments.DeletePaymentInstrumentError>`
- **Wire**: `POST /payments/deletePaymentInstrument`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePaymentInstrumentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.DeletePaymentInstrumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.DeletePaymentInstrumentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `body` | `body` | — | `PaymentsDeletePaymentInstrumentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsDeletePaymentInstrumentRequest` | `paymentsDeletePaymentInstrumentRequestSchema` | `src/models/payments-delete-payment-instrument-request.ts` |
| `DeletePaymentInstrumentResponse` | `deletePaymentInstrumentResponseSchema` | `src/models/delete-payment-instrument-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### deletePaymentManager

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePaymentManager(request: Payments.DeletePaymentManagerRequest, options?: RequestOptions): ApiPromise<DeletePaymentManagerResponse, Payments.DeletePaymentManagerError>`
- **Wire**: `DELETE /payments/managers/{paymentManagerId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePaymentManagerResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.DeletePaymentManagerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.DeletePaymentManagerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `paymentManagerId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePaymentManagerResponse` | `deletePaymentManagerResponseSchema` | `src/models/delete-payment-manager-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deletePaymentSession

- **Signature**: `deletePaymentSession(request?: Payments.DeletePaymentSessionRequest, options?: RequestOptions): ApiPromise<DeletePaymentSessionResponse, Payments.DeletePaymentSessionError>`
- **Wire**: `POST /payments/deletePaymentSession`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePaymentSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.DeletePaymentSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.DeletePaymentSessionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `body` | `body` | — | `PaymentsDeletePaymentSessionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsDeletePaymentSessionRequest` | `paymentsDeletePaymentSessionRequestSchema` | `src/models/payments-delete-payment-session-request.ts` |
| `DeletePaymentSessionResponse` | `deletePaymentSessionResponseSchema` | `src/models/delete-payment-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getPaymentInstrument

- **Signature**: `getPaymentInstrument(request?: Payments.GetPaymentInstrumentRequest, options?: RequestOptions): ApiPromise<GetPaymentInstrumentResponse, Payments.GetPaymentInstrumentError>`
- **Wire**: `POST /payments/getPaymentInstrument`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPaymentInstrumentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.GetPaymentInstrumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.GetPaymentInstrumentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `xAmznBedrockAgentCorePaymentsAgentName` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-Agent-Name` | `string` | no |
| `body` | `body` | — | `PaymentsGetPaymentInstrumentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsGetPaymentInstrumentRequest` | `paymentsGetPaymentInstrumentRequestSchema` | `src/models/payments-get-payment-instrument-request.ts` |
| `GetPaymentInstrumentResponse` | `getPaymentInstrumentResponseSchema` | `src/models/get-payment-instrument-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getPaymentInstrumentBalance

- **Signature**: `getPaymentInstrumentBalance(request?: Payments.GetPaymentInstrumentBalanceRequest, options?: RequestOptions): ApiPromise<GetPaymentInstrumentBalanceResponse, Payments.GetPaymentInstrumentBalanceError>`
- **Wire**: `POST /payments/getPaymentInstrumentBalance`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPaymentInstrumentBalanceResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.GetPaymentInstrumentBalanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.GetPaymentInstrumentBalanceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `xAmznBedrockAgentCorePaymentsAgentName` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-Agent-Name` | `string` | no |
| `body` | `body` | — | `PaymentsGetPaymentInstrumentBalanceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsGetPaymentInstrumentBalanceRequest` | `paymentsGetPaymentInstrumentBalanceRequestSchema` | `src/models/payments-get-payment-instrument-balance-request.ts` |
| `GetPaymentInstrumentBalanceResponse` | `getPaymentInstrumentBalanceResponseSchema` | `src/models/get-payment-instrument-balance-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getPaymentManager

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPaymentManager(request: Payments.GetPaymentManagerRequest, options?: RequestOptions): ApiPromise<GetPaymentManagerResponse, Payments.GetPaymentManagerError>`
- **Wire**: `GET /payments/managers/{paymentManagerId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPaymentManagerResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.GetPaymentManagerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.GetPaymentManagerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `paymentManagerId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPaymentManagerResponse` | `getPaymentManagerResponseSchema` | `src/models/get-payment-manager-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getPaymentSession

- **Signature**: `getPaymentSession(request?: Payments.GetPaymentSessionRequest, options?: RequestOptions): ApiPromise<GetPaymentSessionResponse, Payments.GetPaymentSessionError>`
- **Wire**: `POST /payments/getPaymentSession`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPaymentSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.GetPaymentSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.GetPaymentSessionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `xAmznBedrockAgentCorePaymentsAgentName` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-Agent-Name` | `string` | no |
| `body` | `body` | — | `PaymentsGetPaymentSessionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsGetPaymentSessionRequest` | `paymentsGetPaymentSessionRequestSchema` | `src/models/payments-get-payment-session-request.ts` |
| `GetPaymentSessionResponse` | `getPaymentSessionResponseSchema` | `src/models/get-payment-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listPaymentInstruments

- **Signature**: `listPaymentInstruments(request?: Payments.ListPaymentInstrumentsRequest, options?: RequestOptions): ApiPromise<ListPaymentInstrumentsResponse, Payments.ListPaymentInstrumentsError>`
- **Wire**: `POST /payments/listPaymentInstruments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPaymentInstrumentsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.ListPaymentInstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.ListPaymentInstrumentsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `xAmznBedrockAgentCorePaymentsAgentName` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-Agent-Name` | `string` | no |
| `body` | `body` | — | `PaymentsListPaymentInstrumentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsListPaymentInstrumentsRequest` | `paymentsListPaymentInstrumentsRequestSchema` | `src/models/payments-list-payment-instruments-request.ts` |
| `ListPaymentInstrumentsResponse` | `listPaymentInstrumentsResponseSchema` | `src/models/list-payment-instruments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listPaymentManagers

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPaymentManagers(request?: Payments.ListPaymentManagersRequest, options?: RequestOptions): ApiPromise<ListPaymentManagersResponse, Payments.ListPaymentManagersError>`
- **Wire**: `POST /payments/managers-list`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPaymentManagersResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.ListPaymentManagersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.ListPaymentManagersRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPaymentManagersResponse` | `listPaymentManagersResponseSchema` | `src/models/list-payment-managers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listPaymentSessions

- **Signature**: `listPaymentSessions(request?: Payments.ListPaymentSessionsRequest, options?: RequestOptions): ApiPromise<ListPaymentSessionsResponse, Payments.ListPaymentSessionsError>`
- **Wire**: `POST /payments/listPaymentSessions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPaymentSessionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.ListPaymentSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.ListPaymentSessionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `xAmznBedrockAgentCorePaymentsAgentName` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-Agent-Name` | `string` | no |
| `body` | `body` | — | `PaymentsListPaymentSessionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsListPaymentSessionsRequest` | `paymentsListPaymentSessionsRequestSchema` | `src/models/payments-list-payment-sessions-request.ts` |
| `ListPaymentSessionsResponse` | `listPaymentSessionsResponseSchema` | `src/models/list-payment-sessions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### processPayment

- **Signature**: `processPayment(request?: Payments.ProcessPaymentRequest, options?: RequestOptions): ApiPromise<ProcessPaymentResponse, Payments.ProcessPaymentError>`
- **Wire**: `POST /payments/processPayment`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProcessPaymentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.ProcessPaymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.ProcessPaymentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznBedrockAgentCorePaymentsUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-User-Id` | `string` | no |
| `xAmznBedrockAgentCorePaymentsAgentName` | `header` | `X-Amzn-Bedrock-AgentCore-Payments-Agent-Name` | `string` | no |
| `body` | `body` | — | `PaymentsProcessPaymentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsProcessPaymentRequest` | `paymentsProcessPaymentRequestSchema` | `src/models/payments-process-payment-request.ts` |
| `ProcessPaymentResponse` | `processPaymentResponseSchema` | `src/models/process-payment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### updatePaymentManager

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePaymentManager(request: Payments.UpdatePaymentManagerRequest, options?: RequestOptions): ApiPromise<UpdatePaymentManagerResponse, Payments.UpdatePaymentManagerError>`
- **Wire**: `PATCH /payments/managers/{paymentManagerId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePaymentManagerResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Payments.UpdatePaymentManagerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payments.UpdatePaymentManagerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `paymentManagerId` | `path` | `string` | yes |
| `body` | `body` | `PaymentsManagersRequestUpdatePaymentManager` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsManagersRequestUpdatePaymentManager` | `paymentsManagersRequestUpdatePaymentManagerSchema` | `src/models/payments-managers-request-update-payment-manager.ts` |
| `UpdatePaymentManagerResponse` | `updatePaymentManagerResponseSchema` | `src/models/update-payment-manager-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

