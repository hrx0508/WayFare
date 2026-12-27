import {useState} from 'react'
import {useParams,useSearchParams,useNavigate} from 'react-router-dom'
import {useDispatch,useSelector} from 'react-redux'
import {buses,fare,arrival,today} from '../data/buses'
import {book} from '../store'
export default function Booking(){
 const bus=buses.find(b=>b.id===useParams().id),date=useSearchParams()[0].get('date')
 const all=useSelector(s=>s.bookings),dispatch=useDispatch(),go=useNavigate()
 const [sel,setSel]=useState([]),[step,setStep]=useState(1),[busy,setBusy]=useState(false)
 if(!bus||!date||date<today())return <p className="card">This trip is not available. Search again from Home.</p>
 const taken=[...bus.booked,...all.filter(b=>!b.cancelled&&b.busId===bus.id&&b.date===date).flatMap(b=>b.passengers.map(p=>p.seat))]
 const f=fare(bus.price,sel.length),sleeper=bus.type.includes('Sleeper')
 const decks=sleeper?[['Lower deck',bus.seats.slice(0,12)],['Upper deck',bus.seats.slice(12)]]:[['Seats',bus.seats]]
 const toggle=s=>setSel(sel.includes(s)?sel.filter(x=>x!==s):[...sel,s])
 const pay=e=>{e.preventDefault();const d=new FormData(e.target)
  const passengers=sel.map(seat=>({seat,name:d.get('name'+seat),age:d.get('age'+seat),gender:d.get('gender'+seat)}))
  setBusy(true)
  setTimeout(()=>{dispatch(book({id:'WF'+Date.now().toString(36).toUpperCase(),busId:bus.id,date,passengers,total:f.total,
   operator:bus.name,route:`${bus.from} to ${bus.to}`,time:`${bus.dep} to ${arrival(bus)}`,boarding:bus.boarding,dropping:bus.dropping,
   email:d.get('email'),phone:d.get('phone')}));go('/bookings',{state:{confirmed:true}})},1200)}
 return <div className="grid md:grid-cols-[1fr_280px] gap-4 items-start">
  <section className="card">
   <h1 className="text-2xl font-extrabold">{bus.name}</h1>
   <p className="mb-4 text-slate-500">{bus.type}, {date}, {bus.dep} to {arrival(bus)}<br/>Board at {bus.boarding}. Drop at {bus.dropping}.</p>
   {step===1?<>
    <p className="mb-3 text-sm">Grey is booked, blue is selected, pink border is female-only.</p>
    <div className="flex flex-wrap gap-8">{decks.map(([title,seats])=><div key={title}>
     <p className="font-semibold mb-2">{title} (driver at front)</p>
     <div className="grid grid-cols-[repeat(2,3rem)_1.5rem_repeat(2,3rem)] gap-2">{seats.map((s,i)=>
      <button key={s} disabled={taken.includes(s)} aria-pressed={sel.includes(s)} onClick={()=>toggle(s)} style={{gridColumnStart:[1,2,4,5][i%4]}}
       className={`${sleeper?'h-20':'h-12'} rounded-lg border-2 ${bus.female.includes(s)?'border-pink-500':'border-slate-300'} ${taken.includes(s)?'bg-slate-300':sel.includes(s)?'bg-royal text-white':'bg-white'}`}>{s}</button>)}</div>
    </div>)}</div></>
   :<form id="details" onSubmit={pay} className="space-y-3">
    <input className="field" name="email" type="email" required placeholder="Email address"/>
    <input className="field" name="phone" required pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" placeholder="Mobile number"/>
    {sel.map(s=><fieldset key={s} className="grid sm:grid-cols-3 gap-2"><legend className="font-semibold">Seat {s}</legend>
     <input className="field" name={'name'+s} required pattern=".*\S.*" placeholder="Passenger name"/>
     <input className="field" name={'age'+s} type="number" min="1" max="120" required placeholder="Age"/>
     <select className="field" name={'gender'+s} required defaultValue=""><option value="" disabled>Gender</option>
      {(bus.female.includes(s)?['Female']:['Female','Male','Other']).map(g=><option key={g}>{g}</option>)}</select>
    </fieldset>)}
    <p className="text-sm text-slate-500">Demo payment: no money moves and no payment details are collected.</p>
    <select className="field" aria-label="Payment method">{['UPI','Credit card','Debit card','Net banking','Wallet'].map(m=><option key={m}>{m}</option>)}</select>
   </form>}
  </section>
  <aside className="card sticky bottom-0 md:top-20 space-y-1">
   <p className="font-extrabold">Seats: {sel.join(', ')||'none'}</p>
   <p>Base fare ₹{f.base}</p><p>GST ₹{f.tax}</p><p>Convenience fee ₹{f.fee}</p><p className="text-xl font-extrabold">Total ₹{f.total}</p>
   {step===1?<button className="btn w-full" disabled={!sel.length} onClick={()=>setStep(2)}>Continue</button>
   :<><button form="details" className="btn w-full" disabled={busy}>{busy?'Processing…':'Pay now (demo)'}</button>
     <button className="text-royal" disabled={busy} onClick={()=>setStep(1)}>Change seats</button></>}
  </aside>
 </div>}
