type Song = {
  name: string
  album: string
  note: string
  audio: string
}

type Album = {
  id: string
  name: string
  bandcamp: string
  art: string
}

type PlayingSong = {
  currentIndex: number
  name: string
  album: string
  audio: string
  art: string
  note: string
  bandcamp: string
}
