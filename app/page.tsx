'use client'
import {useState} from 'react'
const fields={name:'Full name', allergies:'Allergies', medications:'Current medicines', conditions:'Medical conditions', contact:'Emergency contact and phone', insurance:'Insurance policies', accounts:'Accounts and subscriptions'}
type Data=Record<keyof typeof fields,string>&{version:number}
const blank:Data={version:0,name:'',allergies:'',medications:'',conditions:'',contact:'',insurance:'',accounts:''}
async function api(route:string,body?:unknown){
 const res=await fetch('/api/'+route,{method:body?(route==='vault'?'PUT':'POST'):'GET',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store'})
 const data=await res.json()
 if(!res.ok)throw Error(typeof data.detail==='string'?data.detail:'Check the fields and try again.')
 return data
}
export default function Home(){
 const [record,set]=useState(blank),[step,go]=useState('Phone'),[phone,number]=useState(''),[code,pin]=useState(''),[msg,say]=useState(''),[busy,wait]=useState(false)
 const inside=['Vault','Passport'].includes(step)
 async function run(action:string){
 wait(true);say('')
 try{
 if(action==='Phone'){await api('code',{phone});go('Code')}
 if(action==='Code'){await api('login',{phone,code});set(await api('vault')??blank);pin('');go('Vault')}
 if(action==='Vault'){set(await api('vault',record));say('Saved to your vault.')}
 if(action==='Exit'){await api('logout',{});set(blank);number('');go('Phone')}
 }catch(e){say(e instanceof Error?e.message:'Connection failed')}
 finally{wait(false)}
 }
 return <main>
 <header><strong>✚　JIVAKA</strong>{inside?<button disabled={busy} onClick={()=>run('Exit')}>Sign out</button>:<span>Family health vault</span>}</header>
 <aside>Local development · Use fictional details only</aside>
 {inside&&<nav>{['Vault','Passport'].map(t=><button key={t} aria-pressed={step===t} onClick={()=>{go(t);say('')}}>{t}</button>)}</nav>}
 <section><small>{inside?'MY HEALTH':'PRIVATE ACCESS'}</small>
 <h1>{{Phone:'Your family’s health, in one place.',Code:'Enter your code',Vault:'My vault',Passport:'Passport preview'}[step]}</h1>
 {step==='Passport'?<><p>Includes unsaved edits. Only you can see this preview.</p>
 {(['name','allergies','medications','conditions','contact'] as const).map(k=><article key={k}><b>{fields[k]}</b><div>{record[k]||'Not provided'}</div></article>)}</>:
 <form onSubmit={e=>{e.preventDefault();run(step)}}>
 {step==='Phone'?<label>Indian mobile number<input required type="tel" placeholder="+919876543210" pattern="[+]91[6-9][0-9]{9}" value={phone} onChange={e=>number(e.target.value)}/></label>:
 step==='Code'?<><label>Six-digit code from the API terminal<input required inputMode="numeric" pattern="[0-9]{6}" value={code} onChange={e=>pin(e.target.value)}/></label><button type="button" disabled={busy} onClick={()=>{go('Phone');pin('');say('')}}>Back to phone</button></>:
 <><p>Leave unknown details blank. Never enter passwords or PINs.</p>
 {(Object.keys(fields) as (keyof typeof fields)[]).map(k=><label key={k}>{fields[k]}<input required={k==='name'} disabled={busy} maxLength={k==='name'?80:800} value={record[k]} onChange={e=>{say('');set({...record,[k]:e.target.value})}}/></label>)}</>}
 <button className="primary" disabled={busy}>{busy?'Working…':inside?'Save vault':step==='Phone'?'Get local code →':'Sign in →'}</button></form>}
 <p role="status">{msg}</p></section></main>
}
