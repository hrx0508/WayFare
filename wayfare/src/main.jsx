import {createRoot} from 'react-dom/client'
import {Provider} from 'react-redux'
import {BrowserRouter,Routes,Route,NavLink,Link} from 'react-router-dom'
import {store} from './store'
import Home from './pages/Home'
import Results from './pages/Results'
import Booking from './pages/Booking'
import Trips from './pages/Trips'
import './index.css'
createRoot(document.getElementById('root')).render(
<Provider store={store}><BrowserRouter>
 <nav className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 py-3 flex gap-5 items-center">
  <Link to="/" className="font-extrabold text-xl text-navy mr-auto">Wayfare</Link>
  {[['/','Home'],['/bookings','My bookings']].map(([to,t])=><NavLink key={to} to={to} end className={({isActive})=>isActive?'text-royal font-semibold':''}>{t}</NavLink>)}
 </nav>
 <main className="max-w-5xl mx-auto p-4 min-h-[80vh]"><Routes>
  <Route path="/" element={<Home/>}/><Route path="/search" element={<Results/>}/>
  <Route path="/bus/:id" element={<Booking/>}/><Route path="/bookings" element={<Trips/>}/>
  <Route path="*" element={<p className="card">Page not found. <Link className="text-royal" to="/">Go home</Link></p>}/>
 </Routes></main>
 <footer className="text-center text-sm text-slate-500 p-6">Wayfare. Every journey begins with us. Demo only, no real tickets or payments.</footer>
</BrowserRouter></Provider>)
