"use client";import Link from "next/link";
export default function CompletePage(){return(<div className="min-h-screen bg-[#FFF9F0] flex items-center justify-center px-4 text-center">
  <div><span className="text-6xl block mb-4">🏆</span><h1 className="text-3xl font-black mb-2" style={{color:"#8B5CF6"}}>Quest Complete!</h1><p className="text-gray-400 mb-8">Time to go play outside!</p><Link href="/" className="px-6 py-3 rounded-2xl quest-gradient text-white font-bold">Done!</Link></div>
</div>);}
