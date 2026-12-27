import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {cities,today} from '../data/buses'
export default function Search({initial={}}){
 const [q,setQ]=useState({from:'',to:'',date:today(),...initial}),[err,setErr]=useState(''),go=useNavigate()
 const set=k=>e=>setQ({...q,[k]:e.target.value})
 const submit=e=>{e.preventDefault()
  if(!cities.includes(q.from)||!cities.includes(q.to))return setErr('Choose both cities from the list.')
  if(q.from===q.to)return setErr('Source and destination must differ.')
  setErr('');go('/search?'+new URLSearchParams(q))}
 return <form onSubmit={submit} className="card grid gap-3 md:grid-cols-[1fr_auto_1fr_1fr_auto] text-navy">
  <input className="field" list="cities" aria-label="From" placeholder="From city" value={q.from} onChange={set('from')}/>
  <button type="button" aria-label="Swap cities" className="field" onClick={()=>setQ({...q,from:q.to,to:q.from})}>⇄</button>
  <input className="field" list="cities" aria-label="To" placeholder="To city" value={q.to} onChange={set('to')}/>
  <input className="field" type="date" aria-label="Departure date" required min={today()} value={q.date} onChange={set('date')}/>
  <button className="btn">Search buses</button>
  <datalist id="cities">{cities.map(c=><option key={c} value={c}/>)}</datalist>
  {err&&<p role="alert" className="text-red-600 md:col-span-5">{err}</p>}
 </form>}
