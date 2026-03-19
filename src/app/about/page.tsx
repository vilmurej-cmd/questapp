"use client";import { motion } from "framer-motion";import { ArrowLeft } from "lucide-react";import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen bg-[#FFF9F0]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/" className="flex items-center gap-2 text-gray-400 text-sm mb-8"><ArrowLeft size={16}/>Back</Link>
  <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center space-y-6">
    <span className="text-5xl block">🗺️</span><h1 className="text-3xl font-black" style={{color:"#8B5CF6"}}>QUEST</h1>
    <p className="text-gray-400">A new adventure. Every day. 15 minutes. Then go play outside!</p>
    <div className="card p-5 text-left space-y-2"><p className="font-bold" style={{color:"#22C55E"}}>✓ Built-in 15-minute limit</p><p className="font-bold" style={{color:"#22C55E"}}>✓ Zero ads</p><p className="font-bold" style={{color:"#22C55E"}}>✓ COPPA compliant</p></div>
    <p className="text-xs text-gray-300">Built by <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a></p>
  </motion.div>
</div></div>);}
