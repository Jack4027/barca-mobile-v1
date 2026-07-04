# Barca Mobile — Telgea White Label POC

## Project context
This is a concept POC demonstrating how Telgea's existing architecture can support a white label mobile plan offering for consumer brands. FC Barcelona is the worked example.

## Stack
Next.js 15 App Router, TypeScript, Tailwind CSS. Deployed to Vercel.

## Brand colours
Barcelona red: #A50044
Barcelona navy: #004D98
Dark navy (console only): #001b33

## Architecture intent
The API routes under app/api/partner/ represent the Telgea Partner API. These are called server to server by Barcelona's backend, never from the client directly. The fan's device only ever talks to Barcelona's app.

## Data shapes
Use realistic telecom field names and formats throughout:
ICCID: 19 digit string starting with 8934
MSISDN: Spanish mobile number starting with +346 or +347
Activation codes: string starting with LPA:1$
Subscriber IDs: UUID format
API keys: prefixed with telgea_live_

## Multi tenancy
FC Barcelona is modelled as a tenant in Telgea's existing Companies and Teams model. Every API route scopes its responses to a single tenant. No cross tenant data should ever be returned.

## Authentication separation
The basic auth middleware is demo protection only. The Partner API routes under app/api/partner/ represent server to server endpoints that in production would be protected by OAuth2 client credentials scoped to Barcelona's tenant in Telgea's Auth and RBAC layer. Never add client side fetch calls to these routes.

## Quality bar
After every change keep tsc, eslint, and next build passing clean.

## Scope
This is a concept POC not a production system. No real payments, no real KYC, no real provisioning. All data is hardcoded mock data with realistic shapes.
