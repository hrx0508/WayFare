// Local realistic bus photos stored in /public/img/
const files = [
  '/img/bus0.png',
  '/img/bus1.png',
  '/img/bus2.png',
  '/img/hero.jpg',
]

export const fallbackPhoto = '/img/bus0.png'

// w is kept for backwards compatibility with existing photo(i, w) calls
export const photo = (i = 0, _w = 900) => {
  return files[Math.abs(Number(i) || 0) % files.length]
}

export const credits = [
  ['Wayfare Blue Coach', '/img/bus0.png'],
  ['Wayfare Purple Coach', '/img/bus1.png'],
  ['Wayfare Orange Coach', '/img/bus2.png'],
  ['Wayfare Twilight Banner', '/img/hero.jpg'],
]
