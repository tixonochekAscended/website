<script>
    import { onMount } from "svelte";
    import { config } from "$lib/config";

    let {
        trailLength = 10,
        size = 12,
        spacing = 0.15
    } = $props();

    let canvas;
    let ctx;
    let w, h;
    let cursor = { x: -100, y: -100 };
    let trail = [];
    let animationFrameId;

    function handleMouseMove(event) {
        cursor = { x: event.clientX, y: event.clientY };
    }

    onMount(() => {
        ctx = canvas.getContext("2d");
        const dpr = window.devicePixelRatio || 1;

        const resize = () => {
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.scale(dpr, dpr);
        };

        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", handleMouseMove);
        resize();

        trail = Array.from({ length: trailLength }, () => ({ x: cursor.x, y: cursor.y }));

        const animate = () => {
            ctx.clearRect(0, 0, w, h);

            let prev = cursor;
            for (let i = 0; i < trail.length; i++) {
                const point = trail[i];
                point.x += (prev.x - point.x) * spacing;
                point.y += (prev.y - point.y) * spacing;
                prev = { x: point.x, y: point.y };

                const alpha = ((i + 1) / trailLength) * 0.1;
                const rgb = config.winterTheme ? "237, 123, 123" : "173, 216, 230";

                ctx.beginPath();
                ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
                ctx.arc(point.x, point.y, size / 2, 0, Math.PI * 2);
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    });
</script>

<!-- svelte-ignore element_invalid_self_closing_tag -->
<canvas bind:this={canvas} class="fixed inset-0 pointer-events-none z-[9999]" />
