import { photo } from '../data/photos'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { download } from './Trips'
import { nice } from '../data/buses'

export default function Confirm() {
  const { id } = useParams()
  const b = useSelector(s => s.bookings.find(x => x.id === id))
  const [copied, setCopied] = useState(false)
  const [downloaded, setDownloaded] = useState(false)

  if (!b) {
    return (
      <div className="mx-auto my-12 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-rose-50 text-3xl">
          🎫
        </div>
        <h2 className="text-2xl font-black text-slate-900">Booking Not Found</h2>
        <p className="mt-2 text-base font-medium text-slate-600">
          We couldn’t find a ticket with ID{' '}
          <span className="font-extrabold text-slate-800">{id}</span>.
        </p>
        <Link
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-royal px-6 py-3 text-base font-bold text-white shadow-sm transition hover:opacity-95 active:scale-95"
          to="/bookings"
        >
          Go to My Bookings →
        </Link>
      </div>
    )
  }

  const copyPNR = () => {
    navigator.clipboard?.writeText(b.id)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleDownload = () => {
    download(b)
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 2000)
  }

  const seats = b.passengers.map(p => p.seat.slice(1)).join(', ')

  return (
    <div className="mx-auto my-4 max-w-2xl pb-12 sm:my-6">
      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/60">
        {/* Top Hero Banner with Animated Checkmark */}
        <div className="relative h-36 w-full overflow-hidden bg-slate-900 sm:h-44">
          <img
            src={photo(0)}
            alt="Journey banner"
            className="h-full w-full object-cover object-bottom opacity-60 transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-slate-900/40 to-slate-900/60" />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-5 flex justify-center gap-6 text-3xl opacity-90"
          >
            <span className="animate-bounce" style={{ animationDelay: '0ms' }}>🎊</span>
            <span className="animate-pulse">✨</span>
            <span className="animate-bounce" style={{ animationDelay: '150ms' }}>🎉</span>
          </div>
        </div>

        {/* Success Badge & Heading */}
        <div className="relative -mt-12 px-4 pb-6 text-center sm:px-6 sm:pb-8">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-500 text-4xl font-black text-white shadow-lg ring-8 ring-emerald-50 transition-transform duration-300 hover:scale-105">
            ✓
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:mt-5 sm:text-4xl">
            Booking Confirmed!
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
            Your ticket has been booked successfully. Have a safe trip!
          </p>

          {/* Boarding-Pass Style Ticket Card */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 text-left">
            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  PNR No.
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-lg font-black text-royal">{b.id}</span>
                  <button
                    type="button"
                    onClick={copyPNR}
                    title="Copy PNR"
                    className="rounded-md bg-white px-2.5 py-1 text-xs font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-100"
                  >
                    {copied ? '✓ Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Journey Date
                </p>
                <p className="mt-1 text-lg font-black text-slate-900">
                  {nice(b.date)}
                </p>
              </div>

              <div className="p-4 sm:text-right">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Total Paid
                </p>
                <p className="mt-1 text-lg font-black text-emerald-600">
                  ₹{b.total}
                </p>
              </div>
            </div>

            <div className="relative flex items-center">
              <span className="-ml-3 h-6 w-6 rounded-full border-r border-slate-200 bg-white" />
              <div className="flex-1 border-t-2 border-dashed border-slate-200" />
              <span className="-mr-3 h-6 w-6 rounded-full border-l border-slate-200 bg-white" />
            </div>

            <div className="space-y-4 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xl font-black text-slate-900">{b.operator}</p>
                  <p className="text-base font-bold text-slate-600">{b.route}</p>
                </div>
                <span className="rounded-full bg-blue-50 px-3.5 py-1.5 text-sm font-extrabold text-royal">
                  🕒 {b.time}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3 text-base">
                <span className="font-medium text-slate-600">
                  Seats: <b className="font-black text-slate-900">{seats}</b>
                </span>
                {b.boarding && (
                  <span className="text-sm font-medium text-slate-600">
                    Boarding: <b className="font-bold text-slate-800">{b.boarding}</b>
                  </span>
                )}
              </div>

              {b.passengers?.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {b.passengers.map((p, i) => (
                    <span
                      key={p.seat || i}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-bold text-slate-800"
                    >
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-royal text-xs font-extrabold text-white">
                        {p.seat.slice(1)}
                      </span>
                      {p.name || `Passenger ${i + 1}`}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons — stacked full-width on mobile */}
          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              className="btn !bg-navy rounded-xl px-6 py-3 text-center text-base font-extrabold shadow-md transition hover:brightness-110 active:scale-[0.98]"
              to="/bookings"
            >
              View My Bookings
            </Link>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-6 py-3 text-base font-extrabold text-royal shadow-sm transition hover:border-royal hover:bg-blue-50 active:scale-[0.98]"
            >
              {downloaded ? '✓ Ticket Downloaded' : '⬇ Download Ticket'}
            </button>
            <Link
              className="rounded-xl px-5 py-3 text-center text-base font-bold text-slate-700 transition hover:bg-slate-100 hover:text-royal"
              to="/"
            >
              Back to Home →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
