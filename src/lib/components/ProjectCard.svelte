<script>
    import Icon from "./Icon.svelte";

    let {
        name = "Placeholder N.",
        img,
        description = "Placeholder D.",
        href = "/",
        projIcons = [],
    } = $props();

    let linkLabel = $derived(href.includes("github.com") ? "GitHub" : href.includes("discord.gg") ? "Discord" : "Visit");
</script>

<article class="flex gap-4 lg:gap-6 py-6">
    <div class="shrink-0 w-16 h-16 lg:w-28 lg:h-28">
        {#if img}
            <img class="w-full h-full object-contain rounded-lg" src={img} alt="" />
        {/if}
    </div>

    <div class="flex-1 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h3 class="text-2xl font-bold">
                <a class="text-tYELLOW hover:text-tYELLOW-light hover:underline" {href}>{name}</a>
            </h3>

            <div class="text-tBLUE">
                {#each projIcons as icon}
                    <Icon name={icon} width="6" color="tBLUE" />
                {/each}
            </div>
        </div>

        <p class="text-lg mt-1">{description}</p>

        <a class="inline-block text-base mt-2 text-tBLUE hover:text-tBLUE-light hover:underline" {href}>
            {linkLabel} →
        </a>
    </div>
</article>
