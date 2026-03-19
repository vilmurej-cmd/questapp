"use client";import { motion, AnimatePresence } from "framer-motion";import { ArrowLeft, Star } from "lucide-react";import Link from "next/link";import { useEffect, useState } from "react";import { getChildName, getTodayTheme, isTodayComplete, logQuest } from "@/lib/store";
export default function QuestPage(){
  const theme=getTodayTheme();const childName=getChildName();
  const[stops,setStops]=useState<any[]>([]);const[current,setCurrent]=useState(0);const[loading,setLoading]=useState(true);const[feedback,setFeedback]=useState<string|null>(null);const[done,setDone]=useState(isTodayComplete());
  useEffect(()=>{if(done)return;(async()=>{try{const res=await fetch("/api/quest",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({theme:theme.name,age:5})});const data=await res.json();setStops(data.stops||[])}catch{}finally{setLoading(false)}})()},[done,theme.name]);
  const answer=(correct:boolean)=>{if(correct){setFeedback("correct");setTimeout(()=>{setFeedback(null);if(current>=stops.length-1){logQuest({date:new Date().toDateString(),theme:theme.id,completed:true,stopsCompleted:stops.length});setDone(true)}else{setCurrent(c=>c+1)}},1500)}else{setFeedback("try");setTimeout(()=>setFeedback(null),1200)}};
  if(done)return(<div className="min-h-screen bg-[#FFF9F0] flex items-center justify-center px-4"><motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} className="text-center">
    <span className="text-6xl block mb-4">🏆</span><h1 className="text-3xl font-black mb-2" style={{color:"#8B5CF6"}}>Quest Complete!</h1>
    <p className="text-gray-400 mb-4">Great job, {childName}!</p>
    <p className="text-sm text-gray-300 mb-8">Time to go play outside! See you tomorrow! 🌟</p>
    <Link href="/" className="px-6 py-3 rounded-2xl quest-gradient text-white font-bold">Done!</Link>
  </motion.div></div>);
  if(loading)return(<div className="min-h-screen bg-[#FFF9F0] flex items-center justify-center"><motion.div animate={{rotate:360}} transition={{duration:2,repeat:Infinity,ease:"linear"}}><span className="text-4xl">{theme.emoji}</span></motion.div></div>);
  const stop=stops[current];if(!stop)return null;
  return(<div className="min-h-screen bg-[#FFF9F0]"><div className="max-w-md mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-4"><Link href="/" className="text-gray-400 text-sm"><ArrowLeft size={16} className="inline mr-1"/>Back</Link><div className="flex gap-1">{stops.map((_,i)=>(<div key={i} className={`w-8 h-2 rounded-full ${i<=current?"quest-gradient":"bg-gray-200"}`}/>))}</div></div>
    <p className="text-center text-sm font-bold mb-1" style={{color:theme.color}}>{theme.emoji} {theme.name}</p>
    <p className="text-center text-xs text-gray-400 mb-6">Stop {current+1} of {stops.length}</p>
    <AnimatePresence mode="wait"><motion.div key={current} initial={{opacity:0,x:50}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-50}} className="card p-8 text-center mb-6">
      <p className="text-2xl font-black mb-6">{stop.instruction||stop.content?.question}</p>
      <div className="grid grid-cols-2 gap-3">{stop.content?.options?.map((opt:any,i:number)=>(<motion.button key={i} whileTap={{scale:0.95}} onClick={()=>answer(opt.correct)}
        className="card p-4 text-center font-bold" style={{borderColor:feedback==="correct"&&opt.correct?`${theme.color}`:undefined}}>{opt.label}</motion.button>))}</div>
      {feedback==="correct"&&<motion.p initial={{scale:0}} animate={{scale:1}} className="text-2xl mt-4" style={{color:"#22C55E"}}>🎉 Amazing!</motion.p>}
      {feedback==="try"&&<motion.p initial={{x:-5}} animate={{x:[5,-5,0]}} className="text-lg mt-4 text-gray-400">Almost! Try again! 💪</motion.p>}
    </motion.div></AnimatePresence>
    {stop.fun_fact&&<div className="card p-4 text-center"><p className="text-xs font-bold text-gray-400 mb-1">🤓 Fun Fact!</p><p className="text-sm">{stop.fun_fact}</p></div>}
  </div></div>);
}
