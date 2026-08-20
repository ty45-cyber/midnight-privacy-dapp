'use client';

import { useState } from 'react';
import { useMidnight } from '../hooks/useMidnight';

export default function VerificationPanel() {
  const { client, connectWalletAndInit, submitProof, isInitializing, isProving, txHash, error } = useMidnight();
  
  const [target, setTarget] = useState('');
  const [secret, setSecret] = useState('');
  const [salt, setSalt] = useState('');

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitProof(target, secret, salt);
  };

  if (!client) {
    return (
      <div className="p-6 border border-zinc-800 rounded-xl bg-midnight-800 text-center">
        <h2 className="text-xl font-bold text-white mb-4">Midnight Zero-Knowledge Verifier</h2>
        <button 
          onClick={() => connectWalletAndInit('0xContractAddressMock')}
          disabled={isInitializing}
          className="bg-midnight-accent text-black font-semibold px-6 py-2 rounded hover:bg-yellow-400 transition"
        >
          {isInitializing ? 'Connecting Wallet...' : 'Connect Wallet & Initialize WASM'}
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 border border-zinc-800 rounded-xl bg-midnight-800">
      <h2 className="text-xl font-bold text-white mb-4">Submit Private Verification</h2>
      <form onSubmit={handleVerify} className="space-y-4">
        <div>
          <label className="block text-sm text-zinc-400 mb-1">Target Commitment (Public)</label>
          <input 
            type="text" 
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="w-full bg-midnight-900 border border-zinc-700 rounded p-2 text-white font-mono text-sm"
            placeholder="e.g. 0xabc123..."
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-zinc-400 mb-1">Secret Key (Private Witness)</label>
            <input 
              type="password" 
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              className="w-full bg-midnight-900 border border-zinc-700 rounded p-2 text-white font-mono text-sm"
              placeholder="Never leaves device"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1">Proof Salt (Private Witness)</label>
            <input 
              type="password" 
              value={salt}
              onChange={(e) => setSalt(e.target.value)}
              className="w-full bg-midnight-900 border border-zinc-700 rounded p-2 text-white font-mono text-sm"
              placeholder="Never leaves device"
              required
            />
          </div>
        </div>

        {error && <div className="text-red-400 text-sm bg-red-900/20 p-3 rounded">{error}</div>}
        
        {txHash && (
          <div className="text-green-400 text-sm bg-green-900/20 p-3 rounded break-all">
            <strong>Proof Verified!</strong> TxHash: {txHash}
          </div>
        )}

        <button 
          type="submit" 
          disabled={isProving}
          className="w-full bg-midnight-accent text-black font-semibold px-6 py-2 rounded hover:bg-yellow-400 disabled:opacity-50 transition"
        >
          {isProving ? 'Generating ZK Proof locally...' : 'Generate Proof & Submit'}
        </button>
      </form>
    </div>
  );
}