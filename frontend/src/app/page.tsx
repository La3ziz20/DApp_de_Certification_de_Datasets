import Navbar from "@/components/Navbar";
import DatasetForm from "@/components/DatasetForm";
import DatasetList from "@/components/DatasetList";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <main className="min-h-screen relative pt-10">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-fuchsia-400 via-violet-400 to-cyan-400 mb-6 tracking-tighter drop-shadow-sm">
            Decentralized Dataset Rating
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto font-light leading-relaxed">
            A blockchain-powered platform to discover, evaluate, and certify the quality of datasets. 
            Rate datasets to earn rewards and build a trusted data ecosystem.
          </p>
        </div>

        <Dashboard />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <DatasetForm />
              
              <div className="mt-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-sm text-neutral-300 shadow-2xl">
                <h4 className="font-semibold text-white mb-2 flex items-center text-lg">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 mr-3 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
                  How it works
                </h4>
                <ul className="space-y-4 mt-6">
                  <li className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center font-bold text-xs border border-white/20 shadow-inner">1</span>
                    <span className="leading-relaxed">Connect your MetaMask wallet to join the network.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center font-bold text-xs border border-white/20 shadow-inner">2</span>
                    <span className="leading-relaxed">Submit your datasets to the blockchain securely.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center font-bold text-xs border border-white/20 shadow-inner">3</span>
                    <span className="leading-relaxed">Rate other datasets to earn <strong className="text-yellow-400 font-bold">10 Tokens</strong> per rating.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <DatasetList />
          </div>
        </div>
      </div>
    </main>
  );
}
