import {useState} from 'react'
import {Link,useSearchParams} from 'react-router-dom'
import {buses,arrival,today} from '../data/buses'
import Search from '../components/Search'
const sorts={Cheapest:(a,b)=>a.price-b.price,'Highest rated':(a,b)=>b.rating-a.rating,'Earliest departure':(a,b)=>a.dep.localeCompare(b.dep)}
export default function Results(){
 const [p]=useSearchParams(),q=Object.fromEntries(p)
 const [type,setType]=useState(''),[max,setMax]=useState(1100),[sort,setSort]=useState('Cheapest')
 const list=q.date>=today()?buses.filter(b=>b.from===q.from&&b.to===q.to&&b.price<=max&&b.type.includes(type)).sort(sorts[sort]):[]
 return <div className="space-y-4">
  <Search key={p.toString()} initial={q}/>
  <div className="card flex flex-wrap gap-3 items-center">
   <select className="field !w-auto" aria-label="Bus type" value={type} onChange={e=>setType(e.target.value)}>
    <option value="">All bus types</option>{['AC ','Non-AC','Sleeper','Seater'].map(t=><option key={t} value={t}>{t.trim()}</option>)}</select>
   <label>Up to ₹{max} <input type="range" min="250" max="1100" step="50" value={max} onChange={e=>setMax(+e.target.value)}/></label>
   <select className="field !w-auto" aria-label="Sort by" value={sort} onChange={e=>setSort(e.target.value)}>{Object.keys(sorts).map(s=><option key={s}>{s}</option>)}</select>
   <button className="text-royal" onClick={()=>{setType('');setMax(1100)}}>Clear filters</button>
  </div>
  <p>{list.length} buses available</p>
  {!list.length&&<p className="card">No buses match. Clear the filters, or try another route or date.</p>}
  {list.map(b=><article key={b.id} className="card flex flex-wrap justify-between gap-3">
   <div><h3 className="font-extrabold">{b.name}</h3><p className="text-slate-500">{b.type}, rated {b.rating} of 5</p></div>
   <p>{b.dep} to {arrival(b)}<br/>{Math.floor(b.mins/60)}h {b.mins%60}m</p>
   <p className="text-xl font-extrabold">₹{b.price}</p>
   <Link className="btn" to={`/bus/${b.id}?date=${q.date}`}>View seats</Link>
  </article>)}
 </div>}
