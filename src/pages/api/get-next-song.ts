export const prerender = false

const CDN_URL = 'https://infinite-reeder-machine.b-cdn.net/'

export async function GET(request: Request) {
  // Get the current song index, if provided
  const reqURL = new URL(request.url)
  const currentIndex = reqURL.searchParams.get('current-index')

  // Pick a random song, avoiding the previous index
  const songCount = songs.length
  let randomSongIndex = Math.floor(Math.random() * songCount)
  while (randomSongIndex.toString() === currentIndex) {
    randomSongIndex = Math.floor(Math.random() * songCount)
  }
  const song = songs[randomSongIndex]

  // Filter for the album data
  const album = albums.find((album) => album.id === song.album)
  if (!album)
    return new Response('Server error.', {
      status: 500,
    })

  // Build the response object
  return new Response(
    JSON.stringify({
      currentIndex: randomSongIndex,
      name: song.name,
      album: album.name,
      audio: CDN_URL + song.audio,
      art: CDN_URL + album.art,
      note: song.note,
      bandcamp: album.bandcamp,
    })
  )
}

const songs: Song[] = [
  {
    name: 'Austin On Austen',
    album: 'dreams',
    note: "That's when it happens.",
    audio: 'austinOnAusten.mp3',
  },
  {
    name: 'The Gate (Demo)',
    album: 'affirmations',
    note: 'Unrealised Entryway',
    audio: 'gasb_00_theGate_midsectionDemo.mp3',
  },
]

const albums: Album[] = [
  {
    id: 'fn4',
    name: 'Field Notes IV',
    art: 'IV.png',
    bandcamp: 'https://iamreeder.bandcamp.com/album/field-notes-iv/',
  },
  {
    id: 'fn2',
    name: 'Field Notes II',
    art: 'II.png',
    bandcamp: 'https://iamreeder.bandcamp.com/album/field-notes-ii/',
  },
  {
    id: 'fn3',
    name: 'Field Notes III',
    art: 'III.png',
    bandcamp: 'https://iamreeder.bandcamp.com/album/field-notes-iii/',
  },
  {
    id: 'fn',
    name: 'Field Notes',
    art: 'I.png',
    bandcamp: 'https://iamreeder.bandcamp.com/album/field-notes/',
  },
  {
    id: 'affirmations',
    name: 'Affirmations',
    art: 'aff.jpg',
    bandcamp: 'https://iamreeder.bandcamp.com/album/affirmations/',
  },
  {
    id: 'vmm',
    name: 'Vesper / Midnight, Mass.',
    art: 'vesper.jpg',
    bandcamp: 'https://iamreeder.bandcamp.com/album/vesper-midnight-mass',
  },
  {
    id: 'live',
    name: 'Live At Home',
    art: 'live.jpg',
    bandcamp: 'https://iamreeder.bandcamp.com/album/live-at-home',
  },
  {
    id: 'aqp',
    name: 'A Quiet Place',
    art: 'quiet.png',
    bandcamp: 'https://iamreeder.bandcamp.com/album/a-quiet-place',
  },
  {
    id: 'defence',
    name: 'In Defence Of The Archivist',
    art: 'defence.jpg',
    bandcamp:
      'https://iamreeder.bandcamp.com/album/in-defence-of-the-archivist',
  },
  {
    id: 'vision',
    name: "The Archivist's Vision",
    art: 'vision.png',
    bandcamp: 'https://iamreeder.bandcamp.com/album/the-archivists-vision',
  },
  {
    id: 'dreams',
    name: 'It Is The Nature Of Dreams To End',
    art: 'dreams.png',
    bandcamp:
      'https://iamreeder.bandcamp.com/album/it-is-the-nature-of-dreams-to-end-anniversary-remaster',
  },
  {
    id: 'wks',
    name: 'West Key South',
    art: 'quay.png',
    bandcamp: 'https://iamreeder.bandcamp.com/album/west-key-south',
  },
]
