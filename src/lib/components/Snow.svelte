<script>
    import { onMount } from "svelte";

    const flakeCount = 150;
    const minSpeed = 0.5;
    const maxSpeed = 1.5;
    const TAU = Math.PI * 2;

    let canvas;

    onMount(() => {
        const ctx = canvas.getContext("2d");
        let w = window.innerWidth;
        let h = window.innerHeight;
        let frame;
        let last = 0;

        // Flakes are grouped by opacity once, not filtered every frame.
        // Tier 0 flakes were never drawn, so they aren't created.
        const dim = [];
        const bright = [];
        for (let i = 0; i < flakeCount; i++) {
            const tier = Math.floor((Math.random() * 0.4 + 0.1) * 5);
            if (tier === 0) continue;
            (tier === 1 ? dim : bright).push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 2 + 0.5,
                speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
                offset: Math.random() * TAU,
            });
        }
        const layers = [
            { color: "rgba(255, 255, 255, 0.2)", flakes: dim },
            { color: "rgba(255, 255, 255, 0.4)", flakes: bright },
        ];

        const loop = (now) => {
            // Elapsed time in 60 Hz frames, capped to avoid jumps after a stall
            const step = last ? Math.min((now - last) * 0.06, 3) : 1;
            last = now;
            ctx.clearRect(0, 0, w, h);

            for (const { color, flakes } of layers) {
                ctx.fillStyle = color;
                ctx.beginPath();
                for (let i = 0; i < flakes.length; i++) {
                    const f = flakes[i];
                    ctx.moveTo(f.x + f.r, f.y);
                    ctx.arc(f.x, f.y, f.r, 0, TAU);

                    // Move after adding to the path, ready for the next frame
                    f.y += f.speed * step;
                    f.x += Math.sin(f.offset) * 0.3 * step;
                    f.offset += 0.01 * step;

                    if (f.y > h + 10) {
                        f.y = -10;
                        f.x = Math.random() * w;
                    }
                    if (f.x > w + 10) f.x = -5;
                    else if (f.x < -10) f.x = w + 5;
                }
                ctx.fill();
            }

            frame = requestAnimationFrame(loop);
        };

        const resize = () => {
            const oldW = w;
            const oldH = h;
            const dpr = window.devicePixelRatio || 1;
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            // Stretch existing flakes to the new size instead of regenerating them
            const scaleX = oldW ? w / oldW : 1;
            const scaleY = oldH ? h / oldH : 1;
            for (const { flakes } of layers) {
                for (const f of flakes) {
                    f.x *= scaleX;
                    f.y *= scaleY;
                }
            }
        };

        window.addEventListener("resize", resize);
        resize();
        frame = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", resize);
        };
    });
</script>

<canvas bind:this={canvas} class="fixed inset-0 pointer-events-none z-[9998]"></canvas>
