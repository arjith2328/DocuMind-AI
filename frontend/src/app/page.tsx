import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-8">
      <div className="max-w-3xl text-center space-y-8">
        <h1 className="text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          DocuMind AI
        </h1>
        <p className="text-xl text-gray-400">
          Enterprise RAG Chatbot Assistant. Upload your PDFs and ask questions to get instant, accurate, and cited answers.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">Get Started</Button>
          </Link>
          <Link href="/chat">
            <Button size="lg" variant="outline" className="border-gray-700 text-black">Try Demo</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
