import {Link} from 'react-router-dom'
import Search from '../components/Search'
import {routes,today} from '../data/buses'
export default function Home(){return <>
 <section className="bg-navy text-white rounded-3xl p-6 md:p-12 border-b-8 border-dashed border-accent">
  <h1 className="text-4xl md:text-6xl font-extrabold">Your journey, your way.</h1>
  <p className="my-5 max-w-xl">Discover comfortable rides, compare prices, and book your next journey with confidence.</p>
  <Search/>
 </section>
 <h2 className="text-2xl font-extrabold mt-10 mb-4">Popular routes</h2>
 <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto">{routes.map(([a,b,p,m])=>
  <Link key={a} to={`/search?from=${a}&to=${b}&date=${today()}`} className="card min-w-60 hover:border-royal">
   <b>{a} to {b}</b><p className="text-slate-500">{Math.floor(m/60)}h {m%60}m, from ₹{Math.round(p*.8)}</p></Link>)}</div>
</>}
