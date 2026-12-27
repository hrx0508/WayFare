import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { jsPDF } from 'jspdf'
import { cancel } from '../store'
import { today, nice, img } from '../data/buses'

const status = b =>
  b.cancelled ? 'Cancelled' : b.date < today() ? 'Completed' : 'Upcoming'

const lines = b => [
  `Booking ID: ${b.id}`,
  `${b.operator}, ${b.route}`,
  `${b.date}, ${b.time}`,
  `Board: ${b.boarding}`,
  `Drop: ${b.dropping}`,
  ...b.passengers.map(p => `Seat ${p.seat}: ${p.name}, ${p.age}, ${p.gender}`),
  `Paid (demo): INR ${b.total}`,
  `Status: ${status(b)}`,
]

export const download = b => {
  const d = new jsPDF()
  d.text(['Wayfare demo ticket, not valid for travel', ...lines(b)], 15, 20)
  d.save(b.id + '.pdf')
}

const statusStyle = {
  Upcoming: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Completed: 'bg-blue-50 text-royal border-blue-200',
  Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
}

export default function Trips() {
  const list = useSelector(s => s.bookings)
  const dispatch = useDispatch()

  const [tab, setTab] = useState('Upcoming')
  const [pick, setPick] = useState()
  const [open, setOpen] = useState()
  const [downloaded, setDownloaded] = useState(false)

  const shown = list.filter(b => status(b) === tab)
  const cur = shown.find(b => b.id === pick) || shown[0]

  const handleDownload = b => {
    download(b)
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 1800)
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900">
          My Bookings
        </h1>
        <p className="mt-1 text-base font-medium text-slate-600">
          Manage your upcoming journeys, download tickets, or review past trips.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm">
        {['Upcoming', 'Completed', 'Cancelled'].map(t => {
          const count = list.filter(b => status(b) === t).length
          const active = t === tab
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-base font-extrabold transition ${
                active
                  ? 'bg-royal text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span>{t}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-black ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Empty State */}
      {!cur && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-3xl">
            🎫
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            No {tab.toLowerCase()} bookings
          </h2>
          <p className="mt-1.5 text-base font-medium text-slate-600">
            Ready for your next trip? Search routes and book a seat in seconds.
          </p>
          <Link
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-base font-extrabold text-white shadow-md transition hover:brightness-105 active:scale-95"
            to="/"
          >
            Find a Bus →
          </Link>
        </div>
      )}

      {/* Booking Cards */}
      <div className="space-y-4">
        {shown.map(b => {
          const isSelected = b === cur && shown.length > 1
          const isOpen = open === b.id
          return (
            <article
              key={b.id}
              onClick={() => setPick(b.id)}
              className={`group cursor-pointer overflow-hidden rounded-3xl border-2 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-lg ${
                isSelected
                  ? 'border-royal ring-4 ring-blue-50'
                  : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div className="flex flex-wrap items-center gap-5">
                {/* Thumbnail */}
                <div className="h-24 w-36 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src={img(b.busId)}
                    alt={b.operator}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Main Trip Info */}
                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-block rounded-full border px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider ${
                        statusStyle[tab]
                      }`}
                    >
                      {tab}
                    </span>
                    <span className="text-sm font-bold text-slate-500">
                      PNR: <b className="text-slate-800">{b.id}</b>
                    </span>
                  </div>

                  <p className="text-xl font-black text-slate-900 group-hover:text-royal">
                    {b.route.replace(' to ', ' → ')}
                  </p>
                  <p className="text-base font-semibold text-slate-600">
                    📅 {nice(b.date)} • 🕒 {b.time}
                  </p>
                </div>

                {/* Price & Expand Button */}
                <div className="flex w-full items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:ml-auto sm:w-auto sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                  <p className="text-2xl font-black text-slate-900">₹{b.total}</p>
                  <button
                    type="button"
                    className="rounded-xl border-2 border-royal px-4 py-2 text-sm font-extrabold text-royal transition hover:bg-blue-50 active:scale-95"
                    onClick={e => {
                      e.stopPropagation()
                      setOpen(isOpen ? null : b.id)
                    }}
                  >
                    {isOpen ? 'Hide Details ↑' : 'View Details →'}
                  </button>
                </div>
              </div>

              {/* Expandable Details */}
              {isOpen && (
                <div
                  className="mt-4 space-y-3 border-t border-dashed border-slate-200 pt-4"
                  onClick={e => e.stopPropagation()}
                >
                  <div className="grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
                    <p className="font-medium text-slate-600">
                      <b className="text-slate-900">Operator:</b> {b.operator}
                    </p>
                    <p className="font-medium text-slate-600">
                      <b className="text-slate-900">Boarding:</b> {b.boarding}
                    </p>
                    <p className="font-medium text-slate-600">
                      <b className="text-slate-900">Dropping:</b> {b.dropping}
                    </p>
                    <p className="font-medium text-slate-600">
                      <b className="text-slate-900">Status:</b> {status(b)}
                    </p>
                  </div>

                  {b.passengers?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {b.passengers.map((p, i) => (
                        <span
                          key={p.seat || i}
                          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-bold text-slate-800"
                        >
                          <span className="grid h-6 w-6 place-items-center rounded-full bg-royal text-xs font-extrabold text-white">
                            {p.seat.slice(1)}
                          </span>
                          {p.name} ({p.age}, {p.gender})
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>

      {/* Quick Actions */}
      {cur && (
        <section className="space-y-4 pt-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <h2 className="text-xl font-black text-slate-900">Quick Actions</h2>
            <span className="rounded-full bg-slate-100 px-3 py-0.5 text-sm font-bold text-slate-600">
              for PNR {cur.id}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <button
              type="button"
              disabled={tab !== 'Upcoming'}
              onClick={() =>
                confirm(
                  'Cancel this booking? Demo only, no refund is processed.'
                ) && dispatch(cancel(cur.id))
              }
              className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-rose-300 hover:bg-rose-50/40 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:border-slate-200/80 disabled:hover:bg-white"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-50 text-2xl">
                ❌
              </span>
              <span className="text-base font-extrabold text-slate-900">
                Cancel Booking
              </span>
              <span className="text-xs font-medium text-slate-500">
                {tab === 'Upcoming' ? 'Demo cancellation' : 'Not available'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleDownload(cur)}
              className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-royal/40 hover:bg-blue-50/40 hover:shadow-md"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-2xl">
                {downloaded ? '✅' : '📄'}
              </span>
              <span className="text-base font-extrabold text-slate-900">
                {downloaded ? 'Ticket Downloaded!' : 'Download Ticket'}
              </span>
              <span className="text-xs font-medium text-slate-500">
                Save PDF copy
              </span>
            </button>

            <Link
              to="/contact"
              className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50/40 hover:shadow-md"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-2xl">
                ❓
              </span>
              <span className="text-base font-extrabold text-slate-900">
                Get Help
              </span>
              <span className="text-xs font-medium text-slate-500">
                Contact support
              </span>
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}
