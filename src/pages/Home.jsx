import { photo } from '../data/photos'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Search from '../components/Search'
import { routes, today } from '../data/buses'

export default function Home() {
  const [all, setAll] = useState(false)

  return (
    <div className="pb-14">
      {/* Hero Section */}
      <section className="relative -mx-4 -mt-6 overflow-hidden bg-navy text-white sm:rounded-b-3xl lg:mx-0 lg:mt-0 lg:rounded-3xl">
        <img
          src={photo(3, 1600)}
          alt="Coach on a mountain road"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-85 transition-transform duration-1000 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-navy/20" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/60 to-transparent" />

        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pb-32 sm:pt-14 md:pt-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wide text-white backdrop-blur-sm sm:px-4 sm:py-1.5 sm:text-sm">
            🚌 Smart, comfortable intercity travel
          </span>

          <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:mt-5 sm:text-5xl md:text-7xl">
            Your Journey,
            <br />
            <span className="text-sky-300">Your Way.</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm font-medium leading-relaxed text-slate-100 sm:mt-5 sm:text-base md:text-xl">
            Discover comfortable rides, compare prices in seconds, and book your
            next journey with confidence.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-white sm:mt-7 sm:gap-3 sm:text-sm">
            <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm sm:px-4 sm:py-1.5">
              ✓ Instant e-ticket
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm sm:px-4 sm:py-1.5">
              ✓ Live seat selection
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm sm:px-4 sm:py-1.5">
              ✓ Verified operators
            </span>
          </div>
        </div>
      </section>

      {/* Floating Search Widget */}
      <div className="relative z-10 mx-auto -mt-12 max-w-5xl rounded-3xl border border-slate-200/80 bg-white/95 p-1 shadow-2xl shadow-slate-300/60 backdrop-blur sm:-mt-16 sm:p-1.5">
        <Search />
      </div>

      {/* Popular Routes Section */}
      <section className="mx-auto mt-12 max-w-6xl sm:mt-14">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Popular Routes
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-600 sm:text-base">
              Trending trips with top-rated buses and great fares
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAll(!all)}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-200 bg-white px-4 py-1.5 text-sm font-bold text-royal shadow-sm transition hover:border-royal hover:bg-blue-50 active:scale-95 sm:px-5 sm:py-2 sm:text-base"
          >
            {all ? 'Show less ↑' : 'View all →'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {routes.slice(0, all ? 6 : 4).map(([a, b, p, m], i) => {
            const fare = Math.round(p * 0.8)
            const hrs = Math.floor(m / 60)
            const mins = m % 60
            return (
              <Link
                key={`${a}-${b}`}
                to={`/search?from=${a}&to=${b}&date=${today()}`} className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal/40 hover:shadow-xl hover:shadow-slate-200/70" > <div className="relative h-40 w-full overflow-hidden bg-slate-100 sm:h-36"> <img src={`/img/r${i}.png`}
                    alt={`${a} to${b}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-transparent to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-slate-800 shadow-sm backdrop-blur">
                    🕒 {hrs}h {mins}m
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-lg bg-emerald-500 px-2.5 py-1 text-sm font-extrabold text-white shadow">
                    From ₹{fare}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4">
                  <div>
                    <p className="text-lg font-extrabold text-slate-900 group-hover:text-royal">
                      {a} → {b}
                    </p>
                    <p className="text-sm font-medium text-slate-600">
                      Daily departures
                    </p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-base font-extrabold text-slate-600 transition group-hover:bg-royal group-hover:text-white">
                    →
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Why Travel With Us Strip */}
      <section className="mx-auto mt-12 grid max-w-6xl gap-4 sm:mt-14 sm:grid-cols-3 sm:gap-5">
        {[
          [
            '🛋️',
            'Comfortable Coaches',
            'Choose from AC sleeper, semi-sleeper, and luxury seater buses.',
          ],
          [
            '🎟️',
            'Easy Seat Selection',
            'Pick your exact seat or berth on an interactive deck layout.',
          ],
          [
            '⚡',
            'Quick Checkout',
            'Go from search to downloadable e-ticket in just a few clicks.',
          ],
        ].map(([icon, title, desc]) => (
          <div
            key={title}
            className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-2xl">
              {icon}
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
