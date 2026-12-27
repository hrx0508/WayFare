import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { buses, arrival, today, t12, nice, img } from '../data/buses'
import Search from '../components/Search'

const sorts = {
  Cheapest: (a, b) => a.price - b.price,
  'Highest rated': (a, b) => b.rating - a.rating,
  'Earliest departure': (a, b) => a.dep.localeCompare(b.dep),
}

export default function Results() {
  const [p] = useSearchParams()
  const q = Object.fromEntries(p)

  const [types, setTypes] = useState([])
  const [max, setMax] = useState(1100)
  const [sort, setSort] = useState('Cheapest')
  const [edit, setEdit] = useState(false)
  const [ops, setOps] = useState([])
  const [time, setTime] = useState(0)

  const route =
    q.date >= today()
      ? buses.filter(b => b.from === q.from && b.to === q.to)
      : []

  const has = (b, t) =>
    t === 'AC' ? b.type.startsWith('AC') : b.type.includes(t)

  const list = route
    .filter(
      b =>
        b.price <= max &&
        (!ops.length || ops.includes(b.name)) &&
        (!time || (parseInt(b.dep) >= time && parseInt(b.dep) < time + 6)) &&
        (!types.length || types.some(t => has(b, t)))
    )
    .sort(sorts[sort])

  const resetFilters = () => {
    setOps([])
    setTime(0)
    setTypes([])
    setMax(1100)
  }

  const toggleItem = (arr, setArr, val) =>
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val])

  const hasFilters = ops.length > 0 || types.length > 0 || time !== 0 || max < 1100

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm font-bold text-slate-500">
        <Link to="/" className="transition hover:text-royal">
          Home
        </Link>
        <span>›</span>
        <span className="text-slate-800">Search Results</span>
      </nav>

      {/* Route Header & Sort Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Buses from <span className="text-royal">{q.from}</span> to{' '}
            <span className="text-royal">{q.to}</span>
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-base font-medium text-slate-600">
            <span className="rounded-full bg-blue-50 px-3 py-0.5 text-sm font-extrabold text-royal">
              {list.length} {list.length === 1 ? 'bus' : 'buses'} found
            </span>
            {q.date && <span className="font-bold text-slate-700">📅 {nice(q.date)}</span>}
            <button
              type="button"
              onClick={() => setEdit(!edit)}
              className="rounded-full border-2 border-slate-200 bg-white px-3.5 py-1 text-sm font-bold text-royal transition hover:border-royal hover:bg-blue-50 active:scale-95"
            >
              {edit ? 'Close search ✕' : 'Modify search ✎'}
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm font-bold text-slate-700">
          <span>Sort by:</span>
          <select
            className="rounded-xl border-2 border-slate-200 bg-slate-50 px-3.5 py-2 text-base font-bold text-slate-900 outline-none transition focus:border-royal focus:bg-white focus:ring-4 focus:ring-blue-100"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            {Object.keys(sorts).map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Expandable Modify Search Box */}
      {edit && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-1.5 shadow-lg shadow-slate-200/60">
          <Search key={p.toString()} initial={q} />
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid items-start gap-6 md:grid-cols-[260px_1fr]">
        {/* Sticky Filters Sidebar */}
        <aside className="sticky top-20 space-y-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-black text-slate-900">Filters</h2>
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasFilters}
              className="rounded-lg px-2.5 py-1 text-sm font-bold text-royal transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Reset
            </button>
          </div>

          {/* Operator */}
          {route.length > 0 && (
            <div className="space-y-2.5">
              <p className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                Operator
              </p>
              <div className="space-y-2">
                {[...new Set(route.map(b => b.name))].map(n => (
                  <label
                    key={n}
                    className="flex cursor-pointer items-center gap-2.5 text-base font-medium text-slate-700 transition hover:text-slate-900"
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded accent-royal"
                      checked={ops.includes(n)}
                      onChange={() => toggleItem(ops, setOps, n)}
                    />
                    <span>{n}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Bus Type */}
          <div className="space-y-2.5 border-t border-slate-100 pt-4">
            <p className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
              Bus Type
            </p>
            <div className="grid grid-cols-2 gap-2">
              {['AC', 'Non-AC', 'Sleeper', 'Seater'].map(t => {
                const active = types.includes(t)
                return (
                  <label
                    key={t}
                    className={`flex cursor-pointer items-center justify-center rounded-xl border-2 px-2 py-2 text-sm font-bold transition ${
                      active
                        ? 'border-royal bg-blue-50 text-royal'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={active}
                      onChange={() => toggleItem(types, setTypes, t)}
                    />
                    {t}
                  </label>
                )
              })}
            </div>
          </div>

          {/* Departure Time */}
          <div className="space-y-2.5 border-t border-slate-100 pt-4">
            <p className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
              Departure Time
            </p>
            <div className="space-y-2">
              {[
                [0, 'Any Time'],
                [6, '6 AM – 12 PM'],
                [12, '12 PM – 6 PM'],
                [18, '6 PM – 12 AM'],
              ].map(([v, t]) => (
                <label
                  key={v}
                  className="flex cursor-pointer items-center gap-2.5 text-base font-medium text-slate-700 transition hover:text-slate-900"
                >
                  <input
                    type="radio"
                    name="time"
                    className="h-4 w-4 accent-royal"
                    checked={time === v}
                    onChange={() => setTime(v)}
                  />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Slider */}
          <div className="space-y-3 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                Max Price
              </p>
              <span className="rounded-lg bg-blue-50 px-2.5 py-0.5 text-sm font-black text-royal">
                ₹{max}
              </span>
            </div>
            <input
              className="w-full cursor-pointer accent-royal"
              aria-label="Maximum price"
              type="range"
              min="250"
              max="1100"
              step="50"
              value={max}
              onChange={e => setMax(+e.target.value)}
            />
            <div className="flex justify-between text-xs font-bold text-slate-400">
              <span>₹250</span>
              <span>₹1100</span>
            </div>
          </div>
        </aside>

        {/* Results List */}
        <div className="space-y-4">
          {!list.length && (
            <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-3xl">
                🚌
              </div>
              <h3 className="text-2xl font-black text-slate-900">
                No buses match your filters
              </h3>
              <p className="mt-1.5 text-base font-medium text-slate-600">
                Try resetting the filters or modifying your search date and route.
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded-xl bg-royal px-6 py-2.5 text-base font-bold text-white shadow-sm transition hover:opacity-95 active:scale-95"
                >
                  Reset Filters
                </button>
              )}
            </div>
          )}

          {list.map(b => {
            const amenitiesList = Array.isArray(b.amenities)
              ? b.amenities
              : String(b.amenities || '')
                  .split(/[,•|]/)
                  .map(a => a.trim())
                  .filter(Boolean)
            const hrs = Math.floor(b.mins / 60)
            const mins = b.mins % 60

            return (
              <article
                key={b.id}
                className="group grid items-center gap-5 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/40 hover:shadow-xl hover:shadow-slate-200/70 sm:grid-cols-[170px_1fr_1fr_auto]"
              >
                {/* Bus Thumbnail */}
                <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-slate-100 sm:h-28">
                  <img
                    src={img(b.id)}
                    alt={b.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute bottom-2 left-2 rounded-lg bg-slate-900/80 px-2.5 py-0.5 text-xs font-bold text-white backdrop-blur-sm">
                    {b.type}
                  </span>
                </div>

                {/* Operator & Amenities */}
                <div className="space-y-1.5">
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-royal">
                    {b.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-2 py-0.5 text-xs font-extrabold text-white">
                      ★ {b.rating}
                    </span>
                    <span className="font-medium text-slate-500">
                      ({b.reviews} sample reviews)
                    </span>
                  </div>
                  {amenitiesList.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {amenitiesList.map(a => (
                        <span
                          key={a}
                          className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Timing */}
                <div className="space-y-1 sm:text-center">
                  <p className="text-lg font-black text-slate-900">
                    {t12(b.dep)}{' '}
                    <span className="font-bold text-slate-400">→</span>{' '}
                    {t12(arrival(b))}
                  </p>
                  <p className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-600">
                    🕒 {hrs}h {mins}m
                  </p>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0 sm:text-right">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Starts at
                    </p>
                    <p className="text-3xl font-black text-slate-900">
                      ₹{b.price}
                    </p>
                  </div>
                  <Link
                    className="btn !bg-accent inline-flex items-center justify-center rounded-xl px-5 py-3 text-base font-extrabold shadow-md transition hover:brightness-105 active:scale-[0.98]"
                    to={`/bus/${b.id}?date=${q.date}`}
                  >
                    View Seats →
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
