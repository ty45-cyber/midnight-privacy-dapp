import { useState, useCallback } from 'react';
import { PrivacyVerifierClient } from '@midnight/sdk';

export function useMidnight() {
  const [isInitializing, setIsInitializing] = useState(false);
  const [isProving, setIsProving] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Singleton instance of our SDK client
  const [client, setClient] = useState<PrivacyVerifierClient | null>(null);

  const connectWalletAndInit = useCallback(async (contractAddress: string) => {
    setIsInitializing(true);
    try {
      // In a real dApp, you would detect window.midnight.lace or similar wallet API
      const mockWalletConnector: any = {}; 
      
      const newClient = new PrivacyVerifierClient({
        walletConnector: mockWalletConnector,
        proofServerUrl: 'http://localhost:6300', // Local Midnight Proof Server
        indexerUrl: 'http://localhost:8088',     // Local Indexer
      });

      await newClient.initialize(contractAddress);
      setClient(newClient);
    } catch (err: any) {
      setError(err.message || 'Failed to initialize Midnight Client');
    } finally {
      setIsInitializing(false);
    }
  }, []);

  const submitProof = async (target: string, secret: string, salt: string) => {
    if (!client) throw new Error("Client not initialized");
    
    setIsProving(true);
    setError(null);
    setTxHash(null);
    
    try {
      // THIS is where the WASM execution happens locally
      const hash = await client.executeVerification(target, secret, salt);
      setTxHash(hash);
    } catch (err: any) {
      setError(err.message || 'Zero-Knowledge Proof Generation Failed');
    } finally {
      setIsProving(false);
    }
  };

  return { client, connectWalletAndInit, submitProof, isInitializing, isProving, txHash, error };
}