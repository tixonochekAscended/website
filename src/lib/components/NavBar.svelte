<script>
    import { config } from "$lib/config";
    import { settings, loadSettings, nextFont, toggleWinter } from "$lib/settings.svelte.js";
    import { afterNavigate } from "$app/navigation";
    import { onMount } from "svelte";
    import icon from "$lib/assets/favicon.jpg";
    import icon_xmas from "$lib/assets/favicon_xmas.jpg";

    let isOpen = $state(false);
    let isBlurred = $state(false);
    let showFontName = $state(false);
    let fontNameTimer;

    let fontName = $derived(config.fonts[settings.fontIndex].name);

    function flipOpen() {
        isOpen = !isOpen;
    }

    function cycleFont() {
        nextFont();
        showFontName = true;
        clearTimeout(fontNameTimer);
        fontNameTimer = setTimeout(() => (showFontName = false), 1500);
    }

    function blurOnScroll() {
        isBlurred = window.scrollY > 0;
    }

    afterNavigate(() => {
        isOpen = false;
    });

    onMount(() => {
        loadSettings();
        blurOnScroll();
        window.addEventListener("scroll", blurOnScroll);

        return () => {
            window.removeEventListener("scroll", blurOnScroll);
            clearTimeout(fontNameTimer);
        };
    });
</script>

{#snippet snowflake()}
    <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g transform={settings.winter ? "translate(2 2)" : ""}>
            {#each [0, 60, 120, 180, 240, 300] as angle}
                <path d="M10 10V2M7.5 3L10 5l2.5-2" transform="rotate({angle} 10 10)" />
            {/each}
        </g>
        {#if !settings.winter}
            <path d="M17 17l5 5M22 17l-5 5" stroke-width="2.5" />
        {/if}
    </svg>
{/snippet}

<nav
    class="z-1000 h-22.5 [&_a]:underline [&_a]:hover:text-tYELLOW-light [&_a]:active:text-tYELLOW-light [&_a]:transition [&_a]:duration-150 fixed top-0 left-0 w-full m-2 lg:m-4 text-tYELLOW"
>
    <div class="flex justify-between lg:justify-center items-center space-x-12 h-full w-full">
        <a class="h-full lg:absolute lg:left-0 p-3 lg:p-2" href="/">
            <img src={settings.winter ? icon_xmas : icon} alt="(Logo)" class="h-full rounded-3xl" />
        </a>

        {#each config.navItems as navItem}
            <a class="hidden lg:flex" href={navItem.href}>{navItem.name}</a>
        {/each}

        <div class="flex items-center gap-3 pr-6 lg:pr-0 lg:absolute lg:right-10">
            {#if config.winterTheme}
                <button
                    onclick={toggleWinter}
                    aria-pressed={settings.winter}
                    aria-label="Winter theme"
                    title="Winter theme"
                    class="size-11 flex items-center justify-center rounded-xl border cursor-pointer hover:text-tYELLOW-light hover:border-tYELLOW-light active:text-tYELLOW-light transition duration-150 {settings.winter
                        ? 'border-tYELLOW bg-tYELLOW/15 hover:bg-tYELLOW-light/15'
                        : 'border-tYELLOW/30'}"
                >
                    {@render snowflake()}
                </button>
            {/if}

            <button
                onclick={cycleFont}
                aria-label="Change font, current: {fontName}"
                title="Change font"
                class="relative size-11 flex items-center justify-center rounded-xl border border-tYELLOW/30 cursor-pointer hover:text-tYELLOW-light hover:border-tYELLOW-light active:text-tYELLOW-light transition duration-150"
            >
                Aa
                {#if showFontName}
                    <span class="absolute top-full right-0 mt-2 whitespace-nowrap text-sm">{fontName}</span>
                {/if}
            </button>

            <button
                onclick={flipOpen}
                aria-label="Menu"
                style="font-family: sans-serif;"
                class="lg:hidden size-11 flex items-center justify-center text-5xl cursor-pointer hover:text-tYELLOW-light active:text-tYELLOW-light transition duration-300 ease-in-out rotate-{isOpen
                    ? '360'
                    : '0'}"
            >
                ☰
            </button>
        </div>
    </div>

    <div
        class="fixed bottom-0 left-0 flex flex-col w-full items-center space-y-8 pb-5 pt-5 border-t-1 {settings.winter
            ? 'border-zinc-800 bg-zinc-950'
            : 'border-gray-800 bg-gray-950'} justify-center lg:hidden translate-y-{isOpen
            ? '0'
            : 'full'} transition duration-300 ease-in-out"
    >
        {#each config.navItems as navItem}
            <a onclick={() => (isOpen = false)} href={navItem.href}>
                {navItem.name}
            </a>
        {/each}
    </div>

    <div
        class="{settings.winter
            ? 'border-zinc-800'
            : 'border-tBLUE/20'} w-full fixed top-0 left-0 h-26 lg:h-30 -z-5 backdrop-blur-{isBlurred
            ? `xs ${settings.winter ? 'bg-zinc-950/60' : 'bg-gray-950/60'} border-b-1`
            : '0'} transition duration-400"
    ></div>
</nav>
