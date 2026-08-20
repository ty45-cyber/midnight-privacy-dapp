import type { WitnessContext } from '@midnight-ntwrk/compact-runtime';

export interface PrivacyWitnesses {
  getSecretKey: (context: WitnessContext) => [Uint8Array];
  getProofSalt: (context: WitnessContext) => [Uint8Array];
}

/**
 * Injects user-provided private state into the WASM prover.
 * This execution happens securely in-browser. Data never touches the network.
 */
export const buildWitnesses = (
  secretKeyHex: string,
  saltHex: string
): PrivacyWitnesses => {
  // Convert hex strings from wallet/UI down to Compact byte arrays
  const secretKey = new Uint8Array(Buffer.from(secretKeyHex, 'hex'));
  const salt = new Uint8Array(Buffer.from(saltHex, 'hex'));

  return {
    getSecretKey: (context: WitnessContext) => [secretKey],
    getProofSalt: (context: WitnessContext) => [salt],
  };
};