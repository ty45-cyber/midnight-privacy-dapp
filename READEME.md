# 🌙 Midnight ZK-Selective Disclosure Engine

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Midnight Topic](https://img.shields.io/badge/GitHub-midnightntwrk-yellow)](https://github.com/topics/midnightntwrk)
[![Compact Circuit](https://img.shields.io/badge/Compact-v0.2.0-green)](packages/compact-contracts)

A privacy-first decentralized application built on **Midnight** that leverages client-side zero-knowledge proof generation for selective disclosure. Private credentials and witness salts remain strictly inside the user's local browser WASM engine, while verifiable commitment transitions are submitted on-chain.

---

## 🛠️ 1. Engineering & Implementation (40% Weight)

### Dual-Ledger State Design
Our Compact contract separates concerns across Midnight's dual-ledger model to guarantee computational privacy:

* **Private Witnesses (Client-Only WASM Evaluation):**
  * `getSecretKey()`: Raw 32-byte secret key.
  * `getProofSalt()`: Blinding factor salt.
  * *Security Guarantee:* Private state never leaves the client device and is never sent over any REST or RPC endpoint.
* **Public Ledger State (On-Chain Verification):**
  * `commitmentRoot`: 32-byte persistent hash ($H(\text{secretKey} \parallel \text{salt})$).
  * `sequenceNonce`: Monotonically increasing transition counter.
  * `status`: Verification enum state (`Unverified`, `Verified`, `Revoked`).

### Monorepo Structure
midnight-privacy-dapp/
├── apps/web/                    # Next.js 14 Client App (WASM Proving Engine)
├── crates/
│   ├── api-gateway/             # Rust / Axum stateless off-chain gateway
│   └── indexer/                 # PostgreSQL event synchronization worker
├── packages/
│   ├── compact-contracts/       # Midnight Compact zero-knowledge smart contracts
│   └── sdk/                     # TypeScript client wrapper & witness providers
├── .github/workflows/           # Automated CI/CD compilation and test pipelines
└── infra/docker/                # Docker Compose orchestration stack
### Technical Gate: Contract Compilation
The contract satisfies the required technical gate and compiles using the `compactc` toolchain:

```bash
# Compile Compact contract artifacts into TypeScript & WebAssembly
pnpm --filter @midnight/compact-contracts compile
🧪 2. Quality Assurance & Reliability (15% Weight)
The repository includes test suites covering local zero-knowledge proof generation, contract constraint validations, and off-chain service execution.

Running Test Suites
Bash
# 1. Run Compact circuit unit and integration tests
pnpm --filter @midnight/compact-contracts test

# 2. Run Rust API Gateway & Indexer workspace tests
cargo test --workspace

# 3. Execute monorepo linting and typecheck
pnpm turbo lint
🚀 3. Product & Vision (15% Weight)
The Problem
Traditional blockchains force a binary trade-off: complete public transparency or total opacity. Enterprise compliance, private identity, and confidential financial workflows require Selective Disclosure—the ability to prove a specific fact to a counterparty or regulator without revealing underlying datasets.

The Midnight Solution
Using Midnight’s Compact language, our dApp executes client-side ZK-SNARK proving routines. Users generate cryptographic proofs that assert their data complies with public ledger rules without revealing their raw credentials.

3-Wave Progress Roadmap
Wave 1 (Current): Core Compact smart contract, local WASM client SDK integration, and base Next.js verification interface.

Wave 2 (Target): Rust-based off-chain indexer integration, Redis queueing for network congestion management, and expanded automated testing.

Wave 3 (Target): Multi-party verification workflows, production deployment to Midnight testnet, and UI/UX optimization.

🎨 4. User Experience & Design (15% Weight)
The client interface is built with Next.js 14 and Tailwind CSS, prioritizing transparency around local proof generation:

Zero-Trust Input Panel: Clearly separates public target commitments from private witness inputs.

Local Proving Engine: Visual feedback during WASM proof creation so users know their machine is performing the cryptographic computation locally.

Optimistic Updates: Real-time state synchronization via the custom Rust Event Indexer.

Local Development Setup
Ensure Docker and pnpm are installed:

Bash
# 1. Spin up PostgreSQL, Redis, Rust Gateway, and Midnight Local Node
cd infra/docker
docker compose up --build -d

# 2. Launch Next.js web application
pnpm dev
# App will be accessible at http://localhost:3000
🎥 5. Communication & Deliverables (10% Weight)
Demo Video / Pitch Walkthrough: [Link to Demo Video / Loom Placeholder]

Presentation Slide Deck: [Link to Pitch Slide Deck Placeholder]

GitHub Repository: https://github.com/your-username/midnight-privacy-dapp

GitHub Label: Tagged with midnightntwrk for program visibility.

📈 6. Business Development & Viability (5% Weight)
Target Market & Use Cases
FinTech & Regulatory Compliance: Prove account solvency or KYC status without revealing underlying identity or transaction history.

Supply Chain Auditing: Verify provenance and quality certifications without exposing vendor lists.

Go-To-Market Strategy
Developer SDK Commercialization: Package @midnight/sdk as an open-source abstraction layer for developers seeking fast integration with Midnight.

Enterprise Integration: Partner with Web3 protocol builders needing selective privacy features on top of public smart contracts.

📄 Licensing
This project's Midnight-related contracts and SDK code are open-sourced under the Apache License 2.0 in accordance with Buildathon Rule #2. See the LICENSE file for details.


<ElicitationsGroup message="With the README complete, what would you like to build or refine next?">
  <Elicitation label="Draft the Pitch Video Script" query="Write a 3-minute video pitch script for the Wave 1 demo based on the rubric's Communication criteria."/>
  <Elicitation label="Create a Slide Deck Outline" query="Outline a 5-slide pitch deck structure for the Midnight Buildathon submission."/>
</ElicitationsGroup>