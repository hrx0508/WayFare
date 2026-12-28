import { photo } from '../data/photos'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { offers } from '../data/offers'
import { signIn, signOut } from '../store'

export function Offers() {
  const [copied, setCopied] = useState('')
  const look = [
    ['🎟️', 'from-rose-50 to-pink-50 border-rose-200/80', 'bg-rose-100 text-rose-700'],
    ['🎁', 'from-orange-50 to-amber-50 border-orange-200/80', 'bg-orange-100 text-orange-700'],
    ['👤', 'from-indigo-50 to-blue-50 border-indigo-200/80', 'bg-indigo-100 text-indigo-700'],
    ['🎉', 'from-purple-50 to-fuchsia-50 border-purple-200/80', 'bg-purple-100 text-purple-700'],
  ]

  const copyCode = code => {
    navigator.clipboard
      ?.writeText(code)
      .then(() => {
        setCopied(code)
        setTimeout(() => setCopied(''), 2000)
      })
      .catch(() => setCopied(''))
  }

  return (
    <div className="mx-auto max-w-6xl pb-12">
      <div className="mb-6 sm:mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3.5 py-1 text-xs font-bold text-orange-700 sm:px-4 sm:py-1.5 sm:text-sm">
          🔥 Limited-Time Deals
        </span>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Exciting Offers for Your Journeys
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
          Save more on your next ride.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {offers.map((o, i) => {
          const [icon, cardStyle, badgeStyle] = look[i % look.length]
          const isCopied = copied === o.code
          return (
            <div
              key={o.code}
              className={`group flex flex-col gap-4 rounded-3xl border bg-gradient-to-br p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:items-start sm:gap-5 sm:p-6 ${cardStyle}`}
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-2xl shadow-sm transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16 sm:text-3xl">
                {icon}
              </span>
              <div className="flex-1 space-y-2.5">
                <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                  {o.title}
                </h2>
                <p className="text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
                  {o.text}
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => copyCode(o.code)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold shadow-sm transition active:scale-95 ${
                      isCopied
                        ? 'bg-emerald-500 text-white'
                        : `${badgeStyle} hover:brightness-95`
                    }`}
                  >
                    {isCopied ? '✓ Copied!' : `Code: ${o.code} ⧉`}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function Login() {
  const [isNew, setNew] = useState(false)
  const d = useDispatch()
  const go = useNavigate()

  const submit = e => {
    e.preventDefault()
    const f = new FormData(e.target)
    const email = f.get('email')
    d(
      signIn({
        email,
        name: f.get('name') || email.split('@')[0],
        phone: f.get('phone') || '',
      })
    )
    go('/profile')
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-royal focus:bg-white focus:ring-4 focus:ring-blue-100'

  return (
    <div className="mx-auto my-4 max-w-4xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/60 sm:my-6 md:grid md:grid-cols-2">
      {/* Left Hero Panel */}
      <div className="relative flex min-h-56 flex-col justify-end overflow-hidden bg-navy p-6 text-white sm:min-h-72 sm:p-8">
        <img
          src={photo(0)}
          alt="Bus journey"
          className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-1000 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/20" />
        <div className="relative space-y-2.5 sm:space-y-3">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-sm sm:px-3.5 sm:text-sm">
            🚌 Wayfare Travel
          </span>
          <h2 className="text-3xl font-black leading-tight sm:text-4xl">
            Welcome to
            <br />
            <span className="text-sky-300">Wayfare</span>
          </h2>
          <p className="text-sm font-medium text-slate-100 sm:text-base">
            Access your booked tickets, exclusive offers, and faster checkout.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <form onSubmit={submit} className="space-y-4 p-5 sm:p-8">
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1.5">
          {['Login', 'Sign up'].map((t, i) => {
            const active = isNew === !!i
            return (
              <button
                type="button"
                key={t}
                onClick={() => setNew(!!i)}
                className={`rounded-xl py-2.5 text-sm font-extrabold transition sm:text-base ${
                  active
                    ? 'bg-white text-royal shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t}
              </button>
            )
          })}
        </div>

        <div className="space-y-3.5 pt-1">
          {isNew && (
            <>
              <label className="block text-sm font-bold text-slate-700">
                Full name
                <input
                  className={`${inputClass} mt-1.5`}
                  name="name"
                  required
                  placeholder="Enter your full name"
                />
              </label>
              <label className="block text-sm font-bold text-slate-700">
                Mobile number
                <input
                  className={`${inputClass} mt-1.5`}
                  name="phone"
                  required
                  pattern="[6-9][0-9]{9}"
                  placeholder="10-digit mobile number"
                />
              </label>
            </>
          )}
          <label className="block text-sm font-bold text-slate-700">
            Email address
            <input
              className={`${inputClass} mt-1.5`}
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Password
            <input
              className={`${inputClass} mt-1.5`}
              type="password"
              required
              minLength="6"
              placeholder="Minimum 6 characters"
            />
          </label>
        </div>


        <button className="btn !bg-accent w-full rounded-xl py-3.5 text-base font-extrabold shadow-md transition hover:brightness-105 active:scale-[0.98]">
          {isNew ? 'Create Account →' : 'Login →'}
        </button>
      </form>
    </div>
  )
}

export function Profile() {
  const u = useSelector(s => s.user)
  const d = useDispatch()

  if (!u) {
    return (
      <div className="mx-auto my-12 max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-blue-50 text-3xl">
          👤
        </div>
        <h2 className="text-2xl font-black text-slate-900">Not Logged In</h2>
        <p className="mt-2 text-base font-medium text-slate-600">
          Please log in to view your profile and manage your trips.
        </p>
        <Link
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-royal px-6 py-3 text-base font-extrabold text-white shadow-sm transition hover:opacity-95 active:scale-95"
          to="/login"
        >
          Go to Login →
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-5xl items-start gap-5 pb-12 md:grid-cols-[260px_1fr]">
      {/* Sidebar */}
      <aside className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col items-center border-b border-slate-100 pb-5 text-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-navy text-3xl font-black text-white shadow-md ring-4 ring-blue-50">
            {u.name[0].toUpperCase()}
          </span>
          <p className="mt-3 text-xl font-black text-slate-900 break-all">{u.name}</p>
          <p className="text-sm font-medium text-slate-500 break-all">{u.email}</p>
        </div>

        <nav className="grid grid-cols-2 gap-1.5 text-sm font-bold text-slate-700 sm:text-base md:flex md:flex-col">
          <Link
            to="/bookings"
            className="rounded-xl px-3.5 py-2.5 transition hover:bg-blue-50 hover:text-royal"
          >
            🎫 My Bookings
          </Link>
          <Link
            to="/offers"
            className="rounded-xl px-3.5 py-2.5 transition hover:bg-blue-50 hover:text-royal"
          >
            🎁 Offers
          </Link>
          <Link
            to="/contact"
            className="rounded-xl px-3.5 py-2.5 transition hover:bg-blue-50 hover:text-royal"
          >
            💬 Support
          </Link>
          <button
            type="button"
            className="rounded-xl px-3.5 py-2.5 text-left font-bold text-rose-600 transition hover:bg-rose-50 md:mt-2"
            onClick={() => d(signOut())}
          >
            ↪ Logout
          </button>
        </nav>
      </aside>

      {/* Account Details */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
        <h1 className="mb-5 text-2xl font-black text-slate-900 sm:text-3xl">
          My Profile
        </h1>
        <div className="space-y-3.5">
          {[
            ['👤', 'Full Name', u.name],
            ['✉️', 'Email Address', u.email],
            ['📱', 'Mobile Number', u.phone || 'Not added'],
          ].map(([icon, k, v]) => (
            <div
              key={k}
              className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:gap-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-xl shadow-sm">
                {icon}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {k}
                </p>
                <p className="truncate text-base font-extrabold text-slate-900 sm:text-lg">
                  {v}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-royal focus:bg-white focus:ring-4 focus:ring-blue-100'

  return (
    <div className="mx-auto max-w-6xl pb-12">
      <div className="mb-6 sm:mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold text-royal sm:px-4 sm:py-1.5 sm:text-sm">
          🛟 24×7 Help Desk
        </span>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Need Help? We’re Here for You.
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
          Sample contact details for this demo.
        </p>
      </div>

      <div className="grid items-start gap-5 md:grid-cols-[1fr_1.3fr] md:gap-6">
        {/* Contact Cards */}
        <div className="space-y-3.5 sm:space-y-4">
          {[
            ['📞', 'Call Us', '+91 1800 000 0000', 'bg-blue-50 text-royal'],
            ['✉️', 'Email Us', 'support@wayfare.example', 'bg-emerald-50 text-emerald-600'],
            ['💬', 'Chat with Us', 'Live chat is not part of this demo', 'bg-purple-50 text-purple-600'],
          ].map(([icon, t, desc, badge]) => (
            <div
              key={t}
              className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-5"
            >
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-xl sm:h-14 sm:w-14 sm:text-2xl ${badge}`}
              >
                {icon}
              </span>
              <div className="min-w-0">
                <p className="text-base font-black text-slate-900 sm:text-lg">{t}</p>
                <p className="break-words text-sm font-medium text-slate-600 sm:text-base">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Form */}
        <form
          className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8"
          onSubmit={e => {
            e.preventDefault()
            e.target.reset()
            setSent(true)
          }}
        >
          <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
            Send us a Message
          </h2>

          <label className="block text-sm font-bold text-slate-700">
            Your Name
            <input
              className={`${inputClass} mt-1.5`}
              required
              placeholder="Enter your name"
            />
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Email Address
            <input
              className={`${inputClass} mt-1.5`}
              type="email"
              required
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-sm font-bold text-slate-700">
            Message
            <textarea
              className={`${inputClass} mt-1.5`}
              required
              rows="4"
              placeholder="Describe your issue or question..."
            />
          </label>

          <button className="btn w-full rounded-xl py-3.5 text-base font-extrabold shadow-md transition hover:brightness-105 active:scale-[0.98]">
            Send Message →
          </button>

          {sent && (
            <p
              role="status"
              className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700 sm:text-base"
            >
              ✓ Form checked. This demo doesn’t send messages.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
