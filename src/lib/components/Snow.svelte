<script>
    import { onMount } from "svelte";

    const tile = 600;
    const fps = 30;
    const layers = [
        { count: 11, opacity: 0.2, speed: 30, sway: 20 },
        { count: 11, opacity: 0.4, speed: 60, sway: -15 },
    ];

    let backgrounds = $state([]);

    const random = (min, max) => min + Math.random() * (max - min);

    function makeTile({ count, opacity }) {
        let circles = "";
        for (let i = 0; i < count; i++) {
            const r = random(0.5, 2.5);
            circles += `<circle cx="${random(r, tile - r).toFixed(1)}" cy="${random(r, tile - r).toFixed(1)}" r="${r.toFixed(1)}"/>`;
        }
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${tile}" height="${tile}" fill="white" fill-opacity="${opacity}">${circles}</svg>`;
        return `url('data:image/svg+xml,${encodeURIComponent(svg).replaceAll("'", "%27")}')`;
    }

    onMount(() => {
        backgrounds = layers.map(makeTile);
    });
</script>

<div class="fixed inset-0 overflow-hidden pointer-events-none z-[9998]" aria-hidden="true">
    {#each backgrounds as background, i}
        {@const { speed, sway } = layers[i]}
        <div
            class="flakes"
            style:background-image={background}
            style:--tile="{tile}px"
            style:--sway="{sway}px"
            style:--duration="{tile / speed}s"
            style:--steps={(tile / speed / 4) * fps}
        ></div>
    {/each}
</div>

<style>
    .flakes {
        position: absolute;
        inset: calc(-1 * var(--tile)) -30px 0;
        will-change: transform;
        animation: fall var(--duration) steps(var(--steps)) infinite;
    }

    @keyframes fall {
        0% {
            transform: translate3d(0, 0, 0);
        }
        25% {
            transform: translate3d(var(--sway), calc(var(--tile) * 0.25), 0);
        }
        50% {
            transform: translate3d(0, calc(var(--tile) * 0.5), 0);
        }
        75% {
            transform: translate3d(calc(-1 * var(--sway)), calc(var(--tile) * 0.75), 0);
        }
        100% {
            transform: translate3d(0, var(--tile), 0);
        }
    }
</style>
