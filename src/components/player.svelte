<script lang="ts">
  import { onMount } from 'svelte'

  // Store for data from the API route
  let songData = $state.raw<PlayingSong>()
  // The autoplay attribute of the audio element is only activated once the play
  // toggle has been activated for the first time, avoiding the site autoplaying
  // music when first loaded.
  let autoplay = $state(false)

  // Bound to audio element properties below
  let audioElement: HTMLAudioElement | undefined = $state()
  let paused = $state(true)
  let duration = $state(0)
  let currentTime = $state(0)

  let progress = $derived((currentTime / duration) * 100)
  let durationTimestamp = $derived(secondsToTimestamp(duration))
  let currentTimestamp = $derived(secondsToTimestamp(currentTime))

  const API_PATH = '/api/get-next-song/'

  async function getNextSong() {
    const apiRes = await fetch(
      `${API_PATH}${songData?.currentIndex !== undefined ? `?current-index=${songData.currentIndex}` : ''}`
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
    // If this is the first time the toggle is activated, switch on autoplay.
    if (!autoplay) {
      autoplay = true
    }
  }

  function secondsToTimestamp(total: number): string {
    if (isNaN(total)) return '...'
    const mins = Math.floor(total / 60)
    const seconds = Math.floor(total % 60)
    return `${mins}:${seconds < 10 ? `0${seconds}` : seconds}`
  }

  onMount(async () => await getNextSong())
</script>

<section class="player flow" style="--flow-spacing: var(--space-s);">
  {#if songData !== undefined}
    <audio
      src={songData.audio}
      onended={audioOnEndedHandler}
      bind:this={audioElement}
      bind:paused
      bind:currentTime
      bind:duration
      volume={0.9}
      {autoplay}
    ></audio>

    <button
      type="button"
      class={['player__toggle', { paused }]}
      onclick={togglePlayOnClickHandler}
    >
      <span class="visually-hidden">
        {#if paused}
          Play
        {:else}
          Pause
        {/if}
      </span>
      <img src={songData.art} alt="" />
      <div class="overlay">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path
            fill-rule="evenodd"
            d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
    </button>

    <div class="player__title">
      <span>{songData.album}</span>
      <h2>
        {songData.name}
      </h2>
    </div>
    <div class="player__progress">
      <div class="bar" style={`--percent: ${progress}%;`}></div>
      <div class="time">{currentTimestamp} / {durationTimestamp}</div>
    </div>

    <div class="player__misc repel">
      <a href={songData.bandcamp}>Buy On Bandcamp</a>
      <p>{songData.note}</p>
    </div>
  {:else}
    <span>Loading...</span>
  {/if}
</section>
