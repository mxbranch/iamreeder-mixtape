export const prerender = false

export async function GET() {
  return new Response(
    JSON.stringify({
      metadata: {
        title: 'Austin On Austen',
        album: 'Waypoint Radio',
      },
      files: {
        audio: 'https://infinite-reeder-machine.b-cdn.net/austinOnAusten.mp3',
        art: '',
      },
    })
  )
}
