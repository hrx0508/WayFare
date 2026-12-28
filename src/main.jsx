import { createRoot } from 'react-dom/client'
import { Provider, useSelector } from 'react-redux'
import { BrowserRouter, Routes, Route, NavLink, Link } from 'react-router-dom'
import { store } from './store'
import Home from './pages/Home'
import Results from './pages/Results'
import Booking from './pages/Booking'
import Trips from './pages/Trips'
import { Offers, Login, Profile, Contact } from './pages/More'
import Confirm from './pages/Confirm'
import './index.css'
import { credits, fallbackPhoto } from './data/photos'

document.addEventListener(
  'error',
  e => {
    const t = e.target
    if (t.tagName === 'IMG' && !t.src.endsWith(fallbackPhoto)) {
      t.src = fallbackPhoto
    }
  },
  true
)

function Account() {
  const u = useSelector(s => s.user)
  if (u) {
    return (
      <Link
        to="/profile"
        className="inline-flex items-center gap-2 rounded-full border-2 border-slate-200 bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-extrabold text-slate-800 shadow-sm transition hover:border-royal hover:text-royal active:scale-95"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-navy text-xs font-black text-white">
          {u.name[0].toUpperCase()}
        </span>
        <span className="max-w-[90px] truncate sm:max-w-none">{u.name}</span>
      </Link>
    )
  }
  return (
    <Link
      className="btn !rounded-xl !px-4 !py-2 text-sm font-extrabold shadow-sm sm:!px-5 sm:!py-2.5"
      to="/login"
    >
      Login / Sign up
    </Link>
  )
}

function NotFound() {
  return (
    <div className="mx-auto my-14 max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-sm">
      <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-3xl">
        🧭
      </div>
      <h1 className="text-3xl font-black text-slate-900">Page Not Found</h1>
      <p className="mt-2 text-base font-medium text-slate-600">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Link
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-royal px-6 py-3 text-base font-extrabold text-white shadow-sm transition hover:opacity-95 active:scale-95"
        to="/"
      >
        ← Go Home
      </Link>
    </div>
  )
}

const navLinks = [
  ['/', 'Home'],
  ['/offers', 'Offers'],
  ['/bookings', 'My Bookings'],
  ['/contact', 'Contact'],
]

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
      {/* Sticky Frosted-Glass Navbar */}
      <nav className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3">
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2 text-xl font-black tracking-tight text-navy sm:text-2xl"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-orange-50 text-lg text-accent shadow-sm sm:h-9 sm:w-9 sm:text-xl">
              🚍
            </span>
            <span>Wayfare</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map(([to, t]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-base font-bold transition ${
                    isActive
                      ? 'bg-blue-50 text-royal'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                {t}
              </NavLink>
            ))}
          </div>

          <div className="shrink-0">
            <Account />
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <div className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 md:hidden">
          {navLinks.map(([to, t]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `shrink-0 rounded-lg px-3 py-1.5 text-sm font-bold transition ${
                  isActive
                    ? 'bg-blue-50 text-royal'
                    : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              {t}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto min-h-[80vh] max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Results />} />
          <Route path="/bus/:id" element={<Booking />} />
          <Route path="/bookings" element={<Trips />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/confirmation/:id" element={<Confirm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-8 text-center">
          <p className="text-lg font-black text-navy">🚍 Wayfare</p>
          <p className="text-sm font-medium text-slate-600">
            Every journey begins with us.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-2 text-xs font-medium text-slate-500">
            <span>Bus photos:</span>
            {credits.map(([n, u]) => (
              <a
                key={u}
                href={u}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-royal underline decoration-blue-200 underline-offset-2 transition hover:decoration-royal"
              >
                {n}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </BrowserRouter>
  </Provider>
)
