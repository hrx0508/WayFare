import { photo } from '../data/photos'
import { useState } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { buses, fare, arrival, today, t12, nice, img } from '../data/buses'
import { book } from '../store'
import { discount } from '../data/offers'

export default function Booking() {
  const bus = buses.find(b => b.id === useParams().id)
  const date = useSearchParams()[0].get('date')
  const all = useSelector(s => s.bookings)
  const dispatch = useDispatch()
  const go = useNavigate()

  const [sel, setSel] = useState([])
  const [step, setStep] = useState(1)
  const [busy, setBusy] = useState(false)
  const [info, setInfo] = useState({})
  const [code, setCode] = useState('')
  const [activeImg, setActiveImg] = useState(null)

  if (!bus || !date || date < today()) {
    return (
      <div className="mx-auto my-12 max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-rose-50 text-3xl">
          🚌
        </div>
        <h2 className="text-2xl font-black text-slate-900">Trip Unavailable</h2>
        <p className="mt-2 text-base font-medium text-slate-600">
          This trip is no longer available or the date has passed. Please search again from Home.
        </p>
        <button
          onClick={() => go('/')}
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-royal px-6 py-3 text-base font-bold text-white shadow-sm transition hover:opacity-95 active:scale-95"
        >
          ← Back to Home
        </button>
      </div>
    )
  }

  const gallery = [img(bus.id), photo(1), photo(2)]
  const heroSrc = activeImg || gallery[0]

  const taken = [
    ...bus.booked,
    ...all
      .filter(b => !b.cancelled && b.busId === bus.id && b.date === date)
      .flatMap(b => b.passengers.map(p => p.seat)),
  ]
  const f = fare(bus.price, sel.length)
  const sleeper = bus.type.includes('Sleeper')
  const off = discount(code, f.base, !all.length)
  const total = f.total - off.amount
  const decks = sleeper
    ? [
        ['Lower Deck', bus.seats.slice(0, 12)],
        ['Upper Deck', bus.seats.slice(12)],
      ]
    : [['Main Deck', bus.seats]]

  const toggle = s =>
    setSel(sel.includes(s) ? sel.filter(x => x !== s) : [...sel, s])

  const next = e => {
    e.preventDefault()
    setInfo(Object.fromEntries(new FormData(e.target)))
    setStep(3)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const pay = () => {
    const passengers = sel.map(seat => ({
      seat,
      name: info['name' + seat],
      age: info['age' + seat],
      gender: info['gender' + seat],
    }))
    setBusy(true)
    setTimeout(() => {
      const id = 'WF' + Date.now().toString(36).toUpperCase()
      dispatch(
        book({
          id,
          busId: bus.id,
          date,
          passengers,
          total,
          operator: bus.name,
          route: `${bus.from} to ${bus.to}`,
          time: `${bus.dep} to ${arrival(bus)}`,
          boarding: bus.boarding,
          dropping: bus.dropping,
          email: info.email,
          phone: info.phone,
        })
      )
      go(`/confirmation/${id}`)
    }, 1200)
  }

  const field = (name, props) => (
    <input
      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-royal focus:bg-white focus:ring-4 focus:ring-blue-100"
      name={name}
      defaultValue={info[name]}
      required
      {...props}
    />
  )

  const nums = sel.map(v => v.slice(1)).join(', ') || 'none'
  const steps = ['Select Seats', 'Passenger Details', 'Payment']
  const amenitiesList = Array.isArray(bus.amenities)
    ? bus.amenities
    : String(bus.amenities || '')
        .split(/[,•|]/)
        .map(a => a.trim())
        .filter(Boolean)

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-12 sm:space-y-6">
      {/* Interactive Progress Stepper */}
      <div className="rounded-2xl border border-slate-200/80 bg-white px-3 py-4 shadow-sm sm:px-4 sm:py-5">
        <ol className="relative mx-auto flex max-w-2xl items-center justify-between">
          <div className="absolute left-8 right-8 top-4 h-1.5 rounded-full bg-slate-100 sm:top-5">
            <div
              className="h-full rounded-full bg-royal transition-all duration-500 ease-out"
              style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
            />
          </div>
          {steps.map((t, i) => {
            const done = i + 1 < step
            const current = i + 1 === step
            return (
              <li
                key={t}
                className="relative z-10 flex flex-col items-center gap-1.5 text-center sm:gap-2"
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full text-sm font-extrabold transition-all duration-300 sm:h-10 sm:w-10 sm:text-base ${
                    done
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : current
                      ? 'scale-110 bg-royal text-white shadow-md ring-4 ring-blue-100'
                      : 'border-2 border-slate-200 bg-white text-slate-400'
                  }`}
                >
                  {done ? '✓' : i + 1}
                </span>
                <span
                  className={`text-xs font-bold sm:text-base ${
                    current
                      ? 'text-slate-900'
                      : done
                      ? 'text-emerald-600'
                      : 'text-slate-400'
                  }`}
                >
                  {t}
                </span>
              </li>
            )
          })}
        </ol>
      </div>

      {step === 1 ? (
        <div className="grid items-start gap-5 lg:grid-cols-[320px_1fr_300px]">
          {/* Left: Interactive Image Gallery & Bus Card */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={heroSrc}
                  alt={bus.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/15 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-slate-800 shadow-sm backdrop-blur">
                  {bus.type}
                </span>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                  <div>
                    <p className="text-lg font-black leading-tight drop-shadow">
                      {bus.name}
                    </p>
                    <p className="text-sm font-semibold text-white/90">
                      {bus.from} → {bus.to}
                    </p>
                  </div>
                  <span className="rounded-lg bg-emerald-500 px-2.5 py-1 text-sm font-extrabold shadow">
                    ★ {bus.rating}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-2.5">
                {gallery.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImg(src)}
                    className={`overflow-hidden rounded-lg border-2 transition ${
                      heroSrc === src
                        ? 'border-royal ring-2 ring-blue-100'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${bus.name} view ${idx + 1}`}
                      className="h-14 w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span className="font-medium">Sample rating</span>
                <span className="font-bold text-slate-800">
                  {bus.reviews} reviews
                </span>
              </div>
              <div className="flex items-center justify-between border-y border-slate-100 py-3">
                <div>
                  <p className="text-xl font-black text-slate-900">
                    {t12(bus.dep)}
                  </p>
                  <p className="text-sm font-semibold text-slate-500">{bus.boarding}</p>
                </div>
                <span className="text-slate-300">───▶</span>
                <div className="text-right">
                  <p className="text-xl font-black text-slate-900">
                    {t12(arrival(bus))}
                  </p>
                  <p className="text-sm font-semibold text-slate-500">{bus.dropping}</p>
                </div>
              </div>
              <p className="text-sm font-bold text-slate-700">
                📅 {nice(date)}
              </p>
              {amenitiesList.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {amenitiesList.map(a => (
                    <span
                      key={a}
                      className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Center: Interactive Bus Deck & Seat Layout */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h1 className="text-xl font-black text-slate-900 sm:text-2xl">
                  Choose Your Seats
                </h1>
                <p className="text-sm font-medium text-slate-600">
                  Tap an available seat to select or deselect it.
                </p>
              </div>
              <span className="rounded-full bg-blue-50 px-3.5 py-1.5 text-sm font-extrabold text-royal">
                ₹{bus.price} / seat
              </span>
            </div>

            <ul className="mb-5 flex flex-wrap justify-center gap-3 text-xs font-semibold text-slate-700 sm:gap-4 sm:text-sm">
              {[
                ['bg-white border-2 border-slate-300', 'Available'],
                ['bg-royal border-2 border-royal shadow-sm', 'Selected'],
                ['bg-slate-200 border-2 border-slate-200', 'Booked'],
                ['bg-pink-100 border-2 border-pink-300', 'Female only'],
              ].map(([c, t]) => (
                <li key={t} className="flex items-center gap-1.5 sm:gap-2">
                  <span className={`h-4 w-4 rounded-md ${c}`} />
                  {t}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {decks.map(([title, seats]) => (
                <div
                  key={title}
                  className="w-full max-w-xs overflow-x-auto rounded-3xl border-2 border-slate-200 bg-slate-50/70 p-3 shadow-inner sm:w-auto sm:max-w-none sm:p-4"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-dashed border-slate-300 pb-2">
                    <span className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                      {title}
                    </span>
                    <span
                      title="Driver Cabin"
                      className="grid h-8 w-8 place-items-center rounded-full bg-slate-200 text-sm text-slate-700"
                    >
                      🧭
                    </span>
                  </div>

                  <div className="mx-auto grid min-w-[230px] grid-cols-[1rem_repeat(2,minmax(2.25rem,2.75rem))_0.6rem_repeat(2,minmax(2.25rem,2.75rem))] items-center gap-1.5 sm:gap-2">
                    {seats.map((v, i) => {
                      const row = Math.floor(i / 4) + 1
                      const isTaken = taken.includes(v)
                      const isSel = sel.includes(v)
                      const isFemale = bus.female.includes(v)
                      return [
                        i % 4 === 0 && (
                          <b
                            key={'row' + v}
                            className="text-center text-xs font-bold text-slate-500"
                            style={{ gridColumn: 1, gridRow: row }}
                          >
                            {row}
                          </b>
                        ),
                        <button
                          key={v}
                          type="button"
                          aria-label={'Seat ' + v.slice(1)}
                          aria-pressed={isSel}
                          disabled={isTaken}
                          onClick={() => toggle(v)}
                          style={{
                            gridColumnStart: [2, 3, 5, 6][i % 4],
                            gridRow: row,
                          }}
                          className={`group relative flex flex-col items-center justify-between rounded-lg border-2 text-xs font-extrabold transition-all duration-200 sm:text-sm ${
                            sleeper ? 'h-16 py-1.5' : 'h-11 py-1'
                          } ${
                            isTaken
                              ? 'cursor-not-allowed border-slate-200 bg-slate-200 text-slate-400'
                              : isSel
                              ? 'scale-105 border-royal bg-royal text-white shadow-md shadow-blue-200'
                              : isFemale
                              ? 'border-pink-300 bg-pink-50 text-pink-700 hover:-translate-y-0.5 hover:bg-pink-100 hover:shadow-sm'
                              : 'border-slate-300 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-royal hover:text-royal hover:shadow-sm'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-6 rounded-full ${
                              isTaken
                                ? 'bg-slate-300'
                                : isSel
                                ? 'bg-white/60'
                                : isFemale
                                ? 'bg-pink-200'
                                : 'bg-slate-200 group-hover:bg-blue-200'
                            }`}
                          />
                          <span>{v.slice(1)}</span>
                        </button>,
                      ]
                    })}
                  </div>

                  <p className="mt-4 rounded-b-2xl rounded-t-md bg-slate-200/80 py-2.5 text-center text-xs font-extrabold uppercase tracking-widest text-slate-600">
                    Front • Driver Cabin
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Right: Selection Card — sticky only on desktop */}
          <aside className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:sticky lg:top-20">
            <h2 className="border-b border-slate-100 pb-2.5 text-lg font-black text-slate-900">
              Your Selection
            </h2>

            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between">
                <span className="text-base font-medium text-slate-600">Selected Seats</span>
                <span className="text-base font-extrabold text-slate-900">
                  {sel.length} {sel.length === 1 ? 'Seat' : 'Seats'}
                </span>
              </div>
              {sel.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {sel.map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggle(s)}
                      title="Click to remove"
                      className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-sm font-extrabold text-royal transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      {s.slice(1)} <span className="opacity-60">×</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-slate-50 px-3 py-3 text-center text-sm font-medium text-slate-500">
                  No seats selected yet
                </p>
              )}
            </div>

            <div className="rounded-xl bg-slate-50 p-3.5 text-right">
              <p className="text-sm font-semibold text-slate-500">Base Fare</p>
              <p className="text-3xl font-black text-slate-900">₹{f.base}</p>
              <p className="text-xs font-medium text-slate-500">
                GST & fee added at checkout
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                className="btn !bg-accent w-full rounded-xl py-3.5 text-base font-extrabold shadow-md transition hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!sel.length}
                onClick={() => {
                  setStep(2)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                Continue to Details →
              </button>
              <button
                className="w-full rounded-xl border-2 border-slate-200 bg-white py-2.5 text-base font-bold text-slate-700 transition hover:bg-slate-50"
                onClick={() => go(-1)}
              >
                ← Back
              </button>
            </div>
          </aside>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid items-start gap-5 md:grid-cols-[1fr_340px]">
            {step === 2 ? (
              <form id="details" onSubmit={next} className="space-y-4">
                <div>
                  <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
                    Passenger Details
                  </h1>
                  <p className="mt-1 text-sm font-medium text-slate-600 sm:text-base">
                    Enter the name as it appears on your ID for each selected seat.
                  </p>
                </div>

                {sel.map((v, i) => (
                  <fieldset
                    key={v}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition focus-within:border-royal/50 focus-within:shadow-md sm:p-5"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <p className="text-base font-extrabold text-slate-900">
                        Passenger {i + 1}
                      </p>
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-extrabold text-royal">
                        Seat {v.slice(1)}
                        {bus.female.includes(v) ? ' • Female only' : ''}
                      </span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
                      <label className="text-sm font-bold text-slate-700">
                        Full Name *
                        {field('name' + v, {
                          placeholder: 'Enter full name',
                          pattern: '.*\\S.*',
                        })}
                      </label>
                      <label className="text-sm font-bold text-slate-700">
                        Age *
                        {field('age' + v, {
                          type: 'number',
                          min: 1,
                          max: 120,
                          placeholder: 'Age',
                        })}
                      </label>
                      <label className="text-sm font-bold text-slate-700">
                        Gender *
                        <select
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-base font-medium text-slate-900 outline-none transition focus:border-royal focus:bg-white focus:ring-4 focus:ring-blue-100"
                          name={'gender' + v}
                          required
                          defaultValue={info['gender' + v] || ''}
                        >
                          <option value="" disabled>
                            Select
                          </option>
                          {(bus.female.includes(v)
                            ? ['Female']
                            : ['Female', 'Male', 'Other']
                          ).map(g => (
                            <option key={g}>{g}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </fieldset>
                ))}

                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-dashed border-royal/50 bg-blue-50/50 px-5 py-2.5 text-base font-bold text-royal transition hover:bg-blue-50"
                  onClick={() => setStep(1)}
                >
                  + Add / Change Seats
                </button>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
                  <p className="mb-3 text-base font-extrabold text-slate-900">
                    Contact Information
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-bold text-slate-700">
                      Mobile Number *
                      {field('phone', {
                        placeholder: '10-digit mobile number',
                        pattern: '[6-9][0-9]{9}',
                      })}
                    </label>
                    <label className="text-sm font-bold text-slate-700">
                      Email ID *
                      {field('email', {
                        placeholder: 'you@example.com',
                        type: 'email',
                      })}
                    </label>
                  </div>
                </div>
              </form>
            ) : (
              <section className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                <div>
                  <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
                    Choose Payment Method
                  </h1>
                </div>

                <div className="space-y-3">
                  {[
                    ['📱', 'UPI', 'Google Pay, PhonePe, Paytm'],
                    ['💳', 'Cards (Credit / Debit)', 'Visa, Mastercard, RuPay'],
                    ['🏦', 'Net Banking', 'All major Indian banks'],
                    ['👛', 'Wallets', 'Amazon Pay, Mobikwik & more'],
                  ].map(([icon, title, desc], i) => (
                    <label
                      key={title}
                      className="flex cursor-pointer items-center gap-3.5 rounded-xl border-2 border-slate-200 p-3.5 transition hover:border-slate-300 hover:bg-slate-50 has-[:checked]:border-royal has-[:checked]:bg-blue-50/60 has-[:checked]:ring-2 has-[:checked]:ring-blue-100 sm:gap-4 sm:p-4"
                    >
                      <input
                        type="radio"
                        name="method"
                        defaultChecked={!i}
                        className="h-5 w-5 accent-royal"
                      />
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-xl shadow-sm ring-1 ring-slate-100 sm:h-11 sm:w-11">
                        {icon}
                      </span>
                      <div className="flex-1">
                        <p className="text-base font-extrabold text-slate-900">{title}</p>
                        <p className="text-sm font-medium text-slate-600">{desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </section>
            )}

            {/* Right: Booking Summary */}
            <aside className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:sticky md:top-20">
              <h2 className="border-b border-slate-100 pb-2.5 text-lg font-black text-slate-900">
                Booking Summary
              </h2>

              <div className="flex gap-3 rounded-xl bg-slate-50 p-3">
                <img
                  src={img(bus.id)}
                  alt={bus.name}
                  className="h-16 w-20 rounded-lg object-cover shadow-sm"
                />
                <div className="text-sm text-slate-600">
                  <p className="text-base font-black text-slate-900">{bus.name}</p>
                  <p className="font-bold text-slate-700">
                    {bus.from} → {bus.to}
                  </p>
                  <p className="mt-0.5 font-medium text-slate-500">
                    {nice(date)} • {t12(bus.dep)}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 border-b border-dashed border-slate-200 pb-3.5 text-base">
                {[
                  [`Seats (${nums})`, f.base],
                  ['GST', f.tax],
                  ['Convenience fee', f.fee],
                  ['Discount', -off.amount],
                ].map(([k, v]) => (
                  <p
                    key={k}
                    className={`flex justify-between ${
                      k === 'Discount' && v < 0
                        ? 'font-bold text-emerald-600'
                        : 'font-medium text-slate-700'
                    }`}
                  >
                    <span>{k}</span>
                    <span className="font-bold">
                      {v < 0 ? `−₹${Math.abs(v)}` : `₹${v}`}
                    </span>
                  </p>
                ))}
              </div>

              {step === 3 && (
                <div className="space-y-2">
                  <div className="relative">
                    <input
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-base font-bold uppercase tracking-wide text-slate-900 outline-none transition placeholder:normal-case placeholder:font-medium placeholder:tracking-normal focus:border-royal focus:bg-white focus:ring-4 focus:ring-blue-100"
                      aria-label="Coupon code"
                      placeholder="Have a coupon code?"
                      value={code}
                      onChange={e => setCode(e.target.value.toUpperCase())}
                    />
                    {code && (
                      <button
                        type="button"
                        onClick={() => setCode('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400 hover:text-slate-600"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  {code && (
                    <p
                      className={`rounded-lg px-3 py-1.5 text-sm font-bold ${
                        off.amount > 0
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-600'
                      }`}
                    >
                      {off.message}
                    </p>
                  )}
                </div>
              )}

              <p className="flex items-center justify-between pt-1 text-xl font-black text-slate-900">
                <span>Total Amount</span>
                <span className="text-2xl text-royal">₹{total}</span>
              </p>
            </aside>
          </div>

          {/* Bottom Navigation — outside the grid so sticky summary cannot overlap it */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <button
              className="rounded-xl px-5 py-2.5 text-base font-bold text-royal transition hover:bg-blue-50 disabled:opacity-50"
              disabled={busy}
              onClick={() => {
                setStep(step - 1)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              ← Back
            </button>
            {step === 2 ? (
              <button
                form="details"
                className="btn !bg-accent rounded-xl px-6 py-3.5 text-base font-extrabold shadow-md transition hover:brightness-105 active:scale-[0.98] sm:px-7"
              >
                Continue to Payment →
              </button>
            ) : (
              <button
                className="btn !bg-accent inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-base font-extrabold shadow-md transition hover:brightness-105 active:scale-[0.98] disabled:opacity-70 sm:px-7"
                disabled={busy}
                onClick={pay}
              >
                {busy && (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                )}
                {busy ? 'Processing Payment…' : 'Pay Now (demo) →'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
