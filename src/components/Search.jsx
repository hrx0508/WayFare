import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cities, today } from '../data/buses'

export default function Search({ initial = {} }) {
  const [q, setQ] = useState({ from: '', to: '', date: today(), ...initial })
  const [err, setErr] = useState('')
  const [swapping, setSwapping] = useState(false)
  const go = useNavigate()

  const set = k => e => {
    setQ({ ...q, [k]: e.target.value })
    if (err) setErr('')
  }

  const swap = () => {
    setSwapping(true)
    setQ({ ...q, from: q.to, to: q.from })
    if (err) setErr('')
    setTimeout(() => setSwapping(false), 300)
  }

  const submit = e => {
    e.preventDefault()
    if (!cities.includes(q.from) || !cities.includes(q.to)) {
      return setErr('Choose both cities from the list.')
    }
    if (q.from === q.to) {
      return setErr('Source and destination must differ.')
    }
    setErr('')
    go('/search?' + new URLSearchParams(q))
  }

  return (
    <form
      onSubmit={submit}
      className="grid gap-3 rounded-3xl bg-white p-4 text-navy md:grid-cols-[1fr_auto_1fr_0.95fr_auto] md:items-end md:p-5"
    >
      {/* From City */}
      <label className="block space-y-1.5">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
          From
        </span>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg"
          >
            📍
          </span>
          <input
            className="field !pl-10 !text-base !font-bold"
            list="cities"
            aria-label="From"
            placeholder="Origin city"
            value={q.from}
            onChange={set('from')}
          />
        </div>
      </label>

      {/* Swap Button */}
      <div className="flex justify-center md:pb-1">
        <button
          type="button"
          aria-label="Swap cities"
          onClick={swap}
          className="grid h-12 w-12 place-items-center rounded-full border-2 border-slate-200 bg-slate-50 text-xl font-black text-royal shadow-sm transition-all duration-300 hover:border-royal hover:bg-blue-50 active:scale-95"
        >
          <span
            className={`inline-block transition-transform duration-300 ${
              swapping ? 'rotate-180' : ''
            }`}
          >
            ⇄
          </span>
        </button>
      </div>

      {/* To City */}
      <label className="block space-y-1.5">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
          To
        </span>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg"
          >
            🏁
          </span>
          <input
            className="field !pl-10 !text-base !font-bold"
            list="cities"
            aria-label="To"
            placeholder="Destination city"
            value={q.to}
            onChange={set('to')}
          />
        </div>
      </label>

      {/* Departure Date */}
      <label className="block space-y-1.5">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
          Journey Date
        </span>
        <input
          className="field !text-base !font-bold"
          type="date"
          aria-label="Departure date"
          required
          min={today()}
          value={q.date}
          onChange={set('date')}
        />
      </label>

      {/* Submit Button */}
      <button className="btn !bg-accent h-[50px] whitespace-nowrap !rounded-xl !px-7 !text-base !font-extrabold shadow-md">
        Search Buses →
      </button>

      <datalist id="cities">
        {cities.map(c => (
          <option key={c} value={c} />
        ))}
      </datalist>

      {err && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-700 md:col-span-5"
        >
          <span>⚠️</span>
          <span>{err}</span>
        </p>
      )}
    </form>
  )
}
