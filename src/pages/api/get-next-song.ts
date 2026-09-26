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
    audio: 'vision-1.ogg',
    name: 'Preamble',
    album: 'vision',
    note: 'The band prepares.',
  },
  {
    audio: 'vision-4.ogg',
    name: 'The Quiet Before',
    album: 'vision',
    note: 'The inevitable approaches.',
  },
  {
    audio: 'defence-2.ogg',
    name: 'Hall Of Celestial Mappings',
    album: 'defence',
    note: 'Maybe here I will find a map out of this place.',
  },
  {
    audio: 'quiet-6.ogg',
    name: 'Virðing',
    album: 'quiet',
    note: 'To those who inspire me.',
  },
  {
    audio: 'aff-6.ogg',
    name: 'Resting Rhythm (Single Version)',
    album: 'affirmations',
    note: 'The ship flies through the nebula, and the people inside live their lives.',
  },
  {
    audio: 'quiet-7.ogg',
    name: 'Quiet',
    album: 'quiet',
    note: 'A quiet place is dangerous.',
  },
  {
    audio: 'fn2-6.ogg',
    name: 'XIV',
    album: 'fn2',
    note: 'A radio, lost in the fields.',
  },
  {
    audio: 'aff-2.ogg',
    name: 'Affirmations',
    album: 'affirmations',
    note: 'Hope is a tool, and we can learn to wield it.',
  },
  {
    audio: 'live-1.ogg',
    name: 'Fanfare / Time',
    album: 'live',
    note: 'The opening number.',
  },
  {
    audio: 'vision-5.ogg',
    name: 'The End Of All Things',
    album: 'vision',
    note: 'The skies are red.',
  },
  {
    audio: 'live-4.ogg',
    name: 'Hedwig',
    album: 'live',
    note: 'Finding yourself after so many years.',
  },
  {
    audio: 'fn-2.ogg',
    name: "II (Hedwig's Theme)",
    album: 'fn',
    note: 'Finding yourself after so many years.',
  },
  {
    audio: 'fn-3.ogg',
    name: 'III',
    album: 'fn',
    note: 'A transmission from another world.',
  },
  {
    audio: 'defence-7.ogg',
    name: 'Ashes On The Air',
    album: 'defence',
    note: "It's done, you did it.",
  },
  {
    audio: 'fn4-6.ogg',
    name: 'XXVIII',
    album: 'fn4',
    note: 'Meditation on a summer morning.',
  },
  {
    audio: 'fn4-4.ogg',
    name: 'XXVI [Flower Mage]',
    album: 'fn4',
    note: "Monarda! She's doing spells again!",
  },
  {
    audio: 'fn2-7.ogg',
    name: 'XV [Sun]',
    album: 'fn2',
    note: 'I fear not the dark.',
  },
  {
    audio: 'fn2-4.ogg',
    name: 'XII',
    album: 'fn2',
    note: 'A small boat, bobbing on the lake.',
  },
  {
    audio: 'defence-11.ogg',
    name: 'Hedwig',
    album: 'defence',
    note: 'Finding yourself after so many years.',
  },
  {
    audio: 'defence-1.ogg',
    name: 'The Archivist',
    album: 'defence',
    note: 'Another morning amidst the stacks.',
  },
  {
    audio: 'defence-5.ogg',
    name: "In Which Case It Won't Be",
    album: 'defence',
    note: 'A solitary moment.',
  },
  {
    audio: 'defence-6.ogg',
    name: 'Walk Through Dust',
    album: 'defence',
    note: 'The aftermath.',
  },
  {
    audio: 'live-7.ogg',
    name: 'Owl Waltz (Bonus)',
    album: 'live',
    note: 'Hoo-hoo!',
  },
  {
    audio: 'fn-5.ogg',
    name: 'V (Summer Storm)',
    album: 'fn',
    note: 'A break from the heat.',
  },
  {
    audio: 'aff-5.ogg',
    name: 'The Horizon Goes On Without You (Piano Version)',
    album: 'affirmations',
    note: 'And will go on without us all.',
  },
  {
    audio: 'quiet-1.ogg',
    name: 'Fanfare',
    album: 'quiet',
    note: 'All arise for the proceedings.',
  },
  {
    audio: 'fn2-5.ogg',
    name: 'XIII',
    album: 'fn2',
    note: 'Though night will come soon, little one,',
  },
  {
    audio: 'vision-6.ogg',
    name: 'Aftermath',
    album: 'vision',
    note: 'The dream ends, and the archivist awakens.',
  },
  {
    audio: 'quiet-5.ogg',
    name: 'Owl Waltz',
    album: 'quiet',
    note: 'Hoo-hoo!!',
  },
  {
    audio: 'defence-3.ogg',
    name: 'Finding; Being Found',
    album: 'defence',
    note: "What is alive, and what isn't? and what should we do about it?",
  },
  {
    audio: 'quiet-3.ogg',
    name: 'Ruins',
    album: 'quiet',
    note: 'There used to be life in this place. Guess there still is, hah!',
  },
  {
    audio: 'quiet-2.ogg',
    name: 'Awaken',
    album: 'quiet',
    note: "We wake up on a hill we don't recognise, and keep walking.",
  },
  {
    audio: 'aff-3.ogg',
    name: 'Resting Rhythm',
    album: 'affirmations',
    note: 'The ship flies through the nebula, and the people inside live their lives.',
  },
  {
    audio: 'defence-4.ogg',
    name: 'The Arbour',
    album: 'defence',
    note: 'Who planted this in here?',
  },
  {
    audio: 'aff-1.ogg',
    name: 'Breaker Hymnal',
    album: 'affirmations',
    note: 'Bathing in the light of the sun.',
  },
  {
    audio: 'fn4-8.ogg',
    name: 'XXX [Afternoons]',
    album: 'fn4',
    note: 'I love you.',
  },
  {
    audio: 'aff-4.ogg',
    name: 'Soft Light Bloom',
    album: 'affirmations',
    note: 'The sunlight through the leaves.',
  },
  {
    audio: 'vmm-1.ogg',
    name: 'Vesper',
    album: 'vmm',
    note: 'Only one of them.',
  },
  {
    audio: 'defence-8.ogg',
    name: 'In Past And Present Tense',
    album: 'defence',
    note: 'I knew you then, but do I know you now?',
  },
  {
    audio: 'vision-3.ogg',
    name: 'The Words On The Page',
    album: 'vision',
    note: 'A journal left at the feet of the owl.',
  },
  {
    audio: 'fn4-2.ogg',
    name: 'XXIV',
    album: 'fn4',
    note: 'Casting a spell in the early morning light.',
  },
  {
    name: 'XXIII [Invocation]',
    album: 'fn4',
    note: 'An invocation of the binding tone.',
    audio: 'fn4-1.ogg',
  },
  {
    audio: 'fn4-6.ogg',
    name: 'XXVII',
    album: 'fn4',
    note: 'The light in your eyes.',
  },
  {
    audio: 'fn-6.ogg',
    name: 'VI',
    album: 'fn',
    note: "aka Watchmaker's Daughter",
  },
  {
    audio: 'live-2.ogg',
    name: "Watchmaker's Daughter",
    album: 'live',
    note: 'Tick, tick, tick.',
  },
  {
    audio: 'defence-10.ogg',
    name: 'The Remains',
    album: 'defence',
    note: "All that's left at the end of the road.",
  },
  {
    audio: 'live-5.ogg',
    name: 'Julia',
    album: 'live',
    note: 'That one song.',
  },
  {
    audio: 'fn4-5.ogg',
    name: 'XXV',
    album: 'fn4',
    note: 'Be still. The visions will show you home.',
  },
  {
    audio: 'fn2-1.ogg',
    name: 'IX',
    album: 'fn2',
    note: 'The path ahead, the sword at my side.',
  },
  {
    audio: 'fn-7.ogg',
    name: 'IV(b)',
    album: 'fn',
    note: 'The entrance to a new forest.',
  },
  {
    audio: 'vision-2.ogg',
    name: 'The Way Things Were',
    album: 'vision',
    note: 'A gathering on the day of endings.',
  },
  {
    audio: 'land.ogg',
    name: 'The Land We Walk On',
    album: 'land',
    note: "The problem with being material is, it's material.",
  },
  {
    audio: 'quiet-4.ogg',
    name: 'Forest',
    album: 'quiet',
    note: "Quickly - we mustn't let them see us.",
  },
  {
    name: 'XXIX [Sunstruck]',
    album: 'fn4',
    note: 'In the flower fields of Loren, an untold tale rests.',
    audio: 'fn4-7.ogg',
  },
  {
    audio: 'live-6.ogg',
    name: 'Relic / XV [Sun]',
    album: 'live',
    note: 'Back on the beach.',
  },
  {
    audio: 'live-3.ogg',
    name: 'Archivist Improv',
    album: 'live',
    note: 'Memories: interpreted, and redefined.',
  },
  {
    audio: 'fn-4.ogg',
    name: 'IV',
    album: 'fn',
    note: 'The end of an old forest.',
  },
  {
    audio: 'fn-1.ogg',
    name: 'I',
    album: 'fn',
    note: 'Finding a cabin in the woods.',
  },
  {
    audio: 'fn2-3.ogg',
    name: 'XI [Flower Knight]',
    album: 'fn2',
    note: 'Monarda, your loyalty to the court was never in question.',
  },
  {
    audio: 'defence-9.ogg',
    name: 'Lay Down Arms',
    album: 'defence',
    note: "It's hard to drop the walls you built around yourself.",
  },
  {
    audio: 'fn2-2.ogg',
    name: 'X',
    album: 'fn2',
    note: 'A small town, nestled between misty hills.',
  },
  {
    audio: 'vmm-2.ogg',
    name: 'Midnight, Mass.',
    album: 'vmm',
    note: 'For when the sun goes down.',
  },
  {
    audio: 'fn3-1.ogg',
    name: 'XVI',
    album: 'fn3',
    note: 'Acceptance.',
  },
  {
    audio: 'fn3-2.ogg',
    name: 'XVII',
    album: 'fn3',
    note: 'Newbury.',
  },
  {
    audio: 'fn3-3.ogg',
    name: 'XVIII [Waltz No. Eleven]',
    album: 'fn3',
    note: 'Probably number eleven, I never kept track.',
  },
  {
    audio: 'fn3-4.ogg',
    name: 'XIX',
    album: 'fn3',
    note: 'Stone circles at the border between our realm and theirs.',
  },
  {
    audio: 'fn3-5.ogg',
    name: 'XX [Monument]',
    album: 'fn3',
    note: 'A statue; cold, and stalwart.',
  },
  {
    audio: 'fn3-6.ogg',
    name: 'XXI',
    album: 'fn3',
    note: 'Bargaining.',
  },
  {
    audio: 'fn3-7.ogg',
    name: 'XXII [PN]',
    album: 'fn3',
    note: 'I miss you.',
  },
  {
    audio: 'dream-1.ogg',
    name: 'Time',
    album: 'dreams',
    note: 'For my father.',
  },
  {
    audio: 'dream-2.ogg',
    name: 'Farewell',
    album: 'dreams',
    note: 'The journey begins once again.',
  },
  {
    audio: 'dream-3.ogg',
    name: 'Castle Gate',
    album: 'dreams',
    note: 'Passing through that which has always stood to defend me.',
  },
  {
    audio: 'dream-4.ogg',
    name: 'Solace',
    album: 'dreams',
    note: 'Travelling across these now-forgotten lands.',
  },
  {
    audio: 'dream-5.ogg',
    name: 'Julia',
    album: 'dreams',
    note: 'You lived so much longer than I thought you were going to.',
  },
  {
    audio: 'dream-6.ogg',
    name: 'Owl Temple',
    album: 'dreams',
    note: 'A temple to a long forgotten deity.',
  },
  {
    audio: 'dream-7.ogg',
    name: 'Relic',
    album: 'dreams',
    note: 'A world crashing down around us.',
  },
  {
    audio: 'dream-8.ogg',
    name: 'Unwhere',
    album: 'dreams',
    note: 'The space between the notes.',
  },
  {
    audio: 'dream-9.ogg',
    name: 'Stellar',
    album: 'dreams',
    note: 'For my mother.',
  },
  {
    audio: 'dream-10.ogg',
    name: 'Home',
    album: 'dreams',
    note: 'A world reborn.',
  },
  {
    audio: 'dream-11.ogg',
    name: 'Variation On A Theme For A Friend',
    album: 'dreams',
    note: 'A very old piece.',
  },
  {
    audio: 'wks-1.ogg',
    name: 'West',
    album: 'wks',
    note: 'The keys rising.',
  },
  {
    audio: 'wks-2.ogg',
    name: 'Key',
    album: 'wks',
    note: 'The hammers falling.',
  },
  {
    audio: 'wks-3.ogg',
    name: 'South',
    album: 'wks',
    note: 'The echo receding.',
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
    id: 'quiet',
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
  {
    id: 'land',
    name: 'The Land We Walk On',
    art: 'land.jpg',
    bandcamp: 'https://iamreeder.bandcamp.com/track/the-land-we-walk-on',
  },
]
