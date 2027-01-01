<script>
    import { settings, toggleReducedMotion } from "$lib/settings.svelte.js";
</script>

<footer
    class="z-25 mt-auto w-full flex justify-between items-center gap-3 px-4 sm:px-6 lg:px-8 py-2 border-t-1 border-tBLUE/20 bg-tBLUE-muted text-tBLUE text-base sm:text-lg"
>
    <span>© 2027 tixonochek</span>

    <button
        onclick={toggleReducedMotion}
        title={settings.reducedMotion ? "Turn animations on" : "Turn animations off"}
        class="h-11 px-3 shrink-0 whitespace-nowrap rounded-xl border cursor-pointer text-tYELLOW hover:text-tYELLOW-light hover:border-tYELLOW-light active:text-tYELLOW-light transition duration-150 {settings.reducedMotion
            ? 'border-tYELLOW bg-tYELLOW/15 hover:bg-tYELLOW-light/15'
            : 'border-tYELLOW/30'}"
    >
        Motion: {settings.reducedMotion ? "off" : "on"}
    </button>
</footer>
