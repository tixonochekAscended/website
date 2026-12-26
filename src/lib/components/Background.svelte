<script>
    import { settings } from "$lib/settings.svelte.js";
</script>

<!-- svelte-ignore element_invalid_self_closing_tag -->
<div
    class="-z-1000 scale-125 fixed top-0 bottom-0 left-0 right-0 bg-gradient-to-br {settings.winter
        ? 'from-[#050505]/88 via-[#050509] to-[#040407]'
        : 'from-[#0e0e18]/92 via-[#050509] to-[#040407]'}"
/>
