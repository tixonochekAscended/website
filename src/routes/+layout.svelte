<script>
    let { children, data } = $props();

    import { fly, fade } from "svelte/transition";
    import icon from "$lib/assets/favicon.jpg";
    import icon_xmas from "$lib/assets/favicon_xmas.jpg";
    import banner from "$lib/assets/tixonochek_banner.png";
    import Background from "$lib/components/Background.svelte";
    import NavBar from "$lib/components/NavBar.svelte";
    import Snow from "$lib/components/Snow.svelte";
    import { settings } from "$lib/settings.svelte.js";
    import Footer from "$lib/components/Footer.svelte";
</script>

<svelte:head>
    <!-- SEO vvv -->

    <!-- Primary HTML Meta Tags -->
    <meta
        name="description"
        content="Portfolio of tixonochek, a passionate developer and hardworking student who builds open-source software and creates custom programming languages."
    />
    <link rel="canonical" href="https://tixonochek.dev/" />
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content="#add8e6" />
    <meta name="google-site-verification" content="AK8VFDKnTPRjuKnNubbJ0snrttUwUR47Y8yoEqeER1M" />

    <!-- Open Graph / Facebook / Discord / Telegram Previews -->
    <meta property="og:site_name" content="tixonochek" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://tixonochek.dev/" />
    <meta property="og:title" content="tixonochek — Passionate Developer & Hardworking Student" />
    <meta property="og:description" content="Explore my portfolio, get to know my story and get in touch with me." />
    <meta property="og:image" content="https://tixonochek.dev{banner}" />

    <!-- X (Twitter) Card Previews -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="https://tixonochek.dev/" />
    <meta name="twitter:title" content="tixonochek — Passionate Developer & Hardworking Student" />
    <meta name="twitter:description" content="Explore my portfolio, get to know my story and get in touch with me." />
    <meta name="twitter:image" content="https://tixonochek.dev{banner}" />

    <!-- SEO ^^^ -->

    <link rel="icon" href={settings.winter ? icon_xmas : icon} />

    {#if settings.winter}
        <style type="text/tailwindcss">
            @theme {
                --color-tYELLOW: #b1edb4;
                --color-tYELLOW-light: #ecfccb;
                --color-tBLUE: #ef9797;
                --color-tBLUE-muted: #100a0e;
                --color-tBLUE-mutish: #1c1114;
                --color-tBLUE-light: #f99d9d;
            }
        </style>
    {:else}
        <style type="text/tailwindcss">
            @theme {
                --color-tYELLOW: #f5deb3;
                --color-tYELLOW-light: #fef3c7;
                --color-tBLUE: #add8e6;
                --color-tBLUE-muted: #0d0f14;
                --color-tBLUE-mutish: #161a1e;
                --color-tBLUE-light: #cfeff9;
            }
        </style>
    {/if}

    <style>
        html[data-reduced-motion] *,
        html[data-reduced-motion] *::before,
        html[data-reduced-motion] *::after {
            transition: none !important;
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
        }
    </style>
</svelte:head>

<Background />

{#if settings.winter && !settings.reducedMotion}
    <Snow />
{/if}

<div class="flex flex-col min-h-screen">
    <div class="text-2xl">
        <NavBar />
    </div>

    <main class="flex-grow">
        {#key data.pathname}
            <div
                class="p-3 lg:p-7 mt-26 text-stone-300 max-w-[1300px] mx-auto"
                in:fly={{ y: 20, duration: settings.reducedMotion ? 0 : 300, delay: settings.reducedMotion ? 0 : 150 }}
                out:fade={{ duration: settings.reducedMotion ? 0 : 150 }}
            >
                {@render children?.()}
            </div>
        {/key}
    </main>

    <Footer />
</div>
