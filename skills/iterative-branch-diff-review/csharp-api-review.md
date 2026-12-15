# C# Interface And API Review Focus

**Mandatory** during Phase A/B whenever the branch delta touches these surfaces. Do not wait for the user to request an API or interface review. Use this checklist to drive the opening contract readout, seed candidate findings, and prioritize discovery questions. Prefer making invalid states unrepresentable.

## What counts as “API” here

- **HTTP API**: controllers/minimal APIs, routes, verbs, status codes, request/response models, ProblemDetails, auth attributes, Swagger/`[ProducesResponseType]`
- **Application ports**: `I*Repository`, `I*Service`, handlers + commands/queries
- **Public Core surface**: domain types and factories (`TryCreate` / `Parse` / `ApplyUpdate`), public events/payloads
- **Integration contracts**: message/event envelopes, client interfaces, shared DTOs across assemblies

## Required readout (Phase A)

When any of the above changed, include a compact summary in the opening discovery message:

- **HTTP:** route + verb, request/response fields, auth, status codes, notable semantics (caps, omit-missing, idempotency, etc.)
- **Interfaces/ports:** type + method signatures, return types, fail vs omit semantics, how callers use them

Then open Q&A on unresolved contract choices before treating discovery as complete.

## High-signal checks

### Interface / port design

- Is the interface a real boundary (owned by the consumer) or a leaky mirror of infrastructure?
- Methods: CQS — command **or** query, not both; names match intent
- Over-broad interfaces (ISP): unrelated operations forced onto one port
- Chatty APIs that push orchestration into callers vs cohesive use-case methods
- Async: `CancellationToken` on I/O; avoid sync-over-async at the boundary
- Return types: prefer explicit outcomes (`Result`, domain types) over ambiguous `null` / magic tuples when the branch introduces new contracts

### Visibility and representable state

- New helpers used only inside Core should stay `internal` unless they are a deliberate public contract
- Do not recommend `InternalsVisibleTo` for tests; prove behavior via handlers, HTTP tests, or public domain methods
- Prefer constructors/factories that reject invalid combinations over “validate later” on primitives
- Discriminated outcomes / dedicated types over boolean + out-params or stringly status fields when the branch adds new state

### Defaults and nullables (mandatory every review)

Inspect every **new or changed** parameter, property, DTO field, command/query, port method, and FE type in the delta:

| Look for | Prefer instead when evidence allows |
|---|---|
| `= null` / `= false` / `= 0` / `= ""` on APIs that should be explicit | Required parameter; caller passes the value |
| `T?` / optional FE prop always set by the only caller | Non-nullable / required |
| `bool?` “null = no filter” where the use case needs a fixed filter | Concrete `bool` (or pass the correct named argument over a shared default) |
| Omitting an arg so a shared default applies incorrectly | Pass the intended value (`ExcludeLostAndFound: true`, etc.) |
| Two nullables that encode one outcome (`id` + `error`) | Discriminated result / factory that forbids invalid combos |

Keep null/default when it is real omit semantics (optional HTTP body fields, print `Destination?` omit → server default), options-binder defaults, or an established sibling pattern in the same module.

**Bad example (flag):** a shared helper gains an optional param with a feature-specific default so old callers keep compiling:

```csharp
// ❌ BAD — new callers can silently inherit the wrong name
string BuildPrintBtwAction(..., string actionName = "WmsTransportLabel")

// ✅ GOOD — every caller must name the action
string BuildPrintBtwAction(..., string actionName)
```

Surface material cases in the Phase A readout or as discovery questions; do not skip this pass.

### HTTP / external contract

- Verb and route match resource semantics; breaking changes called out
- Status codes match behavior (esp. 400 vs 404 vs 409 vs 422)
- Error responses: stable, user-safe titles/details — never `exception.Message` / stack traces to clients
- Request DTOs parsed at the boundary into domain types; core does not re-validate raw primitives
- Response models omit internal/persistence concerns; nullability matches reality
- Swagger/XML/`ProducesResponseType` updated when contract behavior changed

### Consistency with existing module patterns

- Compare new interfaces/endpoints to sibling features in the same bounded context before proposing a novel shape
- Flag accidental divergence (different paging models, error envelopes, ID types) when the branch introduces a second pattern without reason

## Good discovery questions (pick one at a time)

Use when the diff alone cannot settle intent:

- Is this interface meant as a **stable public port** or an **internal seam** for this PR only?
- Should this operation be a **command** (side effect) or a **query** (read), or split?
- Is the HTTP contract **additive**, **breaking**, or intentionally **versioned**?
- Should invalid input be **unrepresentable in the type** or rejected with a specific status code?
- Is a nullable / default on this new API **real omit semantics**, or should the caller be forced to pass a value?
- Is mismatched client/server DTO shape **in scope** for this branch or a follow-up?

## What not to nitpick

- Style-only naming when semantics are clear and consistent with the module
- Pre-existing main problems unrelated to the branch delta (mention only if needed to explain a finding)
- Speculative future consumers not evidenced by the repo
