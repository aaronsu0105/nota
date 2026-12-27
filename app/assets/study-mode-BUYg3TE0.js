import{g as O,p as y,b as L,o as V,a as z,s as I,n as Me,f as qe,t as ct}from"./main-DnJX_FlZ.js";import{c as dt,t as ke,d as ae,e as ut,m as lt,a as pe}from"./llm-router-D5yEWHly.js";import{d as ht,o as mt,i as pt,x as Le}from"./document-focus-DK-0DVL9.js";import{d as fe,s as T,c as ft,r as wt,e as gt,g as Pe,w as yt,u as De,a as bt,o as $e}from"./understanding-CFs1ciFq.js";import{smartTitleOf as vt,displayTitle as Fe}from"./smart-title-BHcWcWT6.js";import{s as kt}from"./transcript-match-pp9MpgYC.js";import{c as we,d as $t}from"./context-profile-HSYNqMtc.js";import{R as ie,F as St,b as xt,a as Nt}from"./prompts-DGHG7o0j.js";import{w as Se}from"./embedding-5NdjT1a4.js";import{withTranscripts as Et}from"./transcript-pairs-7-0uc91y.js";const Tt=280,It=/^\s*\[\[CHUNK\s+(\d{1,6})\]\]\s*/i;function jt(e){const t=e.match(It);return t?{ordinal:Number(t[1]),clean:e.slice(t[0].length)}:{ordinal:null,clean:e}}const Ot={strict:.02,soft:.005},At=2e3,Ct=2,xe=.62,Rt=new Set(["what","which","when","where","does","that","this","with","from","about","there","their","have","explain","describe","define","tell","give","show","list","mean","means","between","into","your","they","them","were","will","would","should","could","some","more","most","other","than","then","please","example","examples","difference","work","works","role","happens","lecture","slides","notes"]);function te(e){return[...new Set(e.toLowerCase().split(/[^a-z0-9+-]+/).map(t=>t.replace(/^[-+]+|[-]+$/g,"")).filter(t=>(t.length>=4||/\d/.test(t)||/\+/.test(t))&&!Rt.has(t)))].slice(0,8)}function X(e){const t=te(e);if(t.length<2)return null;const s=t.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));return new RegExp(`\\b${s.join("[\\s#.:-]*(?:no\\.?\\s*)?")}\\b`,"i")}function _t(e,t,s){const n=e.replace(/\s+/g," ");if(n.length<=s)return n;const o=X(t)?.exec(n),i=o?null:te(t).filter(c=>!/^\d+$/.test(c)).map(c=>n.toLowerCase().indexOf(c)).filter(c=>c>=0).sort((c,d)=>c-d)[0],a=o?.index??i??0,r=Math.max(0,Math.min(a-Math.floor(s/3),n.length-s));return`${r>0?"…":""}${n.slice(r,r+s)}${r+s<n.length?"…":""}`}const Mt=.3;function qt(e,t){const s=te(e).filter(o=>!/^\d+$/.test(o));if(s.length<2)return 0;const n=t.toLowerCase();return s.filter(o=>n.includes(o)).length/s.length}const Lt=2/3,Pt=.25;async function Dt(e,t,s){const n=te(e);if(n.length===0)return[];const o=await y.chunk.findMany({where:{...t?{documentId:{in:t}}:{},OR:n.map(a=>({text:{contains:a}}))},select:{id:!0,text:!0},take:400}),i=X(e);return o.map(a=>{const r=a.text.toLowerCase(),c=n.filter(d=>r.includes(d)).length;return{id:a.id,score:c/n.length+(i?.test(a.text)?1:0)}}).filter(a=>a.score>=Math.min(1,2/n.length)).sort((a,r)=>r.score-a.score).slice(0,s).map(a=>a.id)}async function J(e,t={}){const s=await Ft(e,t);if(!t.prefer?.length||s.length<2)return s;const n=new Set(t.prefer),o=(i,a)=>s.length-a+(n.has(i.documentId)?s.length*.25:0);return s.map((i,a)=>({chunk:i,w:o(i,a)})).sort((i,a)=>a.w-i.w).map(({chunk:i})=>i)}async function Ft(e,t={}){const s=t.topK??6,n=t.rerank??O.RERANK_ENABLED,o=t.relevance??"none",i=n?Math.max(s,Math.min(O.RERANK_CANDIDATES,16)):s,a=t.documentIds?.length?await Et(t.documentIds):void 0,[{hits:r},c]=await Promise.all([ke("vector",()=>Se.search({query:e,topK:i,documentIds:a})),n?Dt(e,a,8).catch(()=>[]):Promise.resolve([])]);if(r.length===0&&c.length===0)return[];const d=new Map(r.map(p=>[p.id,p.score])),l=(await y.chunk.findMany({where:{id:{in:[...new Set([...r.map(p=>p.id),...c])]}},include:{document:{select:{fileName:!0}}}})).map(p=>({id:p.id,documentId:p.documentId,documentName:p.document.fileName,ordinal:p.ordinal,text:p.text,tokenCount:p.tokenCount,type:we(p.type),location:{page:p.page??void 0,pageStart:p.pageStart??void 0,pageEnd:p.pageEnd??void 0,bbox:L(p.bbox,void 0),headingPath:L(p.headingPath,[]),charStart:p.charStart??void 0,charEnd:p.charEnd??void 0},score:d.get(p.id)??0,vectorScore:d.get(p.id)??0,createdAt:p.createdAt.toISOString()})).sort((p,g)=>g.score-p.score),m=()=>{const p=l.filter(g=>d.has(g.id));return(o==="strict"?p.filter(g=>g.score>=xe):p).slice(0,s)};if(!n||l.length<=1)return m();const w=()=>{const p=new Map(r.map((v,$)=>[v.id,$])),g=new Map(c.map((v,$)=>[v,$])),u=X(e),b=v=>(p.has(v.id)?1/(60+p.get(v.id)):0)+(g.has(v.id)?1/(60+g.get(v.id)):0)+(u?.test(v.text)?1:0),f=[...l].sort((v,$)=>b($)-b(v));return(o==="strict"?f.filter(v=>v.score>=xe||g.has(v.id)):f).slice(0,s)};try{const p=l.map($=>({id:$.id,text:`${$.location.headingPath?.length?`${$.location.headingPath.join(" › ")}: `:""}${_t($.text,e,480)}`})),g=await ke("rerank",()=>Promise.race([Se.rerank({query:e,passages:p}),new Promise($=>setTimeout(()=>$(null),At))]));if(!g)return ae("rerankTimedOut"),w();const{results:u}=g,b=new Map(l.map($=>[$.id,$])),f=X(e),v=u.flatMap($=>{const k=b.get($.id);if(!k)return[];const S=a?qt(e,k.text):0,x=f?.test(k.text)?Mt:S>=Lt?Pt*S:0,N=Math.max($.score,x);return[{...k,score:k.score||$.score,rerankScore:N,priorRank:$.priorRank}]}).sort(($,k)=>(k.rerankScore??0)-($.rerankScore??0));if(v.length>0){if(o==="none")return v.slice(0,s);const $=Ot[o],k=v.filter(x=>(x.rerankScore??0)>=$),S=o==="soft"?Ct:0;return(k.length>=S?k:v.slice(0,S)).slice(0,s)}}catch(p){console.warn(`rerank unavailable, falling back to fused order: ${p.message}`)}return w()}function Wt(e){return e.replace(/\s*\[(?:(?:student|your|my|the|library|open|week(?:ly)?|files?|list)\s*)*(?:schedule|timetable|calendar|library|files|to-?dos?|week)(?:\s+(?:block|files?|list|for\s+week\s*\d+))?\]/gi,"")}function zt(e){return e.replace(/\s*\[[^\]\n]*?\.(?:pdf|docx?|pptx?|txt|md|epub|html?)\b[^\]\n]*\]/gi,"")}function Ut(e){return e.replace(/\[(\d{1,3})\s*[-–—]\s*(\d{1,3})\]/g,(t,s,n)=>{const o=Number(s),i=Number(n);return i<=o||i-o>12?t:Array.from({length:i-o+1},(a,r)=>`[${o+r}]`).join("")}).replace(/\[(\d{1,3}(?:\s*,\s*\d{1,3})+)\]/g,(t,s)=>s.split(",").map(n=>`[${n.trim()}]`).join(""))}function Kt(e,t){return e.split(/(```[\s\S]*?```)/g).map((s,n)=>n%2===1?s:t(s)).join("")}function D(e){return Kt(e,t=>{const s=zt(Wt(t)).replace(/[[【［]\s*(\d{1,3})\s*[\]】］]/g,"[$1]");return Ut(s)})}function Bt(e,t){const s=new Set,n=e.replace(/```[\s\S]*?```/g," ");for(const o of n.matchAll(/\[(\d+)\]/g)){const i=Number(o[1]);i>=1&&i<=t&&s.add(i)}return[...s].sort((o,i)=>o-i)}function Q(e,t){return Bt(e,t.length).map(s=>{const n=t[s-1];return{marker:s,chunkId:n.id,documentId:n.documentId,documentName:n.documentName,page:n.location.page,snippet:n.text.slice(0,Tt).trim(),score:n.score}})}async function ce(e,t,s,n){const o=await y.chatMessage.create({data:{sessionId:e,role:"assistant",content:t,provider:n.provider,model:n.model,promptTokens:n.promptTokens,completionTokens:n.completionTokens,latencyMs:n.latencyMs,usedFallback:n.usedFallback,citations:{create:s.map(i=>({chunkId:i.chunkId,marker:i.marker,score:i.score,snippet:i.snippet}))}}});return await y.chatSession.update({where:{id:e},data:{updatedAt:new Date}}),o}const Ht=`You also know the student's own schedule, given below under STUDENT SCHEDULE.
It comes from their timetable, calendar and to-do list and is authoritative for
what happens when. Refer to it as "your schedule" or "your timetable" — it has
no passage number: never write a bracket for it — not [Student Schedule], not
[schedule], nothing — plain words only. For a question about today,
tomorrow or the week: (1) list the classes and due items from the schedule with
their times, in order; (2) for each class, say what to prepare — the file the
schedule names for this week, or the reading, chapter or topic the syllabus
assigns — and teach its main points so the student walks in ready, citing the
passages by their numbers only (never a file name in brackets); (3) if nothing
names a preparation for that class, say so rather than guessing; (4) end with
the open to-dos that are relevant. Times in the schedule are the student's
local time; write every time the way it is given there — "10:30 am",
"5 pm", "9:30 pm" — never as 24-hour "17:00".`,Jt=/\b(everything|all (?:the|of the|my)|entire|whole|complete(?:ly)?|in detail|detailed|thorough(?:ly)?|summari[sz]e|summary|outline|overview|go (?:over|through)|walk me through|cover|list (?:all|every)|every(?:thing)?)\b/i;function Qt(e){return Jt.test(e)}const Yt=4;async function Gt(e,t,s){const n=e?.length?e:t?[t]:null;return!n||n.length>Yt?null:We(n,s)}async function We(e,t){const s=await Le(e,t,O.CHAT_CONTEXT_TOKENS);if(s.rows.length===0)return null;const n=[...new Set(s.rows.map(i=>i.document.fileName))].join(", "),o=s.complete?`The passages below are ${n} in full (${s.total} passages, in order).`:`The passages below are ${s.rows.length} of ${s.total} passages of ${n}: every passage matching the question (${s.matched}) plus as much of the rest, in order, as fits. Say so if something you would expect seems to be missing.`;return{chunks:s.rows.map(ze),note:o}}function ze(e){return{id:e.id,documentId:e.documentId,documentName:e.document.fileName,ordinal:e.ordinal,text:e.repairedText??e.text,tokenCount:e.tokenCount,type:we(e.type),location:{page:e.page??void 0,pageStart:e.pageStart??void 0,pageEnd:e.pageEnd??void 0,bbox:L(e.bbox,void 0),headingPath:L(e.headingPath,[]),charStart:e.charStart??void 0,charEnd:e.charEnd??void 0},score:1,createdAt:e.createdAt.toISOString()}}const Vt=e=>e.trim().split(/\s+/).length<=8||/\b(this|that|it|here|these|those|the card|the slide|the picture|the diagram)\b/i.test(e);async function Ue(e){const t=e.sessionId?await y.chatSession.findUniqueOrThrow({where:{id:e.sessionId}}):await y.chatSession.create({data:{title:e.question.slice(0,60),documentIds:JSON.stringify(e.documentIds??[]),profileId:e.profileId??null}}),s=e.documentIds;e.sessionId&&await y.chatSession.update({where:{id:t.id},data:{documentIds:JSON.stringify(s??[])}}),await y.chatMessage.create({data:{sessionId:t.id,role:"user",content:e.question}});const{ordinal:n,clean:o}=jt(e.question);let i=[],a,r=[],c=null;if(e.contextProfileId){const f=await $t(e.contextProfileId,o||e.question);f&&(r=f.contextChunks,i=f.gaps,a=f.stats)}if(r.length===0){const f=o||e.question,v=e.retrievalQuery?.trim()||(e.followFrom?`${e.followFrom} ${f}`:f),$=!e.retrievalQuery?.trim()&&!e.followFrom&&e.onScreen?.trim()&&Vt(f)?e.onScreen.trim().slice(0,300):null,k=$?`${$} ${f}`:v;if(e.retrievalQuery?.trim())r=await J(v,{documentIds:s,topK:e.topK??O.CHAT_TOP_K,relevance:"soft"});else{const S=await ht(v,s),x=S.length?await We(S.map(N=>N.id),v):Qt(v)?await Gt(s,e.activeDocumentId??null,v):null;x?(r=x.chunks,c=x.note):r=await J(k,{documentIds:s,topK:e.topK??O.CHAT_TOP_K,relevance:"soft",prefer:s?void 0:e.preferDocumentIds})}}const d=await mt(e.profileId),h=pt(e.question);if(d&&h){const f=d.todaysCourses.length?d.todaysCourses:d.weeksCourses,v=new Set(r.map(S=>S.id)),k=new Date().toLocaleDateString("en-US",{month:"long",day:"numeric"});for(const S of f.slice(0,5)){const x=await J(`${S} schedule ${d.week?`week ${d.week}`:"this week"} ${k} topic readings prepare before lecture`,{documentIds:s,topK:4,relevance:"strict"});for(const N of x)v.has(N.id)||(v.add(N.id),r.push(N))}for(const S of d.weekFiles){const x=await y.chunk.findMany({where:{documentId:S.documentId},orderBy:{ordinal:"asc"},take:4,include:{document:{select:{fileName:!0}}}});for(const N of x)v.has(N.id)||(v.add(N.id),r.push(ze(N)))}}const l=e.activeDocumentId??(s?.length===1?s[0]:void 0);if(n!==null&&l){const f=await y.chunk.findFirst({where:{documentId:l,ordinal:n},include:{document:{select:{fileName:!0}}}});f&&(r=[{id:f.id,documentId:f.documentId,documentName:f.document.fileName,ordinal:f.ordinal,text:f.text,tokenCount:f.tokenCount,type:we(f.type),location:{page:f.page??void 0,pageStart:f.pageStart??void 0,pageEnd:f.pageEnd??void 0,bbox:L(f.bbox,void 0),headingPath:L(f.headingPath,[]),charStart:f.charStart??void 0,charEnd:f.charEnd??void 0},score:1,createdAt:f.createdAt.toISOString()},...r.filter($=>$.id!==f.id)].slice(0,e.topK??6))}const w=(await y.chatMessage.findMany({where:{sessionId:t.id},orderBy:{createdAt:"desc"},take:e.systemExtra?3:8,select:{role:!0,content:!0}})).reverse().slice(0,-1).map(f=>({role:f.role,content:f.content})),p=d?h?`${ie}

${Ht}

STUDENT SCHEDULE:
${d.text}`:`${ie}

${d.text.split(`
`)[0]} This question is about the material, not the
student's timetable: answer it directly and do not list their classes,
due dates or to-dos unless they ask.`:ie,g=e.systemExtra?`${St}

${e.systemExtra}`:p,u=e.memoryNote?`${g}

${e.memoryNote}`:g,b=e.onScreen?.trim()?`${u}

On the student's screen as they ask (what "this" or "it" refers to, unless they say otherwise):
${e.onScreen.trim().slice(0,600)}`:u;return{session:t,chunks:r,gaps:i,contextStats:a,messages:[{role:"system",content:b},...w,{role:"user",content:xt(e.promptOverride??(n!==null?`${o}

(The student is reading passage [1] and is asking about it.)`:e.question),r,c)}]}}const Xt=24e3;function Ke(e,t){return e.preferProvider&&t.reduce((n,o)=>n+o.content.length,0)<Xt?e.preferProvider:void 0}async function*$s(e,t){ae("routed");const{session:s,chunks:n,messages:o,gaps:i,contextStats:a}=await Ue(e);ae("retrieved");let r="",c=0,d;try{for await(const g of ut({messages:o,temperature:.2,maxTokens:O.CHAT_ANSWER_TOKENS,stream:!0,prefer:Ke(e,o)},t)){if(g.usage&&(d=g.usage),g.done)break;r+=g.delta;const u=Q(D(r),n),b=u.length>c;b&&(c=u.length),yield{delta:g.delta,done:!1,...b?{citations:u}:{}}}}catch(g){if(t?.aborted){if(r.trim()){const u=`${D(r)}

_[stopped]_`,b=Q(u,n),f=await ce(s.id,u,b,{provider:"groq",model:"aborted",promptTokens:0,completionTokens:0,latencyMs:0,usedFallback:!1});yield{delta:"",done:!0,content:u,citations:b,messageId:f.id,sessionId:s.id}}return}yield{delta:"",done:!0,error:g.message,sessionId:s.id};return}const l=t?.aborted??!1?`${D(r)}

_[stopped]_`:D(r),m=Q(l,n),w=d??{provider:"groq",model:"unknown",promptTokens:0,completionTokens:0,latencyMs:0,usedFallback:!1},p=await ce(s.id,l,m,w);yield{delta:"",done:!0,content:l,citations:m,messageId:p.id,sessionId:s.id,usage:w,meter:lt(),contextChars:o.reduce((g,u)=>g+u.content.length,0),...i.length>0?{gaps:i}:{},...a?{contextStats:a}:{}}}async function Ss(e){const{session:t,chunks:s,messages:n,gaps:o,contextStats:i}=await Ue(e),a=await dt({messages:n,temperature:.2,maxTokens:O.CHAT_ANSWER_TOKENS,prefer:Ke(e,n)}),r=D(a.text),c=Q(r,s),d=await ce(t.id,r,c,a.usage);return{sessionId:t.id,message:{id:d.id,sessionId:t.id,role:"assistant",content:d.content,citations:c,usage:a.usage,createdAt:d.createdAt.toISOString()},gaps:o,contextStats:i}}const P=e=>e.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function Zt(e,t){const s=P(e).split(" "),n=P(t);if(!n)return 0;for(let o=s.length;o>=1;o-=1){const i=s.slice(0,o).join(" ");if(i===n)return i.length+100;if(o===1&&i.length>=3&&n.split(" ")[0]===i)return i.length+50;const a=n.split(" ")[0];if(o===1&&i.length>=4&&i.length<=a.length&&(a.startsWith(i)||i.length>=5&&fe(i,a,1)<=1))return i.length+40}return 0}async function Be(e){if(!e.trim())return null;const t=await y.libraryFolder.findMany({select:{id:!0,name:!0,parentId:!0}});let s=null;for(const c of t){const d=Zt(e,c.name);d>(s?.score??0)&&(s={id:c.id,name:c.name,score:d})}if(!s)return null;const n=new Set([s.id]);for(let c=!0;c;){c=!1;for(const d of t)d.parentId&&n.has(d.parentId)&&!n.has(d.id)&&(n.add(d.id),c=!0)}const o=await y.document.findMany({where:{folderId:{in:[...n]},status:"ready"},select:{id:!0}});if(o.length===0)return null;const i=e.trim().split(/\s+/),a=P(s.name).split(" ").length,r=s.score>=100?a:1;return{folderId:s.id,name:s.name,documentIds:o.map(c=>c.id),rest:i.slice(r).join(" ")}}const He=new Set(["lecture","lectures","week","part","unit","module","chapter","lab","notes","slides","reading","readings","syllabus","outline","course","class","exam","midterm","final","the","and","for","intro","introduction","essentials","template","students","fall","winter","summer"]);function Ne(e){const t=P(e.replace(/([a-z])(\d)/gi,"$1 $2").replace(/(\d)([a-z])/gi,"$1 $2")).split(" ").filter(Boolean),s=[];return t.forEach((n,o)=>{if(/^\d{4}$/.test(n)){s.push(n);const i=t[o-1];i&&/^[a-z]{2,}$/.test(i)&&!He.has(i)&&s.push(i)}}),s}async function xs(e){const t=P(e.replace(/([a-z])(\d)/gi,"$1 $2").replace(/(\d)([a-z])/gi,"$1 $2")).split(" ").filter(Boolean),s=t.filter(u=>u.length>=2);if(s.length===0)return null;const[n,o]=await Promise.all([y.libraryFolder.findMany({select:{id:!0,name:!0,parentId:!0}}),y.document.findMany({where:{status:"ready",folderId:{not:null}},select:{id:!0,fileName:!0,meta:!0,folderId:!0}})]),i=new Map(n.map(u=>[u.id,u])),a=u=>{let b=i.get(u);for(let f=0;b?.parentId&&f<64;f+=1)b=i.get(b.parentId)??b;return b?.id??u},r=new Map,c=new Set,d=(u,b,f)=>{u.length<2||He.has(u)||(r.set(u,(r.get(u)??new Set).add(b)),f&&c.add(u))};for(const u of n)if(!u.parentId){for(const b of P(u.name).split(" "))(!/^\d+$/.test(b)||b.length===4)&&d(b,u.id,!1);for(const b of Ne(u.name))d(b,u.id,!0)}for(const u of o){const b=a(u.folderId),{label:f}=vt(u);for(const v of Ne(`${u.fileName} ${f??""}`))d(v,b,!0)}const h=new Set,l=new Set;let m=!1;for(const u of s)for(const[b,f]of r)f.size!==1||!(u===b||u.length>=5&&b.length>=5&&!/\d/.test(u)&&fe(u,b,1)<=1)||(h.add([...f][0]),l.add(u),m||=c.has(b));if(h.size===0)return null;const w=new Set(h);for(let u=!0;u;){u=!1;for(const b of n)b.parentId&&w.has(b.parentId)&&!w.has(b.id)&&(w.add(b.id),u=!0)}const p=o.filter(u=>w.has(u.folderId)).map(u=>u.id);if(p.length===0)return null;const g=t.filter(u=>!l.has(u)).join(" ");return{folderIds:[...h],names:[...h].map(u=>i.get(u).name),documentIds:p,rest:g,byCode:m}}const U=["A","B","C","D"];function en(e){const t=/\b(scenarios?|cases?|clinical|vignettes?|exam[- ]style|exam|applied|application)\b/gi,s=/\b(concepts?|definitions?|recall|terms?|basics?)\b/gi;return t.test(e)?{style:"scenario",rest:e.replace(t," ").replace(/\s+/g," ").trim()}:s.test(e)?{style:"concept",rest:e.replace(s," ").replace(/\s+/g," ").trim()}:{style:"mix",rest:e}}function tn(e,t){return e==="concept"?"concept":e==="scenario"?"scenario":t%3===2?"concept":"scenario"}function de(){return{asked:0,correct:0,answered:0,current:null,queue:[],recent:[],usedChunks:[],results:[]}}function Je(e,t,s=Math.random){const n=[e,...t.slice(0,3)];for(let o=n.length-1;o>0;o-=1){const i=Math.floor(s()*(o+1));[n[o],n[i]]=[n[i],n[o]]}return{options:n,answer:n.indexOf(e)}}function nn(e){const t=e.options[e.answer],s=e.options.filter((o,i)=>i!==e.answer),n=Je(t,s);return{...e,...n,revisit:!0,id:`${e.id}~`}}function ue(e,t){const s={id:e.id,number:t,scenario:e.scenario??null,question:e.question,options:e.options,lecture:e.documentName?T(e.documentName):null,revisit:!!e.revisit};return`\`\`\`quiz
${JSON.stringify(s)}
\`\`\``}function Ee(e,t,s){const n={id:e.id,answer:e.answer,chosen:s,outcome:t};return`\`\`\`quiz-result
${JSON.stringify(n)}
\`\`\``}const sn=/^\s*(?:(?:is\s+it|it'?s|it\s+is|i\s+think(?:\s+it'?s)?|i'?d\s+say|answer(?:\s+is)?|option|maybe|probably|my\s+answer\s+is)\s*[:\-]?\s*)?\(?([a-d])\)?\s*[.?!]*\s*$/i,on=/^\s*(?:i\s+)?(?:don'?t|do\s+not|dont|dunno)\s+know\b|^\s*idk\b|^\s*no\s+(?:idea|clue)\b|^\s*not\s+sure\b|^\s*(?:skip|pass)\b|^\s*\?+\s*$|^\s*(?:i\s+)?(?:have\s+)?no\s+idea\b|^\s*i\s+forgot\b/i,rn=/\?\s*$|^\s*(?:what|why|how|when|where|which|who|whats|what's|can\s+you|could\s+you|would\s+you|explain|tell\s+me|remind\s+me|define|is\s+there|does|do\s+you|what\s+does)\b/i;function an(e,t){const s=e.trim(),n=s.match(sn);if(n)return{kind:"choice",index:U.indexOf(n[1].toUpperCase())};const o=s.match(/^\(?([a-d])\)?\s*[.):—–-]\s+(.+)$/is);if(o){const a=U.indexOf(o[1].toUpperCase()),r=t.options[a]?.trim().toLowerCase()??"",c=o[2].trim().toLowerCase();if(r&&(c===r||r.startsWith(c.slice(0,24))))return{kind:"choice",index:a}}const i=t.options.findIndex(a=>a.trim().toLowerCase()===s.toLowerCase());return i>=0?{kind:"choice",index:i}:on.test(s)?{kind:"unknown"}:rn.test(s)?{kind:"asking"}:{kind:"free"}}function Te(e,t){const s=[...e];for(let n=s.length-1;n>0;n-=1){const o=Math.floor(Math.random()*(n+1));[s[n],s[o]]=[s[o],s[n]]}return s.slice(0,t)}async function cn(e,t,s,n){if(t.length>0){const r=await y.chunk.findMany({where:{documentId:{in:t}},select:{id:!0,text:!0,repairedText:!0,documentId:!0,document:{select:{fileName:!0}}}});let c=r.filter(l=>!e.usedChunks.includes(l.id)&&(l.repairedText??l.text).length>200);const d=s.toLowerCase().match(/[a-z]{4,}/g)??[],h=d.length?c.filter(l=>d.some(m=>(l.repairedText??l.text).toLowerCase().includes(m))):[];return h.length>=4&&(c=h),c.length<4&&(e.usedChunks=[],c=r),Te(c,5).map(l=>({id:l.id,text:l.repairedText??l.text,documentId:l.documentId,documentName:l.document.fileName}))}const o=[s,...n].filter(Boolean).join(" ")||"key concepts",i=await J(o,{topK:14}),a=i.filter(r=>!e.usedChunks.includes(r.id));return Te(a.length>=4?a:i,5).map(r=>({id:r.id,text:r.text,documentId:r.documentId,documentName:r.documentName}))}const dn=V({scenario:I().max(1200).nullish(),question:I().min(8).max(500),correct:I().min(1).max(300),wrong:z(I().min(1).max(300)).length(3),explanation:I().min(8).max(700),concept:I().min(2).max(80),source:Me().int().min(1).max(10)}),un=`You write one multiple-choice question for a student, from their course
material. Reply with JSON only:

{"question": string, "correct": string, "wrong": [string, string, string],
 "explanation": string, "concept": string, "source": number}

- question: answerable from the numbered PASSAGES alone, at the level of the
  course's own exams. Test understanding — a mechanism, a consequence, a
  comparison — rather than a word that merely appears in a slide. Phrase it
  so it can be answered WITHOUT seeing the options, because the student may
  answer in writing: "What does the first-pass effect do to an oral drug's
  bioavailability, and why?" — never "Which of the following…".
- correct: the right answer, one short line.
- wrong: three wrong answers a student who half-knows the topic would find
  believable: the same length and style as the right one, each wrong for a
  reason. Never "all of the above", "none of the above", or a joke option.
- Do not letter or number the options; they are shuffled after you write
  them.
- explanation: one or two sentences on why the right answer is right, in
  your own words — never "see passage 2" or any passage number; the student
  never sees the passages' numbers.
- concept: the concept tested, two to five words, in the course's terms.
- source: the number of the passage the question comes from.

When a point listed under STILL TO REFINE fits the passages, test that —
it is what the student most needs practice on. Never repeat, or closely
rephrase, a question under ALREADY ASKED.`,ln=`THIS QUESTION IS A SCENARIO, written like an exam case. Add to the JSON:
 "scenario": string

- scenario: 2 to 4 sentences describing a realistic situation that can only be
  worked out with the concepts in the PASSAGES. For a health science (pathology,
  pharmacology, physiology, microbiology, anatomy…) make it a patient: age and
  sex, what they present with, the findings, lab values with units, drugs and
  doses, timeline. For any other subject make it an experiment, a dataset, a
  lab result, a worked problem or a real-world situation (e.g. two sequences
  and a scoring scheme; a program's output; an observation in the field),
  with no patient-style details (no age or sex) unless the subject is health.
  Use the lecture's real numbers, terms and mechanisms; invent only the
  person or the setting, never a fact the passages do not support.
- The scenario must NOT name the condition, the mechanism or the answer: the
  student works it out from the findings.
- question: asks them to APPLY the lecture to the case: predict what happens
  next, explain a finding, identify the process or condition, choose the best
  next step or drug, or interpret a result. One clear question about THIS case
  ("What best explains her rising potassium?"), never a definition.
- correct and wrong: answers about this case, each a plausible line of
  reasoning; the wrong ones are what a student who half-knows the lecture
  would pick.
- explanation: walk from the case's findings to the answer in one or two
  sentences, naming the lecture's concept.`,hn='THIS QUESTION IS A CONCEPT QUESTION: no scenario. Return "scenario": null.';async function mn(e){const t=e.kind??"concept",s=e.passages.map((c,d)=>`[${d+1}] (${c.documentName})
${c.text.slice(0,1400)}`).join(`

---

`),n=[e.refine.length?`STILL TO REFINE:
${e.refine.map(c=>`- ${c}`).join(`
`)}`:"",e.recent.length?`ALREADY ASKED:
${e.recent.map(c=>`- ${c}`).join(`
`)}`:"",e.howTheyLikeIt?`HOW THE STUDENT WANTS TO BE QUIZZED:
${e.howTheyLikeIt}`:""].filter(Boolean).join(`

`),{value:o}=await pe({messages:[{role:"system",content:`${un}

${t==="scenario"?ln:hn}`},{role:"user",content:`PASSAGES:

${s}${n?`

${n}`:""}`}],temperature:.6,maxTokens:1800,prefer:"groq",reasoning:"low"},c=>dn.parse(c)),i=e.passages[o.source-1]??e.passages[0],a=Je(o.correct.trim(),o.wrong.map(c=>c.trim())),r=t==="scenario"&&o.scenario?.trim()||void 0;return{id:Math.random().toString(36).slice(2,10),...r?{scenario:r}:{},question:o.question.trim(),...a,explanation:o.explanation.trim(),concept:o.concept.trim(),documentId:i?.documentId??null,documentName:i?.documentName??null}}async function pn(e,t){const s=await cn(e,t.documentIds,t.topic,t.refine);if(s.length===0)throw new Error("There is nothing in your library to quiz you on yet.");const n=await mn({passages:s,refine:t.refine,recent:e.recent,howTheyLikeIt:t.howTheyLikeIt,kind:tn(e.style,e.asked)});return e.usedChunks.push(...s.map(o=>o.id)),e.usedChunks=e.usedChunks.slice(-200),n}const fn=V({correct:qe(),closest:Me().int().min(1).max(4).nullable().optional(),got:z(I().max(240)).max(4).default([]),missing:z(I().max(240)).max(4).default([])});async function wn(e,t){const s=e.options.map((i,a)=>`${a+1}. ${i}`).join(`
`),{value:n}=await pe({messages:[{role:"system",content:`A student answered a quiz question in their own words, and may have
explained their reasoning. Judge it against the correct option. Reply with
JSON only:

{"correct": boolean, "closest": 1-4 or null, "got": string[], "missing": string[]}

- correct: their answer means the same as the correct option. Accept other
  wording of the right idea; do not accept a vaguer statement that would
  also fit a wrong option.
- closest: the option their answer amounts to, or null.
- got: each specific point in their answer or reasoning that is right, as
  a short phrase. Empty if none.
- missing: each specific point that is missing or wrong in their answer or
  reasoning, named as the idea itself. Empty if it is complete.`},{role:"user",content:`${e.scenario?`CASE: ${e.scenario}

`:""}QUESTION: ${e.question}

OPTIONS:
${s}

CORRECT OPTION: ${e.answer+1}

THE STUDENT WROTE: ${t.slice(0,1e3)}`}],temperature:0,maxTokens:500,prefer:"groq",reasoning:"low"},i=>fn.parse(i)),o=[n.got.length?`**✓ You've got:** ${n.got.join("; ")}`:"",n.missing.length?`**↻ To refine:** ${n.missing.join("; ")}`:""].filter(Boolean);return{correct:n.correct,chosen:n.closest?n.closest-1:null,note:o.join(`  
`),got:n.got,missing:n.missing}}function gn(e,t,s,n=""){const o=`**${U[e.answer]}.** ${e.options[e.answer]}`,i=e.explanation;if(t==="correct")return`✓ **Correct** — ${o}

${n?`${n}

`:""}${i}`;if(t==="unknown")return`**The answer is** ${o}

${i}

_That one will come back in a few questions._`;const a=s!==null&&s!==e.answer?`

You chose **${U[s]}.** ${e.options[s]}`:"";return`✗ **Not quite — the answer is** ${o}${a}

${n?`${n}

`:""}${i}

_That one will come back in a few questions._`}async function yn(e,t,s=null){const n=(e.explanation.split(/(?<=[.!?])\s/)[0]??e.explanation).slice(0,200);try{await ft({concept:e.concept,understood:s?.got.length?s.got:t?[n]:[],refine:s?.missing.length?s.missing:t?[]:[n],score:t?1:0,documentId:e.documentId,documentName:e.documentName})}catch(o){console.warn(`quiz: could not remember a result: ${o.message}`)}}const bn=3;function re(e,t,s){const n=t.id.replace(/~+$/,"");e.queue=e.queue.filter(o=>o.question.id.replace(/~+$/,"")!==n),e.queue.push({question:t,dueAt:e.asked+bn,reason:s})}function vn(e){const t=e.trim().match(/^\/([a-z][a-z0-9_-]{0,31})\b[ \t]*([\s\S]*)$/i);return t?{keyword:t[1].toLowerCase(),rest:t[2].trim()}:null}function kn(e,t){const s=e.length>=7?2:e.length>=3?1:0;return t.map(n=>({keyword:n,d:e.length>=3&&n.startsWith(e)?0:s?fe(e,n,s):s+1})).filter(n=>n.d<=s).sort((n,o)=>n.d-o.d).slice(0,3).map(n=>n.keyword)}function $n(e){const t=e.trim().match(/^(?:(?:can|could|would) you |please |pls |ok |okay )*(?:quiz|test) me(?:\s+(?:on|about|over|in|with|from))?\b\s*([\s\S]*)$/i);return t?{keyword:"quiz",rest:t[1].split(/[:\n]/)[0].replace(/\b(please|pls|now|again)\b/gi," ").replace(/[?.!]+$/,"").replace(/\s+/g," ").trim()}:null}const Ie=[{keyword:"skim",title:"Skim a lecture",description:"Objectives first, then your keywords, then the concept — one at a time. One lecture or several: /skim pharmacodynamics I and II.",instructions:"",position:10},{keyword:"teach",title:"Teach me a lecture",description:"A guided lesson through everything a lecture asks you to know, section by section, around one real-life case. One lecture or several: /teach pharmacodynamics I and II.",instructions:"",position:12},{keyword:"calendar",title:"Add to the calendar",description:"Put something on your calendar exactly as you say it, no guessing: /calendar PATH quiz Friday 2pm. Move, rename or delete too: /calendar move my PHYS midterm to Nov 13.",instructions:"",position:4},{keyword:"cases",title:"Practise with cases",description:"Exam-style cases from your lectures, one learning objective at a time: answer in your own words, get feedback, and keep going. A lecture, several, or a whole course: /cases pathology.",instructions:"",position:14},{keyword:"objectives",title:"Show the objectives",description:"Learning objectives, grouped — /objectives <lecture>, several (week 1-3, PD I & II), or where you are in a skim.",instructions:"",position:20},{keyword:"next",title:"Next objective",description:"Skip ahead without finishing this one.",instructions:"",position:30},{keyword:"back",title:"Previous objective",description:"Go back to the objective before this one.",instructions:"",position:40},{keyword:"stop",title:"End the run",description:"Stop the framework and go back to ordinary questions.",instructions:"",position:50},{keyword:"tidy",title:"Tidy the calendar",description:'Find duplicates and vague entries ("Quiz 2" — which course?) and fix them in one go.',instructions:"",position:55},{keyword:"review",title:"What to review",description:"The units and concepts your answers say need work, weakest first.",instructions:"",position:57},{keyword:"commands",title:"List commands",description:"Every keyword you can type, including your own.",instructions:"",position:60},{keyword:"quiz",title:"Quiz me",description:"Multiple choice, marked at once; what you miss or skip comes back until you get it.",instructions:`Run a quiz, do not lecture.

Ask ONE question at a time, in the style of the course's own assessments, on
the material in the passages. Number it. Then stop and wait — do not answer it
yourself in the same message.

When the student's next message is an attempt, mark it first: say what was
right, what was missing, and the one thing that would have earned the mark.
Keep the marking under 120 words, cite the passage the answer comes from, and
then ask the next question.`,position:70},{keyword:"diagram",title:"Draw it",description:"A graph or diagram of a concept, drawn for you — curves, processes, B+ trees, joins and unions.",instructions:`Draw what the student named as ONE figure, then explain it.

Choose the kind that shows it best: a plot for anything that changes with
time or with another quantity, bars to compare a few values, steps for a
process in order; for computer science, a tree (B+ tree, BST, heap), a
relational figure (tables in, operator, table out) or a Venn diagram, with
frames to step through an operation. Then, under the figure, explain what it shows in under
150 words, cited from the passages — what each curve, bar or step means,
and the one thing to notice.

${Nt}`,position:75},{keyword:"eli5",title:"Explain simply",description:"The concept in plain words and an everyday analogy, then the proper terms.",instructions:`Explain it as you would to someone who has never taken the course.

Plain words and short sentences first, with one everyday analogy that actually
maps onto the mechanism. Then a short "**In the course's words**" section that
gives the proper terminology for each piece you just described, cited. Say
where the analogy breaks down. Under 300 words.`,position:80}],Sn={draw:"diagram",lesson:"teach"},xn=new Set(["skim","teach","cases","quiz","tidy","review","objectives","next","back","stop","commands"]);function Nn(e,t){const s=n=>n.trim().split(`
`)[0].trim();return e.title===t.title&&s(e.instructions)===s(t.instructions)}async function le(){const e=await y.studyCommand.findMany(),t=new Set(e.map(n=>n.keyword)),s=Ie.filter(n=>!t.has(n.keyword));s.length>0&&await y.studyCommand.createMany({data:s.map(n=>({...n,builtin:!0}))});for(const n of e){const o=Ie.find(i=>i.keyword===n.keyword);!n.builtin||!o||Nn(n,o)&&(n.description===o.description&&n.instructions===o.instructions||await y.studyCommand.update({where:{id:n.id},data:{description:o.description,instructions:o.instructions}}))}return y.studyCommand.findMany({orderBy:[{position:"asc"},{keyword:"asc"}]})}async function Qe(e){return await le(),y.studyCommand.findUnique({where:{keyword:e}})}function R(e){try{const t=JSON.parse(e.objectives);return Array.isArray(t)?t:[]}catch{return[]}}function j(e){try{const t=JSON.parse(e.documentIds);return Array.isArray(t)?t:[]}catch{return[]}}const En=V({groups:z(V({title:I().min(1).max(80),objectives:z(I().min(3).max(400)).min(1)})).min(1),derived:qe().default(!1)}),Tn=`You read one lecture and return its learning objectives as JSON.

A deck states them as "learning objectives", "learning outcomes", "by the end
of this lecture you should be able to…", or a list of "you will be able to…"
bullets, usually in the first few slides and sometimes repeated per section.
Those are the objectives: return them in the lecture's own words, lightly
tidied into one sentence each. Do not invent, merge or generalise them.

If the lecture states none anywhere, write one objective per major section
yourself — start each with a verb the section actually demands ("Describe",
"Compare", "Calculate") — and set "derived" to true.

Every objective, found or written, is a sentence saying what the student
should be able to DO, and begins with a verb. Some of this material is a
transcript of the lecture being spoken, mis-heard words and all. Never
return a sentence lifted from speech or narration — "What is inflammation?",
"Let's start with the vascular phase", "Okay, so the complement system" are
not objectives, they are the teacher talking. Write what that passage
teaches the student to do instead, and set "derived" to true. Correct
obvious mis-hearings from context ("information" for "inflammation") and use
the subject's proper terms.

Then group the objectives into 2 to 6 groups of objectives that are about the
same thing, keeping the lecture's own order within and between groups. Title
each group with three or four words naming what it covers.

Return at most 24 objectives in total. Reply with JSON only:
{"derived": false, "groups": [{"title": "...", "objectives": ["...", "..."]}]}`,In=O.CHAT_CONTEXT_TOKENS;function jn(e){return e.map(t=>`${t.page?` (p.${t.page})`:""}
${t.repairedText??t.text}`).join(`

`)}async function On(e,t){const{value:s}=await pe({messages:[{role:"system",content:Tn},{role:"user",content:`LECTURE:

${e}`}],temperature:.1,maxTokens:2e3,prefer:t},o=>En.parse(o)),n=[];for(const o of s.groups)for(const i of o.objectives){if(n.length>=24)break;n.push({group:o.title.trim(),text:i.trim()})}return{objectives:n,derived:s.derived}}async function Ye(e){const t=JSON.stringify(e),s=await y.studyRun.findFirst({where:{command:"skim",documentIds:t},orderBy:{createdAt:"desc"}});if(!s)return null;const n=R(s);return n.length===0||await y.document.findFirst({where:{id:{in:e},updatedAt:{gt:s.createdAt}},select:{id:!0}})?null:{objectives:n,derived:s.derived}}const Ge=e=>`objectives.mined.${[...e].sort().join(",")}`;async function Ve(e){const t=await y.appSetting.findUnique({where:{key:Ge(e)}});if(!t)return null;try{const s=JSON.parse(t.value);return await y.document.findFirst({where:{id:{in:e},updatedAt:{gt:new Date(s.at)}},select:{id:!0}})||s.objectives.length===0?null:{objectives:s.objectives,derived:s.derived}}catch{return null}}async function Xe(e){return await Ve(e)??await Ye(e)}async function Z(e){const t=await Ve(e)??await Ye(e);if(t)return t;const s=await Le(e,"learning objectives",In);if(s.rows.length===0)return{objectives:[],derived:!1};const n=jn(s.rows).slice(0,6e4),o=await On(n,n.length<qn?C:void 0);if(o.objectives.length){const i=Ge(e),a=JSON.stringify({...o,at:new Date().toISOString()});await y.appSetting.upsert({where:{key:i},create:{key:i,value:a},update:{value:a}}).catch(()=>{})}return o}function An(e,t,s){const n=t[s];return`${s+1} of ${t.length}${n?` · ${n.group}`:""}`}function W(e,t,s){const n=t[s];return`**${An(e,t,s)}**

> ${n.text}

**First words that come to mind?** Type anything — one word is enough, and "no idea" is an answer.`}const Ze=.45,Cn=.2;async function ge(e,t,s,n){const o=[n.best,...n.others].filter(l=>!!(l&&l.score>=Cn)),i=[...new Set([...(s?.docs??[]).map(l=>l.id),...o.map(l=>l.id)])];if(i.length===0){const l=["teach","skim","cases"].includes(e)?`, or type \`/${e}\` alone to see your lectures`:"";return`Nothing in your library looks like "${t}". Try a few words from its title or what it covers${l}.`}const a=await y.document.findMany({where:{id:{in:i}},select:{id:!0,fileName:!0,meta:!0}}),r=new Map(a.map(l=>[l.id,l])),c=[],d=(s?.docs??[]).map(l=>r.get(l.id)).filter(l=>!!l);d.length>1&&c.push(`- \`/${e} ${d.map($e).join(" + ")}\` — all ${d.length} together`);const h=new Set;for(const l of o){const m=r.get(l.id);if(!m)continue;const w=$e(m);if(!h.has(w.toLowerCase())&&(h.add(w.toLowerCase()),c.push(`- \`/${e} ${w}\``),h.size>=4))break}return`Which lecture did you mean by "${t}"?

${c.join(`
`)}

_Click one to start it, or type the command again with more of its name._`}function Rn(e,t,s){return ge(e,t,null,s)}async function ne(e,t,s){const n=await Pe(t,Ze,s);return n.docs.length===0?{found:n,ask:await Rn(e,t,n.single)}:n.confident?{found:n,ask:null}:{found:n,ask:await ge(e,t,n,n.single)}}function _n(e,t){if(t.clear)return"";const s=t.others.filter(n=>t.best&&t.best.score-n.score<.12).slice(0,2);return s.length===0?"":`

_Not the one? ${s.map(n=>`\`/${e} ${T(n.fileName)}\``).join(" or ")}_`}async function se(e){if(e.length===1)return Z([e[0].id]);const t=await Promise.all(e.map(o=>Z([o.id]))),s=[];let n=!1;return t.forEach((o,i)=>{n||=o.derived;for(const a of o.objectives)s.push({group:`${T(e[i].fileName)} · ${a.group}`,text:a.text})}),{objectives:s,derived:n}}function et(e,t){return t>1?e?"_Where a lecture states no objectives, they are one per section. In lecture order._":"_Straight from the lectures, in their order._":e?"_This lecture states no objectives, so these are one per section, in its order._":"_Straight from the lecture, in its order._"}const E=e=>e.map(t=>t.fileName).join(" + ");function tt(e,t){const s=[];return t.series&&s.push(`All ${t.docs.length} parts. For one, type \`/${e} ${T(t.docs[0].fileName)}\`.`),t.missing.length&&s.push(`Couldn't find ${t.missing.map(n=>`"${n}"`).join(", ")}.`),t.docs.length===1&&!t.series?_n(e,t.single):s.length?`

_${s.join(" ")}_`:""}async function Mn(e,t){const{found:s,ask:n}=await ne("objectives",e,t);if(n)return{text:n};const o=s.docs,{objectives:i,derived:a}=await se(o);if(i.length===0)return{text:`I couldn't read any objectives out of **${E(o)}**: it may still be processing.`};const r={cursor:-1},c=et(a,o.length);return{text:`## Objectives — ${E(o)}

**${i.length} objectives.** ${c}${tt("objectives",s)}

${ye(r,i)}

---

To work through them one at a time — your words first, then the key terms, then the concept — type \`/skim ${e}\`.`}}function ye(e,t){const s=[];let n="";return t.forEach((o,i)=>{o.group!==n&&(n=o.group,s.push(`
### ${n}`));const a=i===e.cursor?" ← you are here":"",r=i<e.cursor?"~~":"";s.push(`${i+1}. ${r}${o.text}${r}${a}`)}),s.join(`
`).trim()}const H=6,C="groq",qn=2e4,_=`You are running a study framework the student started, not answering a
question. The instructions below replace the general rules about answer
length and shape for this turn; the rules about grounding, citing passages by
number and writing mathematics inside dollar signs still hold.`,Ln=`${_}

FRAMEWORK: /skim — the student is working through one lecture's learning
objectives. They have just been shown an objective and have typed the first
words that came to mind. You are not explaining the concept yet.

Write exactly these things and nothing else:

1. What they understood and what needs refining, as two lines:
   "**✓ You've got:** " and what in their words is on target, specifically;
   "**↻ To refine:** " and the one or two ideas they are missing or have
   wrong, named. If they wrote "no idea" or anything like it, leave out the
   ✓ line and write "**↻ To refine:** all of it — a fine place to start."
   If they asked a question instead of recalling, answer it in two sentences
   first, then carry on — a student who stops to ask is still working.
2. A "**Key terms**" heading, then 3 to 6 bullets — the words a marker looks
   for in this objective. Each bullet is the term in bold, an em dash, and at
   most fifteen words saying what it means here, cited.
3. One line, starting "**The thread:**", tying those terms into a single
   sentence.
4. Exactly this line, last, on its own:
   Type anything and I'll build the whole concept.

No headings other than those. Nothing longer than two sentences anywhere.
Under 220 words in total. Do not explain the mechanism — that is the next
turn, and giving it now takes the objective away from them.`;function Pn(e,t){return`${_}

FRAMEWORK: /quiz — the student is part-way through a quiz question and has
asked you something instead of answering it.

THE QUESTION ON SCREEN: ${e}
ITS OPTIONS: ${t.map((s,n)=>`(${n+1}) ${s}`).join("  ")}

1. Answer what they asked, in under 150 words, cited from the passages.
2. Do NOT say, hint at or rule out which option is correct. Explain the idea
   they asked about; leave choosing the answer to them.
3. Stop there. Do not repeat the question; it is put back on screen for them.`}function Dn(e){return`${_}

FRAMEWORK: /skim — the student was shown an objective, gave their own words
for it, and has been given the key terms. Now build the concept.

Write:

1. A "## " heading naming the concept.
2. The concept itself, in three or four short paragraphs. Start from what the
   student already had right, add one idea per paragraph, and end where the
   objective says they should be able to stand. Use the key terms you just
   gave them, in bold on first use. Cite the passages.
3. A "**In one line**" sentence they could write in an exam.
4. A horizontal rule, then the block below copied out exactly as it is
   written, and nothing after it.

Under 350 words before the rule. No preamble, no "great question", no recap
of what they typed. If their message asked something, answer it as part of
the explanation rather than separately.

THE BLOCK TO COPY VERBATIM:

${e}`}function je(e,t,s,n,o){return`OBJECTIVE ${t+1} of ${s} (group: ${e.group}):
${e.text}

THE STUDENT'S OWN WORDS FOR IT:
${n||"(they did not write any)"}

${o==="keywords"?"Give them the key terms for this objective.":"Now build the whole concept for this objective."}`}function Fn(e,t,s){const n=s+1;return n>=t.length?`**That was the last objective — ${t.length} of ${t.length}.**

You have been through every objective in ${e.documentName}. Ask me anything about it, or start another lecture with \`/skim\`.`:`${t[n].group!==t[s].group?`### ${t[n].group}

`:""}${W(e,t,n)}`}async function Ns(e,t={}){const n=(await y.document.findMany({where:{id:{in:e},status:"ready",OR:[{pairedWithId:null},{pairedWithId:{notIn:e}}]},select:{id:!0,fileName:!0,meta:!0},orderBy:{createdAt:"asc"}})).filter(r=>!/syllabus|course outline|course information|course schedule/i.test(r.fileName)).filter((r,c,d)=>!d.slice(0,c).some(h=>kt(h.fileName,r.fileName))),o=await y.document.findMany({where:{pairedWithId:{in:n.map(r=>r.id)},status:"ready"},select:{id:!0,pairedWithId:!0}}),i=new Array(n.length).fill(null);let a=0;return await Promise.all([0,1].map(async()=>{for(;a<n.length;){const r=a++,c=n[r].id;if(t.cachedOnly){i[r]=await Xe([c]);continue}i[r]=await Z([c]).catch(async()=>(await new Promise(d=>setTimeout(d,2e3)),Z([c]).catch(()=>null)))}})),n.map((r,c)=>{const d=Fe(r),h=i[c]?.objectives??[],l=h.length?st(h):[{title:d,objectives:[`The key terms, mechanisms and numbers of ${d}`]}];return{lecture:d,documentId:r.id,documentIds:[r.id,...o.filter(m=>m.pairedWithId===r.id).map(m=>m.id)],sections:l,mined:h.length>0}})}function A(e){try{const t=JSON.parse(e.state);return{sections:t.sections??[],story:t.story??"",check:t.check??"",noteId:t.noteId??null}}catch{return{sections:[],story:"",check:"",noteId:null}}}const nt="teach.lesson.",he=e=>`${nt}${[...e].sort().join(",")}`;async function oe(){const e=await y.appSetting.findMany({where:{key:{startsWith:nt}}}),t=[];for(const s of e)try{t.push(JSON.parse(s.value))}catch{}return t.sort((s,n)=>n.updatedAt.localeCompare(s.updatedAt))}async function Wn(e){const t=await oe(),s=he(e),n=t.find(r=>he(r.documentIds)===s)??t.find(r=>r.documentIds.some(c=>e.includes(c)));if(n)return n;const i=(await y.studyRun.findMany({where:{command:"teach",cursor:{gt:0}},orderBy:{updatedAt:"desc"},take:20})).find(r=>JSON.parse(r.documentIds).some(c=>e.includes(c)));if(!i)return null;const a=A(i);return{documentIds:JSON.parse(i.documentIds),documentName:i.documentName,topic:i.topic??"",objectives:i.objectives,derived:i.derived,cursor:i.cursor,state:a,finished:!i.active&&i.cursor>=a.sections.length,updatedAt:i.updatedAt.toISOString()}}async function K(e,t,s,n=!1){const o=JSON.parse(e.documentIds),i={documentIds:o,documentName:e.documentName,topic:e.topic??"",objectives:e.objectives,derived:e.derived,cursor:t,state:s,finished:n,updatedAt:new Date().toISOString()},a=he(o),r=JSON.stringify(i);await y.appSetting.upsert({where:{key:a},create:{key:a,value:r},update:{value:r}})}function Oe(e){return`Teach — ${e.replace(/\.(pdf|docx?|pptx?)\b/gi,"").replace(/_Brightspace|\(\d+\)|_/g," ").replace(/\s+/g," ").trim()}`.slice(0,190)}async function zn(e,t){if(!O.NOTA_LOCAL_FEATURES)return null;if(e?.state.noteId){const a=await y.noteDoc.findUnique({where:{id:e.state.noteId},select:{id:!0}});if(a)return a.id}const{title:s,folderId:n}=await Un(t.map(a=>a.id)),o=[s,s.replace(/^Notes on /,"Lesson · "),Oe(E(t)),...t.map(a=>Oe(a.fileName))],i=await y.noteDoc.findFirst({where:{title:{in:o}},orderBy:{updatedAt:"desc"},select:{id:!0}});return i?i.id:(await y.noteDoc.create({data:{title:s,folderId:n},select:{id:!0}})).id}async function Un(e){const t=await y.document.findMany({where:{id:{in:e}},select:{id:!0,fileName:!0,meta:!0,folderId:!0}}),s=e.map(o=>t.find(i=>i.id===o)).filter(o=>!!o),n=s.map(o=>Fe(o));return{title:`Notes on ${n.length>2?`${n[0]} and ${n.length-1} more`:n.join(" & ")||"lecture"}`.slice(0,190),folderId:s.find(o=>o.folderId)?.folderId??null}}async function Es(e){return(await oe()).find(s=>s.state.noteId===e)?.state.sections??[]}async function Ts(e,t){const s=await ve(e);if(!s||s.command!=="teach"||!await y.noteDoc.findUnique({where:{id:t},select:{id:!0}}))return!1;const o={...A(s),noteId:t};return await y.studyRun.update({where:{sessionId:e},data:{state:JSON.stringify(o)}}),await K(s,s.cursor,o),!0}function Kn(e,t){const s=t.sections.length,n=Math.min(e.cursor,s),o=t.sections.map((c,d)=>`${d+1}. ${d<n?`~~${c.title}~~ ✓`:d===n?`**${c.title}** ← next`:c.title}`).join(`
`),i=n>=s?"Every section is taught. Answer the last check and I'll put the whole lecture together.":`Answer the last check to carry on with section ${n+1}, or \`/next\` to go straight to it.`,a=t.story?`
**The case so far:** ${t.story.split(`
`)[0]}
`:"",r=t.check?`
**Check yourself:** ${t.check}
`:"";return`## Teach — ${e.documentName}, continued

Welcome back. You've done **${n} of ${s}** sections.

${o}
${a}${r}
${i} _\`/teach ${e.topic||e.documentName} from the start\` begins again._`}function st(e){const t=[];for(const s of e){const n=t[t.length-1];n&&n.title===s.group?n.objectives.push(s.text):t.push({title:s.group,objectives:[s.text]})}return t}const Bn=`${_}

FRAMEWORK: /teach — you are teaching the student a whole lecture, section by
section, the way a great tutor would before an exam: everything its learning
objectives ask, built up from the basics, connected to what came before, and
anchored in ONE real-life case that runs through the whole lesson.

How to teach a section, from the PASSAGES:
- Cover every objective listed for the section, each under a "### " subheading
  in your own words (not the objective copied out).
- Plain words first, then the course's terms in **bold**, each defined where it
  first appears. Build each idea step by step; write a mechanism as a chain
  (cause → effect → consequence). Use the lecture's real numbers. Cite the
  passages.
- Connect it: one sentence on how this section builds on the last, when there
  was one.
- "**In the case:**" — a short paragraph applying this section to the running
  case: what it explains about it, or a new finding or development it predicts.
  Same person or situation throughout.
- "**Picture it:**" — one everyday example or analogy, only where it truly helps.
- "**Exam angle:**" — one or two lines: how this is usually examined, and the
  trap students fall into.
- End with "**Check yourself:**" and ONE short question about the case that
  needs this section's ideas applied (never a definition), then on its own
  line, exactly: _Answer in a few words, or type \`/next\` to move on._

Under 700 words for the section. No preamble, no "great question".`,Hn=`THE CASE (introduce it in this first turn): 3 to 4 sentences describing a
realistic situation that the whole lecture explains, built only from the
lecture's concepts and numbers. For a health science, a patient: age, sex,
what they present with, findings, labs, drugs and doses. For any other
subject, an experiment, a dataset, a lab result or a real-world problem, with
no patient-style details. Describe only what is OBSERVED: findings, numbers,
what happened. Never the cause, the mechanism or the diagnosis ("due to…",
"because…"): the lesson works those out, section by section. Write it under a
line starting "**The case:**".`;function ot(e,t){return e.sections.map((s,n)=>`${n+1}. ${s.title}${n<t?" (taught)":n===t?" ← now":""}`).join(`
`)}function Jn(e,t){const s=e.sections[t];return`SECTION ${t+1} of ${e.sections.length}: ${s.title}
Its objectives:
${s.objectives.map(n=>`- ${n}`).join(`
`)}`}function ee(e,t,s,n,o){const i=j(e),a=t.sections[s],r=`## Teach — ${e.documentName}

**${t.sections.length} sections, ${t.sections.reduce((h,l)=>h+l.objectives.length,0)} objectives.** We'll go section by section around one case. Answer each check in a few words; \`/next\` moves on, \`/back\` goes back a section, \`/stop\` ends.`,c=o?`Begin your reply with this header copied exactly:

${r}

Then "**The big picture:**" in three to five sentences: what this lecture is about and how its sections connect, in order. Then the case. Then a horizontal rule, then teach section 1.

${Hn}`:n?`Begin with feedback on their answer to the last check, in two lines: "**✓ You've got:** " what was right, specifically; "**↻ Add:** " what was missing or wrong. If they wrote "no idea" or skipped, leave out the ✓ line and give the answer in two sentences under "**↻ The answer:**". Then a horizontal rule, then teach this section.`:"Teach this section.",d=`LECTURE: ${e.documentName}

THE LESSON'S SECTIONS:
${ot(t,s)}

${Jn(t,s)}
${t.story?`
THE CASE SO FAR:
${t.story}
`:""}${!o&&t.check?`
THE LAST CHECK QUESTION:
${t.check}

THEIR ANSWER:
${n??"(they skipped it)"}
`:""}
${c}`;return{ask:{documentIds:i,systemExtra:Bn,retrievalQuery:`${a.title} ${a.objectives.join(" ")}`.slice(0,600),promptOverride:d,topK:10,prefer:C},advance:async h=>{const l=A(e),m=h.match(/\*\*The case:\*\*\s*([\s\S]*?)(?:\n\s*\n|\n---|$)/)?.[1]?.trim(),w=h.match(/\*\*In the case:\*\*\s*([\s\S]*?)(?:\n\s*\n|\n---|$)/)?.[1]?.trim();l.story=[m??l.story,w].filter(Boolean).join(`
`).slice(-1800),l.check=h.match(/\*\*Check yourself:\*\*\s*([\s\S]*?)(?:\n|$)/)?.[1]?.trim()??"",await y.studyRun.update({where:{sessionId:e.sessionId},data:{cursor:s+1,stage:s+1>=l.sections.length?"wrap":"lesson",state:JSON.stringify(l)}}),await K(e,s+1,l)}}}function it(e,t,s){const n=`LECTURE: ${e.documentName}

THE LESSON'S SECTIONS (all taught):
${ot(t,t.sections.length)}

THE CASE SO FAR:
${t.story||"(none)"}

THE LAST CHECK QUESTION:
${t.check||"(none)"}

THEIR ANSWER:
${s}

Begin with feedback on that answer: "**✓ You've got:** " and "**↻ Add:** " lines (or "**↻ The answer:**" if they did not know). Then a horizontal rule, then:

## Putting it together
5 to 8 bullets that connect the sections into one story of the lecture, each naming the key terms in bold, cited.

**The case, solved:** walk from the case's findings to what is going on, in four to six sentences, naming each concept from the lecture that explains a step.

**Before the exam:** the three things from this lecture most worth being able to explain cold.

End with exactly this line: Ready to test it? Type \`/quiz ${T(e.documentName.split(" + ")[0]??e.documentName)} cases\` for exam-style questions.

Under 550 words.`;return{ask:{documentIds:j(e),systemExtra:`${_}

FRAMEWORK: /teach — the last turn of a guided lesson. Pull the whole lecture together.`,retrievalQuery:t.sections.map(o=>o.title).join(" ").slice(0,600),promptOverride:n,topK:10,prefer:C},advance:async()=>{await q(e,{active:!1}),await K(e,t.sections.length,A(e),!0)}}}const Ae=/\s*\b(from the (start|beginning)|start(ing)? over|restart|afresh)\b\s*/i;async function Qn(e,t,s,n=!1){if(!t){const[u,b]=await Promise.all([y.document.findMany({where:{status:"ready"},orderBy:{createdAt:"desc"},take:6,select:{fileName:!0}}),oe()]),f=b.filter(k=>!k.finished&&k.cursor>0).slice(0,4),v=f.length?`Pick up where you left off:

${f.map(k=>`- \`/teach ${k.topic||T(k.documentName)}\` — section ${Math.min(k.cursor+1,k.state.sections.length)} of ${k.state.sections.length}`).join(`
`)}

`:"",$=u.map(k=>`- \`/teach ${T(k.fileName)}\``).join(`
`);return{reply:{text:`${v}Name the lecture to be taught, a few words is enough, or several: \`/teach pharmacodynamics I and II\`.

Recently added:

${$}`}}}const o=Ae.test(t),i=t.replace(Ae," ").trim(),{found:a,ask:r}=await ne("teach",i,s);if(r)return{reply:{text:r}};const c=a.docs,d=await Wn(c.map(u=>u.id)),h=d&&!d.finished&&d.cursor>0&&d.state.sections.length>0;if(!n&&!o&&!h)return{reply:await at(e,i,s)};const l=await zn(d,c);if(d&&!o&&!d.finished&&d.cursor>0&&d.state.sections.length>0){const u={...d.state,noteId:l},b={id:e,sessionId:e,command:"teach",documentIds:JSON.stringify(d.documentIds),documentName:d.documentName,objectives:d.objectives,derived:d.derived,cursor:d.cursor,stage:d.cursor>=u.sections.length?"wrap":"lesson",active:!0,pending:null,topic:d.topic||i,state:JSON.stringify(u)};return await y.studyRun.upsert({where:{sessionId:e},create:b,update:{...b,createdAt:new Date,updatedAt:new Date}}),await K(b,b.cursor,u),{reply:{text:Kn(b,u)}}}const{objectives:m,derived:w}=await se(c);if(m.length===0)return{reply:{text:`I couldn't read any objectives out of **${E(c)}**: it may still be processing.`}};const p={sections:st(m),story:"",check:"",noteId:l},g={id:e,sessionId:e,command:"teach",documentIds:JSON.stringify(c.map(u=>u.id)),documentName:E(c),objectives:JSON.stringify(m),derived:w,cursor:0,stage:"lesson",active:!0,pending:null,topic:i,state:JSON.stringify(p)};return await y.studyRun.upsert({where:{sessionId:e},create:g,update:{...g,createdAt:new Date,updatedAt:new Date}}),await K(g,0,p),ee(g,p,0,null,!0)}function Yn(e,t){const s=A(e);return e.cursor>=s.sections.length?it(e,s,t):ee(e,s,e.cursor,t,!1)}function Gn(e,t){const s=A(e);if(t==="objectives"){const n=s.sections.map((o,i)=>`${i+1}. **${o.title}**${i<e.cursor?" ✓":""}
${o.objectives.map(a=>`   - ${a}`).join(`
`)}`).join(`
`);return{reply:{text:`## ${e.documentName}

${n}

_Answer the last check, or \`/next\` to move on._`}}}if(t==="back"){const n=Math.max(0,e.cursor-2);return ee({...e,cursor:n},{...s,check:""},n,null,!1)}return e.cursor>=s.sections.length?it(e,s,"(they skipped it)"):ee(e,s,e.cursor,null,!1)}function B(e){try{const t=JSON.parse(e.state);return{objectives:t.objectives??R(e),practised:t.practised??{},current:t.current??null,past:t.past??[],given:t.given??0}}catch{return{objectives:R(e),practised:{},current:null,past:[],given:0}}}const me="cases.progress.",rt=e=>`${me}${[...e].sort().join(",")}`.slice(0,900);async function Is(){const e=await y.appSetting.findMany({where:{key:{startsWith:me}}}),t=[];for(const s of e)try{const n=JSON.parse(s.value),o=s.key.slice(me.length).split(",").filter(Boolean),i=n.objectives??(o.length===1?(await Xe(o))?.objectives.map(r=>r.text):void 0);if(!i)continue;const a=Object.entries(n.practised??{}).map(([r,c])=>({text:i[Number(r)]??"",...c})).filter(r=>r.text&&r.solid+r.weak>0);a.length&&t.push({documentIds:o,objectives:a})}catch{}return t}async function js(){return(await oe()).map(e=>{const t=e.finished?e.state.sections.length:e.cursor;return{documentIds:e.documentIds,objectives:e.state.sections.slice(0,t).flatMap(s=>s.objectives),at:e.updatedAt}})}async function Vn(e){const t=await y.appSetting.findUnique({where:{key:rt(e)}});if(!t)return null;try{return JSON.parse(t.value)}catch{return null}}async function Xn(e,t){const s=rt(j(e)),n=JSON.stringify({practised:t.practised,past:t.past.slice(-40),given:t.given,objectives:t.objectives.map(o=>o.text)});await y.appSetting.upsert({where:{key:s},create:{key:s,value:n},update:{value:n}})}function Zn(e){if(!e.current)return e;const t={...e.practised};for(const s of[e.current.index,e.current.second]){if(s===null)continue;const n=t[String(s)]??{cases:0,solid:0,weak:0};t[String(s)]={...n,cases:n.cases+1}}return{...e,practised:t}}function Ce(e){return/\b(apply|predict|interpret|evaluate|analy[sz]e|calculate|distinguish|differentiate|compare|contrast|relate|choose|select|justify)\b/i.test(e)?3:/\b(explain|describe|discuss|outline|illustrate|characteri[sz]e)\b/i.test(e)?2:1}const M=e=>e.includes(" · ")?e.split(" · ")[0]:null;function es(e){const t=e.objectives.length,s=d=>e.practised[String(d)]??{cases:0,solid:0,weak:0},n=e.objectives.map((d,h)=>h).filter(d=>s(d).cases===0);if(n.length){if(!M(e.objectives[n[0]].group))return{index:n[0],second:null};const d=new Map;e.objectives.forEach((m,w)=>{const p=M(m.group)??"";d.set(p,(d.get(p)??0)+s(w).cases)});const h=m=>e.objectives.findIndex(w=>M(w.group)===M(e.objectives[m].group));return{index:[...n].sort((m,w)=>{const p=d.get(M(e.objectives[m].group)??"")??0,g=d.get(M(e.objectives[w].group)??"")??0;return p-g||h(m)-h(w)||Ce(e.objectives[w].text)-Ce(e.objectives[m].text)||m-w})[0],second:null}}const o=e.current?.index??-1,i=e.objectives.map((d,h)=>h).filter(d=>d!==o||t===1).sort((d,h)=>{const l=s(d),m=s(h);return m.weak-m.solid-(l.weak-l.solid)||l.cases-m.cases||d-h}),a=i[0]??0;if(e.given%3!==2||t<2)return{index:a,second:null};const r=e.objectives[a].group,c=i.find(d=>d!==a&&e.objectives[d].group!==r)??i.find(d=>d!==a);return{index:a,second:c??null}}const ts=`HOW TO WRITE THE CASE, from the PASSAGES:
- Start with the line "### Case {n}" and nothing else on it.
- "**The patient:**" 3 to 5 sentences, like an exam vignette: age and sex,
  what they present with, the history and timeline, examination findings,
  vital signs and lab values with units, drugs and doses where relevant. For
  physiology a situation can serve instead of a patient (exercise, altitude,
  dehydration, a meal, a lab experiment with measurements). Use the
  lecture's own numbers, terms, drugs and mechanisms; invent only the person
  and the setting, never a fact the passages do not support.
- NEVER name the diagnosis, the mechanism, the drug class or anything else
  the questions ask for: the student works it out from the findings.
- "**Questions:**" 1 or 2 numbered questions that make them APPLY the
  objective to this case: what is going on and why (the mechanism, as a
  chain), what a finding means, what happens next, which drug or next step
  and why. Never "define X".
- End with exactly: _Answer in your own words: a few words is fine. \`/next\` shows the answer and a new case._
- A new case: different patient, presentation and answer from every case
  under CASES ALREADY GIVEN.`,ns=`HOW TO MARK THEIR ANSWER, kindly and on the gist (keywords and the idea
count; perfect wording does not matter). Four short paragraphs, each
starting with its bold label exactly as shown, no bullets, no quotation marks:

**✓ You've got:** what they got right, specifically. Leave this paragraph out if they skipped or got nothing right.

**↻ Add:** what was missing or wrong, in one or two sentences.

**The answer:** 2 to 4 sentences walking from the case's findings to the answer, naming the lecture's concept, cited from the passages.

**Verdict:** solid, partly or missed (missed when they skipped).

Then a horizontal rule (---), then the next case.`;function ss(e,t,s,n,o,i){const a=t.objectives[s.index],r=s.second!==null?t.objectives[s.second]:null,c=Object.keys(t.practised).length,d=`## Case practice — ${e.documentName}

**${t.objectives.length} learning objectives${c?`, ${c} practised before`:""}.** A case at a time, each on one objective. Answer in your own words; \`/next\` shows the answer and gives a new case, \`/objectives\` shows what you have covered, \`/stop\` ends.`,h=t.current?`THE LAST CASE (objective: ${t.objectives[t.current.index]?.text??""}${t.current.second!==null?`; and: ${t.objectives[t.current.second]?.text??""}`:""}):
${t.current.text}

THEIR ANSWER:
${o?"(they skipped it: no ✓ line, give the answer, verdict missed)":n}
`:"";return`LECTURE(S): ${e.documentName}

THE NEXT CASE PRACTISES THIS LEARNING OBJECTIVE (${a.group}):
${a.text}${r?`
AND JOINS IT WITH THIS ONE, the way an exam case does (${r.group}):
${r.text}`:""}

CASES ALREADY GIVEN (never repeat one):
${t.past.length?t.past.slice(-20).map(l=>`- ${l}`).join(`
`):"(none yet)"}

${h}
${i?`Begin with this header copied exactly:

${d}

Then a horizontal rule, then the case.

`:t.current?`${ns}

`:""}${ts.replace("{n}",String(t.given+1))}`}function be(e,t,s,n,o=!1){const i=es(Zn(t)),a=t.objectives[i.index],r=i.second!==null?t.objectives[i.second]:null,c=t.current?t.objectives[t.current.index]?.text??"":"";return{ask:{documentIds:j(e),systemExtra:`${_}

FRAMEWORK: /cases — case practice. You write exam-style cases from the student's own lectures and mark their answers kindly. Every case is built from the PASSAGES.`,retrievalQuery:`${a.text} ${r?.text??""} ${c}`.slice(0,600),promptOverride:ss(e,t,i,s,n,o),topK:10,prefer:C},advance:async d=>{const h=B(e);if(h.current){const p=d.match(/\*\*Verdict:\*\*\s*(solid|partly|missed)/i)?.[1]?.toLowerCase()??(n?"missed":"partly");for(const g of[h.current.index,h.current.second]){if(g===null)continue;const u=h.practised[String(g)]??{cases:0,solid:0,weak:0};u.cases+=1,p==="solid"?u.solid+=1:u.weak+=1,h.practised[String(g)]=u}}const l=d.slice(Math.max(0,d.search(/###\s*Case\b/i))),m=l.match(/\*\*The patient:\*\*\s*([\s\S]*?)(?:\n\s*\n|\*\*Questions)/i)?.[1]?.trim()??"",w=l.match(/\*\*Questions:\*\*\s*([\s\S]*?)(?:\n_|\n\s*\n_|$)/i)?.[1]?.trim()??"";h.current={index:i.index,second:i.second,text:`${m}
${w}`.trim().slice(0,1400)},m&&h.past.push(`${a.text.slice(0,60)}: ${m.split(/(?<=\.)\s/)[0].slice(0,140)}`),h.past=h.past.slice(-40),h.given+=1,await y.studyRun.update({where:{sessionId:e.sessionId},data:{cursor:Object.keys(h.practised).length,stage:"case",state:JSON.stringify(h)}}),await Xn(e,h)}}}function os(e){let t="";const s=[];return e.objectives.forEach((n,o)=>{n.group!==t&&(t=n.group,s.push(`
**${t}**`));const i=e.practised[String(o)],a=i?i.weak>i.solid?"↻":"✓":"·";s.push(`- ${a} ${n.text}${i?` _(${i.cases} case${i.cases===1?"":"s"})_`:""}`)}),s.join(`
`).trim()}function is(e,t){const s=Object.entries(t.practised),n=s.filter(([,i])=>i.solid>=i.weak).length,o=s.filter(([,i])=>i.weak>i.solid).map(([i])=>t.objectives[Number(i)]?.text).filter(Boolean).slice(0,5);return`## Case practice stopped — ${e.documentName}

**${t.given} cases** so far · **${s.length} of ${t.objectives.length}** objectives practised · ${n} solid.
${o.length?`
Worth another look:
${o.map(i=>`- ${i}`).join(`
`)}
`:""}
\`/cases ${e.topic||e.documentName}\` carries on with new cases (your progress is kept)${o.length?`; \`/teach ${e.topic||e.documentName}\` goes back over the ideas`:""}.`}function rs(e,t){const s=B(e);return t==="objectives"?{reply:{text:`## ${e.documentName}: what you have practised

${os(s)}

_✓ solid · ↻ worth another case · · not yet. Answer the case above, or \`/next\` for a new one._`}}:t==="back"?{reply:{text:"Cases only go forward: answer the one above, or `/next` for its answer and a new case."}}:be(e,s,null,!0)}async function as(e,t,s){if(!t){const h=await y.document.findMany({where:{status:"ready"},orderBy:{createdAt:"desc"},take:5,select:{fileName:!0}}),l=await y.libraryFolder.findMany({where:{parentId:null},select:{name:!0},take:6});return{reply:{text:`Name a lecture, several, or a whole course: \`/cases ${l[0]?.name.toLowerCase()??"pathology"}\`.

Courses:

${l.map(m=>`- \`/cases ${m.name}\``).join(`
`)}

Recently added:

${h.map(m=>`- \`/cases ${T(m.fileName)}\``).join(`
`)}`}}}const n=await Be(t);let o=[],i="";if(n&&!n.rest.trim())o=(await y.document.findMany({where:{id:{in:n.documentIds},OR:[{pairedWithId:null},{pairedWithId:{notIn:n.documentIds}}]},select:{id:!0,fileName:!0},orderBy:{createdAt:"asc"}})).filter(l=>!/syllabus|course outline|course information|course schedule/i.test(l.fileName)).map(l=>({...l,score:1})),i=n.name;else{const{found:h,ask:l}=await ne("cases",t,s);if(l)return{reply:{text:l}};o=h.docs,i=E(o)}if(o.length===0)return{reply:{text:`There are no lectures in **${n?.name??t}** yet.`}};const{objectives:a}=await se(o);if(a.length===0)return{reply:{text:`I couldn't read any objectives out of **${i}**: it may still be processing.`}};const r=await Vn(o.map(h=>h.id)),c={objectives:a,practised:r?.practised??{},current:null,past:r?.past??[],given:r?.given??0},d={id:e,sessionId:e,command:"cases",documentIds:JSON.stringify(o.map(h=>h.id)),documentName:i,objectives:JSON.stringify(a),derived:!1,cursor:Object.keys(c.practised).length,stage:"case",active:!0,pending:null,topic:t,state:JSON.stringify(c)};return await y.studyRun.upsert({where:{sessionId:e},create:d,update:{...d,createdAt:new Date,updatedAt:new Date}}),be(d,c,null,!1,!0)}async function ve(e){if(!e)return null;const t=await y.studyRun.findUnique({where:{sessionId:e}});return t&&t.active?t:null}function Re(e){return`## Commands

${e.map(s=>`- \`/${s.keyword}\` — **${s.title}**. ${s.description}`).join(`
`)}

Type \`/\` in the box to pick one. You can write your own in Commands — a keyword, and what you want me to do when you type it.`}async function at(e,t,s){if(!t)return{text:`Name the lecture you want to skim — a few words is enough.

Recently added:

${(await y.document.findMany({where:{status:"ready"},orderBy:{createdAt:"desc"},take:6,select:{fileName:!0}})).map(w=>`- \`/skim ${T(w.fileName)}\``).join(`
`)}`};const{found:n,ask:o}=await ne("skim",t,s);if(o)return{text:o};const i=n.docs,{objectives:a,derived:r}=await se(i);if(a.length===0)return{text:`I couldn't read any objectives out of **${E(i)}**: it may still be processing.`};const c={id:e,sessionId:e,command:"skim",documentIds:JSON.stringify(i.map(l=>l.id)),documentName:E(i),objectives:JSON.stringify(a),derived:r,cursor:0,stage:"keywords",active:!0,pending:null,topic:"",state:"{}"};await y.studyRun.upsert({where:{sessionId:e},create:c,update:{...c,createdAt:new Date,updatedAt:new Date}});const d=tt("skim",n),h=et(r,i.length);return{text:`## Skim — ${E(i)}

**${a.length} objectives.** ${h}${d} \`/lesson ${E(i)}\` teaches it section by section instead.

${ye(c,a)}

---

We'll take them one at a time. **Alt+→** skips ahead and **Alt+←** goes back, or type \`/next\`, \`/back\`, \`/stop\`.

${W(c,a,0)}`}}async function q(e,t){await y.studyRun.update({where:{sessionId:e.sessionId},data:t})}async function _e(e){const t=e.createdAt??new Date(Date.now()-216e5),s=await y.conceptUnderstanding.findMany({where:{lastAssessedAt:{gte:t}},orderBy:{mastery:"asc"}});return s.length===0?"":`

**What I'll remember from this session:**
${s.map(o=>{const i=JSON.parse(o.refine)[0];return`- **${o.concept}** — ${Math.round(o.mastery*100)}%${i?` · still to refine: ${i}`:""}`}).join(`
`)}`}async function cs(){return(await Qe("quiz"))?.instructions.trim()??""}async function ds(e){const t=await De(e);return{items:t,prompt:bt(t)}}function Y(e){try{const t=JSON.parse(e.state||"{}");return{...de(),...t}}catch{return de()}}async function F(e,t,s={}){await y.studyRun.update({where:{sessionId:e.sessionId},data:{state:ct(t),cursor:t.asked,pending:t.current?.question??null,...s}})}async function G(e,t){const s=t.queue.findIndex(o=>o.dueAt<=t.asked);let n;if(s>=0)n=nn(t.queue.splice(s,1)[0].question);else{const o=await De(e.topic||e.documentName,4);n=await pn(t,{documentIds:j(e),topic:e.topic||e.documentName,refine:o.flatMap(i=>i.refine.slice(0,2)).slice(0,5),howTheyLikeIt:await cs()})}return t.asked+=1,t.current=n,t.recent=[...t.recent,n.question].slice(-12),ue(n,t.asked)}function us(e){const t=e.answered;if(t===0)return"Stopped the quiz before any answers.";const s=e.results.filter(r=>r.outcome!=="correct"),n=new Map;for(const r of s){const c=r.documentName?T(r.documentName):"Other";n.set(c,(n.get(c)??0)+1)}const o=[...n.entries()].sort((r,c)=>c[1]-r[1]),i=[...new Set(s.map(r=>r.concept))],a=[`**Score: ${e.correct} / ${t}.**`];return o.length&&a.push(`
**Review these units:**
${o.map(([r,c])=>`- **${r}** — ${c} missed · \`/quiz ${r}\``).join(`
`)}`),i.length&&a.push(`
**Concepts to go over:** ${i.join(", ")}`),e.queue.length&&a.push(`
_${e.queue.length} missed question${e.queue.length===1?" was":"s were"} still waiting to come back — they are remembered, and the next quiz on this leans on them._`),a.join(`
`)}async function ls(e,t,s){const{style:n,rest:o}=en(t),i=o?await Be(o):null,a=o.replace(/\bwith\b\s*$/i,"").trim(),r=o&&!i?await Pe(a,Ze,s):null,c=r?.confident?r.docs:[],h=(r&&!r.confident&&r.docs.length>0?await ge("quiz",a,r,r.single):null)?.split(`
`).filter(f=>f.startsWith("- "))??[],l=h.length?`

_Quizzing on "${a}" across your library. Meant one lecture? Pick it:_

${h.join(`
`)}`:"",m=o?[]:await yt(),w=i?i.rest:o||m.map(f=>f.concept).join(", "),p={id:e,sessionId:e,command:"quiz",documentIds:JSON.stringify(i?i.documentIds:c.map(f=>f.id)),documentName:i?.name??(c.length?E(c):""),objectives:"[]",derived:!1,cursor:0,stage:"answer",active:!0,pending:null,topic:w,state:"{}"};await y.studyRun.upsert({where:{sessionId:e},create:p,update:{...p,createdAt:new Date,updatedAt:new Date}});const g=de();g.style=n;const u=await G(p,g);return await F(p,g),{reply:{text:`## Quiz — ${i?[i.name,i.rest].filter(Boolean).join(" · "):c.length?c.map(f=>T(f.fileName)).join(" + "):w||"your material"}

${n==="concept"?"Concept questions.":n==="scenario"?"Exam-style scenarios: a case from your lectures, then a question about it.":"Mostly exam-style scenarios built from your lectures, with some concept questions. Say `/quiz … cases` for all scenarios, `/quiz … concepts` for none."}

Click an option on the card, or switch the card to **Written** and explain your answer in the box. Say “don't know”, ask me anything, or get one wrong, and it comes back a few questions later until you have it. \`/stop\` ends it and shows what to review.${l}

---

${u}`}}}async function Os(e){const t=vn(e.question)??$n(e.question),s=t&&{...t,keyword:Sn[t.keyword]??t.keyword},n=await ve(e.sessionId);if(s){const m=await Qe(s.keyword);if(!m){const w=await le(),p=kn(s.keyword,w.map(g=>g.keyword));if(p.length){const g=p.map(u=>`- \`/${u}${s.rest?` ${s.rest}`:""}\``).join(`
`);return{reply:{text:`There's no \`/${s.keyword}\`. Did you mean:

${g}

_Click one to run it, or \`/commands\` for the full list._`}}}return{reply:{text:`I don't know \`/${s.keyword}\`.

${Re(w)}`}}}if(s.keyword==="commands")return{reply:{text:Re(await le())}};if(s.keyword==="tidy")return{reply:{text:"Open the calendar and press **Tidy** to review duplicates and vague entries — nothing changes until you tick what to apply."}};if(s.keyword==="skim")return{reply:await at(await e.ensureSession(),s.rest,e.scope)};if(s.keyword==="teach")return Qn(await e.ensureSession(),s.rest,e.scope,t.keyword==="lesson");if(s.keyword==="cases")return as(await e.ensureSession(),s.rest,e.scope);if(s.keyword==="quiz")return ls(await e.ensureSession(),s.rest,e.scope);if(s.keyword==="review")return{reply:{text:await wt()}};if(s.keyword==="objectives"&&s.rest)return{reply:await Mn(s.rest,e.scope)};if(xn.has(s.keyword)){if(!n)return{reply:{text:s.keyword==="objectives"?"Name the lecture, e.g. `/objectives drug absorption` — or start working through one with `/skim <lecture>`.":"Nothing is running in this chat. Start one with `/skim <lecture>` or `/quiz <topic>`."}};if(s.keyword==="stop"){if(await q(n,{active:!1}),n.command==="quiz")return{reply:{text:`${us(Y(n))}

Ask me anything normally — or \`/review\` for everything your answers say to review.`}};if(n.command==="cases")return{reply:{text:is(n,B(n))}};if(n.command==="teach"){const f=A(n).sections.length;return{reply:{text:`Stopped after section ${Math.min(n.cursor,f)} of ${f} of **${n.documentName}**. \`/teach ${n.topic}\` starts it again from the top.

Ask me anything normally.`}}}const u=await _e(n);return{reply:{text:`${`Stopped at objective ${n.cursor+1} of ${R(n).length} of **${n.documentName}**. \`/skim ${n.documentName}\` picks it up from the top.`}${u}

Ask me anything normally.`}}}if(n.command==="teach")return Gn(n,s.keyword);if(n.command==="cases")return rs(n,s.keyword);if(n.command==="quiz"){const u=Y(n);if(s.keyword==="back"||s.keyword==="objectives")return{reply:{text:`A quiz only goes forward — **Alt+→** or \`/next\` skips this one (it comes back later), \`/stop\` ends it.${u.current?`

${ue(u.current,u.asked)}`:""}`}};const b=u.current;b&&re(u,b,"unknown");const f=await G(n,u);return await F(n,u),{reply:{text:`${b?`${Ee(b,"unknown",null)}

`:""}Skipped — it will come back later.

---

${f}`}}}const w=R(n);if(s.keyword==="objectives")return{reply:{text:`## ${n.documentName}

${ye(n,w)}

---

${W(n,w,Math.min(n.cursor,w.length-1))}`}};const p=s.keyword==="next"?1:-1,g=n.cursor+p;return g<0?{reply:{text:`You're on the first objective already.

${W(n,w,0)}`}}:g>=w.length?(await q(n,{active:!1}),{reply:{text:`That was the last objective of **${n.documentName}**. Run finished.${await _e(n)}`}}):(await q(n,{cursor:g,stage:"keywords"}),{reply:{text:W({...n},w,g)}})}return{ask:{documentIds:[],systemExtra:`${_}

FRAMEWORK: /${m.keyword} — ${m.title}.

${m.instructions}`,retrievalQuery:s.rest||e.question.replace(/^\/\S+\s*/,""),promptOverride:s.rest||"Continue with what we were just discussing.",topK:H,prefer:C}}}if(!n)return null;if(n.command==="teach")return Yn(n,e.question);if(n.command==="cases")return be(n,B(n),e.question,!1);if(n.command==="quiz"){const m=Y(n),w=m.current;if(!w){const k=await G(n,m);return await F(n,m),{reply:{text:k}}}const p=an(e.question,w);if(p.kind==="asking")return re(m,w,"asked"),await F(n,m),{ask:{documentIds:j(n),systemExtra:Pn(w.question,w.options),retrievalQuery:`${e.question} ${w.question}`,promptOverride:e.question,topK:H,prefer:C,appendix:`---

**Back to the question:**

${ue(w,m.asked)}`}};let g,u=null,b="",f=null;if(p.kind==="choice")u=p.index,g=p.index===w.answer?"correct":"wrong";else if(p.kind==="unknown")g="unknown";else{const k=await wn(w,e.question);u=k.chosen,b=k.note,g=k.correct?"correct":"wrong",f={got:k.got,missing:k.missing}}if(m.answered+=1,g==="correct"){m.correct+=1;const k=w.id.replace(/~+$/,"");m.queue=m.queue.filter(S=>S.question.id.replace(/~+$/,"")!==k)}else re(m,w,g==="unknown"?"unknown":"wrong");m.results.push({concept:w.concept,documentName:w.documentName,outcome:g,revisit:!!w.revisit}),yn(w,g==="correct",f);const v=gn(w,g,u,b),$=await G(n,m);return await F(n,m),{reply:{text:`${Ee(w,g,u)}

${v}

---

${$}`}}}const o=R(n),i=Math.min(n.cursor,o.length-1),a=o[i];if(!a)return null;const r=j(n),c=n.stage==="concept"?"concept":"keywords",d=await ds(a.text),h=m=>d.prompt?`${m}

${d.prompt}`:m;if(c==="keywords")return{ask:{documentIds:r,systemExtra:h(Ln),retrievalQuery:`${a.text} ${e.question}`,promptOverride:je(a,i,o.length,e.question,"keywords"),topK:H,prefer:C},advance:async m=>{await q(n,{stage:"concept"}),gt({question:a.text,answer:e.question,reference:m,documentId:r[0]??null,documentName:n.documentName})}};const l=i+1>=o.length;return{ask:{documentIds:r,systemExtra:h(Dn(Fn(n,o,i))),retrievalQuery:a.text,promptOverride:je(a,i,o.length,e.question,"concept"),topK:H,prefer:C},advance:async()=>{await q(n,l?{active:!1,stage:"keywords"}:{cursor:i+1,stage:"keywords"})}}}async function As(e){const t=await ve(e);if(!t)return null;const s=R(t);if(t.command==="cases"){const n=B(t),o=n.current?.index??0;return{command:t.command,documentName:t.documentName,documentIds:j(t),cursor:n.given,total:n.objectives.length,practised:Object.keys(n.practised).length,stage:t.stage,topic:t.topic,group:n.objectives[o]?.group??"",objective:n.objectives[o]?.text??""}}if(t.command==="teach"){const n=A(t).sections,o=Math.min(Math.max(t.cursor-1,0),n.length-1);return{command:t.command,documentName:t.documentName,documentIds:j(t),cursor:o,total:n.length,stage:t.stage,topic:t.topic,group:n[o]?.title??"",objective:n[o]?.title??"",noteId:A(t).noteId??null}}return{command:t.command,documentName:t.documentName,documentIds:j(t),cursor:t.cursor,total:s.length,stage:t.stage,topic:t.topic,group:s[Math.min(t.cursor,s.length-1)]?.group??"",objective:s[Math.min(t.cursor,s.length-1)]?.text??t.pending??"",...t.command==="quiz"?(()=>{const n=Y(t);return{score:`${n.correct}/${n.answered}`,questionId:n.current?.id??null,choices:n.current?U.slice(0,n.current.options.length):[],revisitsWaiting:n.queue.length}})():{}}}export{Ts as a,Ss as b,Os as c,xs as d,$s as e,le as f,X as g,_t as h,Ns as i,Is as j,te as k,Es as l,vn as p,As as r,J as s,js as t,qt as w};
