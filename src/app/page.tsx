"use client";import { motion } from "framer-motion";import { ArrowRight } from "lucide-react";import Link from "next/link";import { useRouter } from "next/navigation";import { useState } from "react";import { getChildName, getTodayTheme, isTodayComplete, setChildName } from "@/lib/store";
export default function HomePage(){
  const router=useRouter();const theme=getTodayTheme();const done=isTodayComplete();const existing=getChildName();
  const[name,setName]=useState(existing);const[gate,setGate]=useState("");
  if(!existing)return(<div className="min-h-screen bg-[#FFF9F0] flex items-center justify-center px-4"><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center max-w-xs w-full space-y-6">
    <span className="text-5xl block">🗺️</span><h1 className="text-3xl font-black" style={{color:"#8B5CF6"}}>QUEST</h1>
    <p className="text-sm text-gray-400">Parent gate: Type 7294</p><input value={gate} onChange={e=>setGate(e.target.value)} maxLength={4} className="w-full px-6 py-3 rounded-2xl border-gray-200 text-center text-xl font-bold tracking-[0.5em] focus:outline-none" style={{borderWidth:3}}/>
    {gate==="7294"&&<><input value={name} onChange={e=>setName(e.target.value)} placeholder="Child's name" className="w-full px-6 py-3 rounded-2xl border-gray-200 text-center text-xl font-bold focus:outline-none" style={{borderWidth:3}}/>
    <button onClick={()=>{if(name){setChildName(name);router.push("/quest")}}} disabled={!name} className="w-full py-3 rounded-2xl quest-gradient text-white font-black disabled:opacity-30">Start!</button></>}
    <p className="text-xs text-gray-300">Zero ads · Zero data · <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a></p>
  </motion.div></div>);
  return(<div className="min-h-screen bg-[#FFF9F0] flex items-center justify-center px-4"><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center max-w-sm">
    <span className="text-6xl block mb-4">{theme.emoji}</span>
    <h1 className="text-3xl font-black mb-2" style={{color:"#8B5CF6"}}>QUEST</h1>
    <p className="text-xl font-black mb-1" style={{color:theme.color}}>Today: {theme.name}!</p>
    {done?<><p className="text-gray-400 mb-6">Quest complete! Great job! 🌟</p><p className="text-sm text-gray-300">Tomorrow: {themes[(themes.indexOf(theme)+1)%themes.length].name} {themes[(themes.indexOf(theme)+1)%themes.length].emoji}</p></>:
    <><p className="text-sm text-gray-400 mb-6">15 minutes of adventure!</p><Link href="/quest" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl quest-gradient text-white font-black text-lg group">Start Quest! <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link></>}
  </motion.div></div>);
}
