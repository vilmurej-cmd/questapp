"use client";
export const themes=[{id:"ocean",name:"Ocean Explorer",emoji:"🌊",color:"#3B82F6"},{id:"space",name:"Space Voyager",emoji:"🚀",color:"#8B5CF6"},{id:"dinos",name:"Dinosaur Discovery",emoji:"🦕",color:"#22C55E"},{id:"jungle",name:"Jungle Safari",emoji:"🌴",color:"#059669"},{id:"arctic",name:"Arctic Adventure",emoji:"❄️",color:"#38BDF8"},{id:"ancient",name:"Ancient Wonders",emoji:"🏛️",color:"#F59E0B"},{id:"bugs",name:"Bug Detective",emoji:"🐛",color:"#84CC16"},{id:"weather",name:"Weather Wizard",emoji:"⛈️",color:"#6366F1"}];
export function getTodayTheme(){const day=Math.floor(Date.now()/86400000);return themes[day%themes.length]}
export interface QuestLog{date:string;theme:string;completed:boolean;stopsCompleted:number}
export function getQuestLogs():QuestLog[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("quest_logs")||"[]")}catch{return[]}}
export function logQuest(q:QuestLog){if(typeof window==="undefined")return;const logs=getQuestLogs();logs.unshift(q);localStorage.setItem("quest_logs",JSON.stringify(logs.slice(0,100)))}
export function isTodayComplete():boolean{const logs=getQuestLogs();const today=new Date().toDateString();return logs.some(l=>l.date===today&&l.completed)}
export function getStreak():number{const logs=getQuestLogs().filter(l=>l.completed);if(!logs.length)return 0;let s=1;for(let i=1;i<logs.length;i++){const diff=(new Date(logs[i-1].date).getTime()-new Date(logs[i].date).getTime())/86400000;if(Math.round(diff)<=1)s++;else break}return s}
export function getChildName():string{if(typeof window==="undefined")return"";return localStorage.getItem("quest_name")||""}
export function setChildName(n:string){if(typeof window!=="undefined")localStorage.setItem("quest_name",n)}
