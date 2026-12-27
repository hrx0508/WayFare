import {useState} from 'react'
import {useLocation,Link} from 'react-router-dom'
import {useDispatch,useSelector} from 'react-redux'
import {jsPDF} from 'jspdf'
import {cancel} from '../store'
import {today} from '../data/buses'
const status=b=>b.cancelled?'Cancelled':b.date<today()?'Completed':'Upcoming'
const lines=b=>[`Booking ID: ${b.id}`,`${b.operator}, ${b.route}`,`${b.date}, ${b.time}`,`Board: ${b.boarding}`,`Drop: ${b.dropping}`,
 ...b.passengers.map(p=>`Seat ${p.seat}: ${p.name}, ${p.age}, ${p.gender}`),`Paid (demo): INR ${b.total}`,`Status: ${status(b)}`]
const download=b=>{const d=new jsPDF();d.text(['Wayfare demo ticket, not valid for travel',...lines(b)],15,20);d.save(b.id+'.pdf')}
export default function Trips(){
 const list=useSelector(s=>s.bookings),dispatch=useDispatch(),done=useLocation().state?.confirmed
 const [tab,setTab]=useState('Upcoming'),shown=list.filter(b=>status(b)===tab)
 return <div className="space-y-4">
  {done&&<p role="status" className="card !bg-green-50 text-green-700 text-xl font-extrabold">Your booking is confirmed!</p>}
  <div className="flex gap-2">{['Upcoming','Completed','Cancelled'].map(t=><button key={t} className={t===tab?'btn':'card !py-2'} onClick={()=>setTab(t)}>{t}</button>)}</div>
  {!shown.length&&<p className="card">No {tab.toLowerCase()} bookings. <Link className="text-royal" to="/">Find a bus</Link></p>}
  {shown.map(b=><article key={b.id} className="card">
   {lines(b).map((l,i)=><p key={i}>{l}</p>)}
   <div className="flex gap-4 mt-3"><button className="btn" onClick={()=>download(b)}>Download ticket</button>
    {tab==='Upcoming'&&<button className="text-red-600" onClick={()=>confirm('Cancel this booking? Demo only, no refund is processed.')&&dispatch(cancel(b.id))}>Cancel booking</button>}</div>
  </article>)}
 </div>}
