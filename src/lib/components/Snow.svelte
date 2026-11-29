<script>
    import { onMount } from "svelte";

    let canvas;
    let ctx;
    let flakes = [];
    let w, h;
    let animationFrameId;
    let isVisible = true;

    const flakeCount = 150;
    const minSpeed = 0.5;
    const maxSpeed = 1.5;

    function initFlakes() {
        flakes = Array.from({ length: flakeCount }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 2 + 0.5,
            speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
            offset: Math.random() * Math.PI * 2,
            opacityTier: Math.floor((Math.random() * 0.4 + 0.1) * 5) / 5,
        }));
    }

    function draw() {
        if (!ctx) return;
        ctx.clearRect(0, 0, w, h);

        const opacityLevels = [0.1, 0.2, 0.3, 0.4, 0.5];

        for (const alpha of opacityLevels) {
            ctx.beginPath();
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;

            for (let f of flakes) {
                if (Math.abs(f.opacityTier - alpha) < 0.05) {
                    ctx.moveTo(f.x + f.r, f.y);
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                }
            }
            ctx.fill();
        }

        update();
    }

    function update() {
        for (let f of flakes) {
            f.y += f.speed;
            f.x += Math.sin(f.offset) * 0.3;
            f.offset += 0.01;

            if (f.y > h + 10) {
                f.y = -10;
                f.x = Math.random() * w;
            }
            if (f.x > w + 10) f.x = -5;
            if (f.x < -10) f.x = w + 5;
        }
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
            initFlakes();
        };

        window.addEventListener("resize", resize);
        resize();

        const loop = () => {
            if (isVisible) {
                draw();
            }
            animationFrameId = requestAnimationFrame(loop);
        };
        loop();

        const handleVisibilityChange = () => {
            isVisible = !document.hidden;
        };
        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", resize);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    });
</script>

<!-- svelte-ignore element_invalid_self_closing_tag -->
<canvas bind:this={canvas} class="fixed inset-0 pointer-events-none z-[9998]" />
