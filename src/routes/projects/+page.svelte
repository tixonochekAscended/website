<script>
    import { projs, categories } from "$lib/projects";
    import ProjectCard from "$lib/components/ProjectCard.svelte";
    import { settings } from "$lib/settings.svelte.js";
    import icon from "$lib/assets/favicon.jpg";
    import icon_xmas from "$lib/assets/favicon_xmas.jpg";

    const filters = [{ id: "all", label: "All" }, ...categories];
    const count = (id) => projs.filter((v) => id === "all" || v.category === id).length;

    let search = $state("");
    let filter = $state("all");
    let projects = $derived(
        projs.filter(
            (v) =>
                (filter === "all" || v.category === filter) && v.name.toLowerCase().includes(search.toLowerCase()),
        ),
    );
</script>

<svelte:head>
    <title>Projects – @tixonochek's</title>
</svelte:head>

<div class="max-w-[921px] mx-auto flex flex-col items-center space-y-4">
    <input
        bind:value={search}
        class="font-semibold focus:outline-none lg:w-2/3 w-full text-xl border-1 border-tBLUE/20 bg-tBLUE-muted rounded-xl p-3 text-tYELLOW transition ease-in-out duration-300 hover:border-tBLUE/40 hover:bg-tBLUE-mutish"
        type="text"
        placeholder="🔎 Search projects..."
    />

    <div class="flex flex-wrap justify-center gap-2">
        {#each filters as { id, label }}
            <button
                class="cursor-pointer text-lg border-1 rounded-full px-4 py-1 transition ease-in-out duration-300 hover:border-tBLUE {filter ===
                id
                    ? 'bg-tBLUE text-black border-tBLUE font-semibold'
                    : 'border-tBLUE/30 text-tBLUE'}"
                aria-pressed={filter === id}
                onclick={() => (filter = id)}
            >
                {label} ({count(id)})
            </button>
        {/each}
    </div>

    <p class="text-base text-center text-stone-400">
        The icons describe technologies which I used to build each and every project.
        The "AI" icon means that the vast majority of the project's codebase was written or designed by a hallucinating calculator.
    </p>

    <p class="italic">Showing {projects.length} {projects.length === 1 ? "project" : "projects"}</p>

    <div class="w-full divide-y divide-tBLUE/20">
        {#each projects as proj (proj.name)}
            <ProjectCard
                href={proj.url}
                name={proj.name}
                description={proj.description}
                img={proj.img === "favicon" ? (settings.winter ? icon_xmas : icon) : proj.img}
                projIcons={proj.icons}
            />
        {/each}
    </div>
</div>
