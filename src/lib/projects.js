const img = Object.entries(import.meta.glob(["$lib/assets/*.{png,PNG,jpg,JPG,svg}"], { eager: true })).reduce(
    (acc, [path, module]) => {
        const fullFilename = path.split("/").pop();
        acc[fullFilename] = module.default;
        return acc;
    },
    {},
);

export const categories = [
    { id: "languages", label: "Languages" },
    { id: "tools", label: "Tools" },
    { id: "web", label: "Web" },
    { id: "other", label: "Other" },
];

export const projs = [
    {
        name: "Reviung41",
        category: "other",
        description:
            "A custom 40% mechanical keyboard that I've soldered and assembled myself. A handcrafted tool which I use every single day.",
        url: "https://github.com/tixonochekAscended/my-reviung41-config",
        img: img["reviung-cutout.png"],
        icons: ["zmk", "git"],
    },

    {
        name: "My Discord Community",
        category: "other",
        description:
            "A Ukrainian Discord community for developers and tech enthusiasts, built and organized by me from the ground up.",
        url: "https://discord.gg/NSK7YJ2R6j",
        img: img["discord.svg"],
        icons: ["discord"],
    },

    {
        name: "oko-lang",
        category: "languages",
        description:
            "An interpreted, non-esoteric programming language. My first time dealing with normal languages :D",
        url: "https://github.com/tixonochekAscended/oko-lang",
        img: img["oko-lang-trimmed.png"],
        icons: ["deno", "ts", "js", "rust", "git"],
    },

    {
        name: "TGlyph (T^)",
        category: "languages",
        description:
            "An esoteric, interpreted programming language. Structured around special execution glyphs and manipulation of virtual registers. This is the first language I ever made.",
        url: "https://github.com/tixonochekAscended/TGlyph",
        img: img["tglyph.png"],
        icons: ["python", "git"],
    },

    {
        name: "TOSTER (T*)",
        category: "languages",
        description: "An esoteric, interpreted programming language. A funny language built to challenge conventional syntax.",
        url: "https://github.com/tixonochekAscended/TOSTER",
        img: img["toster-trimmed.png"],
        icons: ["python", "git"],
    },

    {
        name: "mini-rip",
        category: "languages",
        description:
            'A minimal, interpreted, esoteric programming language. You write programs by using magical sigils leading every line of code.',
        url: "https://github.com/tixonochekAscended/mini-rip",
        img: img["mini-rip-square.png"],
        icons: ["lua", "git"],
    },

    {
        name: "lastivka",
        category: "other",
        description:
            "A feature-rich Discord bot I made for my Discord community with built-in moderation, economy, utilities & much more.",
        url: "https://discord.gg/NSK7YJ2R6j",
        img: img["lastivka.png"],
        icons: ["bun", "ts", "js", "discord", "git"],
    },

    {
        name: "This Website",
        img: "favicon",
        category: "web",
        description:
            "(^_^)/ There you are! As you can see it's my personal website and portfolio, where I share my projects, achievements and tell you my story.",
        url: "https://github.com/tixonochekAscended/website",
        icons: ["node", "ts", "js", "svelte", "tailwind", "netlify", "git"],
    },

    {
        name: "pointix",
        category: "tools",
        description:
            "A Linux tool I use every single day that lets you ditch your mouse and click, drag & scroll with just your keyboard. I made it because similar tools I've seen didn't support Linux and I had my own ideas as well.",
        url: "https://github.com/tixonochekAscended/pointix",
        img: img["scribble.png"],
        icons: ["rust", "ai", "git"],
    },

    {
        name: "symtix",
        category: "tools",
        description:
            'A simple emoji picker I made for myself as a replacement to Rofi & Bemoji. Nothing particularly fascinating.',
        url: "https://github.com/tixonochekAscended/symtix",
        img: img["scribble.png"],
        icons: ["python", "ai", "git"],
    },

    {
        name: "Doable-Proj",
        category: "web",
        description:
            "A simple task manager with Google integration. My first ever SvelteKit project, which I built to practise things like state management.",
        url: "https://doable-proj.vercel.app/",
        img: img["doable.png"],
        icons: ["node", "ts", "js", "svelte", "tailwind", "vercel", "git"],
    },

    {
        name: "Luanite",
        category: "tools",
        description:
            "A project builder designed to package Lua applications into standalone, self-contained executables. I had big plans for it but quickly lost motivation.",
        url: "https://github.com/tixonochekAscended/luanite",
        img: img["luanite-square.png"],
        icons: ["lua", "git"],
    },

    {
        name: "oko-lang VSCode",
        category: "tools",
        description:
            "A custom Visual Studio Code extension that adds syntax highlighting and development support for oko. Can't really code without it ¯\\_(ツ)_/¯",
        url: "https://github.com/tixonochekAscended/oko-lang-vscode",
        img: img["oko-lang-vsc.png"],
        icons: ["vscode", "js", "git"],
    },

    {
        name: "mini-rip VSCode",
        category: "tools",
        description:
            "A custom Visual Studio Code extension that adds syntax highlighting and development support for mini-rip. Useful if you wanna check out mini-rip.",
        url: "https://github.com/tixonochekAscended/mrip-vscode",
        img: img["mini-rip-vsc.png"],
        icons: ["vscode", "js", "git"],
    },
];
