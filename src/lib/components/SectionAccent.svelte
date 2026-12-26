<script>
    import { settings } from "$lib/settings.svelte.js";
</script>

<!-- svelte-ignore element_invalid_self_closing_tag -->
<div
    style="
width: 80px;
height: 4px;
background: {settings.winter
        ? 'linear-gradient(90deg, #ed7b7b,transparent)'
        : 'linear-gradient(90deg, #add8e6,transparent)'};
margin-top: 5px;
border-radius: 2px;
"
/>
