# Third-party assets

## NEO Arch brand

`public/brand/neo-arch-original.png` is an unmodified copy of `01_Logo_FullColor_on_Dark.png` from the user's previously created NEO Arch brand export. Its SHA-256 is `42b763d0cda450023ede485905fc08c8b6a1e01d0d0cd078d5bd85d281c43d66`. It is a user-provided brand asset, not Unsplash photography, and is excluded from the source code MIT license.

## Sveltia CMS

Sveltia CMS 5.1.0 is bundled from the pinned npm dependency for the admin route. It uses GitHub as the content backend. Upstream: https://github.com/sveltia/sveltia-cms. Its MIT license is included in `public/licenses/sveltia-cms-MIT.txt`. Localization files may be requested from the upstream package CDN by the CMS when a non-English UI language is chosen.

## Photography

Images under `public/images/` are local WebP renditions of Unsplash image URLs listed in `src/data/images.ts`. They illustrate a demo portfolio and do not represent NEO projects, authorship, ownership, clients or locations. Source links are also available on `/credits/`.

Unsplash license: https://unsplash.com/license

Image source IDs:

| Local name | Unsplash image identifier |
| --- | --- |
| still-house | photo-1600607687939-ce8a6c25118c |
| timber-room | photo-1600210492486-724fe5c67fb0 |
| quiet-corner | photo-1600566753086-00f18fb6b3ea |
| pine-retreat | photo-1600585154340-be6161a56a0c |
| garden-house | photo-1600585154526-990dced4db0d |
| stone-villa | photo-1613977257363-707ba9348227 |
| studio | photo-1497366811353-6870744d04b2 |

Each original source is `https://images.unsplash.com/<identifier>`. Files have 1800px and 800px variants. Replace these with authorized original project photography before using the site as a real practice's portfolio. Photography is excluded from the source code MIT license.

## Manrope

Copyright 2019 The Manrope Project Authors (https://github.com/sharanda/manrope).

Distributed via `@fontsource-variable/manrope` under SIL Open Font License 1.1. The complete original copyright and license are included in `public/licenses/manrope-OFL.txt` and shipped with the static website at `licenses/manrope-OFL.txt`.

## Software

Astro, TypeScript, Tailwind CSS, Fontsource packages and fflate retain their upstream licenses. Installed dependency notices are included in their respective npm packages. `package-lock.json` records the exact dependency graph for reproducible installation.
