<script lang="ts">
  let songData = $state<PlayingSong>()
  let audioElement: HTMLAudioElement | undefined = $state()
  let paused = $state(true)
  let firstPlay = $state(true)

  let duration = $state(0)
  let currentTime = $state(0)

  let durationTimestamp = $derived(secondsToTimestamp(duration))
  let currentTimestamp = $derived(secondsToTimestamp(currentTime))

  const API_PATH = '/api/get-next-song/'

  async function getNextSong() {
    const apiRes = await fetch(
      `${API_PATH}${songData?.currentIndex ? `?current-index=${songData.currentIndex}` : ''}`
    )
    if (!apiRes.ok) return
    songData = await apiRes.json()
    audioElement?.load()
  }

  async function audioOnEndedHandler(
    event: Event & {
      currentTarget: EventTarget & HTMLAudioElement
    }
  ) {
    event.preventDefault()
    await getNextSong()
  }

  async function togglePlayOnClickHandler() {
    paused = !paused
    if (firstPlay) {
      firstPlay = false
    }
  }

  function secondsToTimestamp(total: number): string {
    if (isNaN(total)) return '...'
    const mins = Math.floor(total / 60)
    const seconds = Math.floor(total % 60)
    return `${mins}:${seconds < 10 ? `0${seconds}` : seconds}`
  }

  getNextSong()
</script>

{#if songData !== undefined}
  <audio
    src={songData.audio}
    onended={audioOnEndedHandler}
    bind:this={audioElement}
    bind:paused
    bind:currentTime
    bind:duration
    volume={0.8}
    autoplay={!firstPlay}
  ></audio>
  <button
    type="button"
    class={['player__toggle', { paused }]}
    onclick={togglePlayOnClickHandler}
  >
    <img src={songData.art} alt="" width={512} />
    <div class="overlay"></div>
  </button>
  <span>{songData.note}</span>
  <a href={songData.bandcamp}>Buy My Stuff</a>
  <span style="font-variant-numeric: tabular-nums;">
    {currentTimestamp} / {durationTimestamp}
  </span>
  <span>{firstPlay}</span>
{:else}
  <span>Loading...</span>
{/if}
