import VerificationPanel from '../components/VerificationPanel';

export default function Home() {
  return (
    <main className="min-h-screen bg-midnight-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white tracking-tight">Selective Disclosure App</h1>
          <p className="text-zinc-400 mt-2">Built for the Midnight Buildathon - Wave 1</p>
        </div>
        
        <VerificationPanel />
        
        <div className="text-center text-xs text-zinc-600">
          <p>This frontend evaluates Midnight Compact smart contracts locally via WebAssembly.</p>
        </div>
      </div>
    </main>
  );
}