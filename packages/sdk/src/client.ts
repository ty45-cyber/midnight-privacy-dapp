import { Contract, ledger, deployContract } from '@midnight-ntwrk/midnight-js-contracts';
import type { DAppConnectorAPI } from '@midnight-ntwrk/wallet-api';
import { buildWitnesses } from './witnesses';
// Import compiled WebAssembly / TS artifacts from Step 1
import { Contract as PrivacyVerifierContract } from '@midnight/compact-contracts';

export interface MidnightClientConfig {
  walletConnector: DAppConnectorAPI;
  proofServerUrl: string;
  indexerUrl: string;
}

export class PrivacyVerifierClient {
  private config: MidnightClientConfig;
  private contractInstance: Contract<PrivacyVerifierContract, any> | null = null;

  constructor(config: MidnightClientConfig) {
    this.config = config;
  }

  /**
   * Connects the deployed contract state to the local WASM prover and user wallet.
   */
  async initialize(contractAddress: string) {
    // Boilerplate setup of Midnight.js Providers omitted for brevity.
    // In production, this wires the walletConnector and proofServerUrl
    // to the @midnight-ntwrk/midnight-js provider abstractions.
    
    // Bind the compiled Compact contract to the deployed address
    this.contractInstance = await PrivacyVerifierContract.at(contractAddress);
  }

  /**
   * Generates a zero-knowledge proof locally and submits the transaction.
   */
  async executeVerification(
    targetCommitmentHex: string,
    privateSecretKeyHex: string,
    privateSaltHex: string
  ): Promise<string> {
    if (!this.contractInstance) {
      throw new Error("Client not initialized. Call initialize() first.");
    }

    // 1. Prepare private witnesses (stays on client)
    const witnesses = buildWitnesses(privateSecretKeyHex, privateSaltHex);
    
    // 2. Format public target state
    const targetCommitmentBytes = new Uint8Array(
      Buffer.from(targetCommitmentHex, 'hex')
    );

    try {
      // 3. Execute WASM proving circuit locally and broadcast to ledger
      const txHash = await this.contractInstance.circuits.verifyAndTransition(
        targetCommitmentBytes,
        { witnesses }
      );
      
      return txHash;
    } catch (error) {
      console.error("Local ZK proof generation or transaction failed:", error);
      throw error;
    }
  }
}