
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <header className="flex justify-between items-center mb-12 border-b border-gray-800 pb-4">
        <h1 className="text-2xl font-bold">DocuMind Dashboard</h1>
        <div className="flex items-center gap-4">
          <Link href="/chat" className="text-blue-400 hover:underline">Go to Chat</Link>
        </div>
      </header>
      
      <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="col-span-2 border border-gray-800 rounded-xl p-6 bg-gray-900/50 backdrop-blur-sm">
          <h2 className="text-xl font-semibold mb-4">Your Documents</h2>
          <div className="border-2 border-dashed border-gray-700 rounded-lg p-12 text-center text-gray-500">
            Drag and drop your PDF here, or click to upload
          </div>
        </div>
        <div className="border border-gray-800 rounded-xl p-6 bg-gray-900/50 backdrop-blur-sm">
          <h2 className="text-xl font-semibold mb-4">Analytics</h2>
          <div className="space-y-4 text-gray-400">
            <div className="flex justify-between"><span>Total Documents:</span> <span className="text-white">0</span></div>
            <div className="flex justify-between"><span>Questions Asked:</span> <span className="text-white">0</span></div>
          </div>
        </div>
      </main>
    </div>
  );
}
