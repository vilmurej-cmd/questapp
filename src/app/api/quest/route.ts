import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{theme,age}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:1000,response_format:{type:"json_object"},
      messages:[{role:"system",content:`Generate a ${theme} themed learning quest for a ${age||5}-year-old. 5 mini-activities, each under 3 minutes. Return JSON: {"stops":[{"type":"word|math|puzzle|creative|facts","title":"short title","instruction":"simple instruction","content":{"question":"","options":[{"label":"","correct":boolean}]},"fun_fact":"one mind-blowing fact related to theme"}],"summary":"what they learned"}`},
        {role:"user",content:`Create a ${theme} quest!`}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={stops:[{type:"facts",title:"Fun Fact!",instruction:"Did you know?",content:{question:"The ocean covers 71% of Earth!",options:[{label:"Wow!",correct:true}]},fun_fact:"The ocean is huge!"}],summary:"You explored the ocean!"}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({stops:[],summary:""});}
}
