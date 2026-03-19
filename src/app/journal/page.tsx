"use client";import { ArrowLeft, Star } from "lucide-react";import Link from "next/link";import { getQuestLogs, getStreak, themes } from "@/lib/store";
export default function JournalPage(){const logs=getQuestLogs().filter(l=>l.completed);const streak=getStreak();
  return(<div className="min-h-screen bg-[#FFF9F0]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-400 text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    <h1 className="text-2xl font-black mb-4" style={{color:"#8B5CF6"}}>Explorer Journal</h1>
    <div className="grid grid-cols-2 gap-3 mb-6"><div className="card p-4 text-center"><p className="text-2xl font-black" style={{color:"#F59E0B"}}>{streak}</p><p className="text-xs text-gray-400">Day Streak</p></div><div className="card p-4 text-center"><p className="text-2xl font-black" style={{color:"#8B5CF6"}}>{logs.length}</p><p className="text-xs text-gray-400">Quests Done</p></div></div>
    {logs.length===0?<p className="text-center py-12 text-gray-300">Complete your first quest!</p>:
    <div className="space-y-2">{logs.map((l,i)=>{const t=themes.find(th=>th.id===l.theme);return(<div key={i} className="card p-3 flex items-center gap-3"><span className="text-xl">{t?.emoji||"🗺️"}</span><div className="flex-1"><p className="font-bold text-sm">{t?.name||l.theme}</p><p className="text-xs text-gray-400">{new Date(l.date).toLocaleDateString()}</p></div><Star size={16} fill="#FBBF24" style={{color:"#FBBF24"}}/></div>)})}</div>}
  </div></div>);
}
