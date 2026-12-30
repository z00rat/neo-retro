<script lang="ts">
  import ArrowLeft from '@lucide/svelte/icons/arrow-left';

  let { message = 'System Failure' }: { message?: string } = $props();
</script>

<div class="bg-black relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
  <!-- SMPTE Content Background -->
  <div class="inset-0 absolute z-0 flex size-full flex-col">
    <div class="flex h-[84%] w-full">
      <div class="bg-white flex-1"></div>
      <div class="bg-yellow flex-1"></div>
      <div class="bg-cyan flex-1"></div>
      <div class="bg-green flex-1"></div>
      <div class="bg-magenta flex-1"></div>
      <div class="bg-red flex-1"></div>
      <div class="bg-blue flex-1"></div>
    </div>

    <div class="flex h-[8%] w-full">
      <div class="bg-blue flex-1"></div>
      <div class="bg-black flex-1"></div>
      <div class="bg-magenta flex-1"></div>
      <div class="bg-black flex-1"></div>
      <div class="bg-cyan flex-1"></div>
      <div class="bg-black flex-1"></div>
      <div class="bg-white flex-1"></div>
    </div>

    <div class="flex h-[8%] w-full">
      <div class="bg-bright-black w-1/6"></div>
      <div class="bg-black w-1/6"></div>
      <div class="bg-white w-1/6"></div>
      <div class="bg-bright-black w-1/6"></div>
      <div class="bg-bright-white w-1/6"></div>
      <div class="bg-black w-1/6"></div>
    </div>
  </div>

  <div class="px-4 relative z-20 flex w-full flex-col items-center justify-center">
    <button
      onclick={() => history.back()}
      class="group rounded neoretro-focus bg-black neoretro-border p-4 md:p-6 flex max-w-[95vw] cursor-pointer appearance-none flex-col items-center justify-center border-none font-[inherit]"
    >
      <span
        class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-mono text-on-black mb-0 tracking-wide block truncate text-center leading-none uppercase"
      >
        <span class="inline-block group-hover:hidden group-focus-visible:hidden">{message}</span>
        <ArrowLeft class="size-16 hidden align-middle group-hover:inline-block group-focus-visible:inline-block" />
      </span>
      <span class="sr-only">Go back</span>
    </button>
  </div>
</div>
