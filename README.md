# Tehran Cinema Atlas

[Explore the Digital Museum](https://shabnam-kishanifarahani.github.io/tehran-cinema-atlas/)

Tehran Cinema Atlas is a digital museum of Iranian film and television locations in Tehran. Conceived as a living museum without walls, it treats the city itself as the collection, bringing together film frames, present-day photographs, geographical evidence, historical context and practical visitor information. Visitors can explore the museum online, prepare for a visit and discover the original filming locations across the city.

Developed as a collaborative academic project, the atlas connects digital cultural heritage, film studies, information modelling and museum experience design. The Open-Index edition contains 16 location records associated with 10 film and television works, presented through six visual exhibition themes and three narrative routes.

## Exploring the atlas

- An interactive offline coordinate map covering all 16 locations, a historical timeline and three narrative routes: geographical, historical and thematic.
- 16 location cards, 10 film cards, search and location detail windows with contextual information and research sources.
- Side-by-side Then / Now image comparisons and curated multi-image film-frame galleries for verified film/location records.
- Six switchable, image-led exhibition themes and 12 original theme artworks.
- Independent audience settings (Young, General, Scholar) and reading lengths (Brief, Medium, Long), providing nine text combinations per location.
- Play mode and evidence/reference mode, with previous and next stops following the selected narrative and chapter transition texts.
- About, design documentation and academic disclaimer sections.
- Rich, Systematic, Tailored and Uniform metadata presentations and a Dublin Core Terms application-profile mapping.
- Responsive desktop and mobile layouts.

### Exhibition themes

The six themes draw on Iranian posters, Persian carpets, Tehran architecture, photographic negatives, press archives, and theatre and tilework. Each theme changes the page order, navigation position, number and size of columns, information density, card shape, image treatment, reading controls and metadata hierarchy, rather than simply changing the colour palette. The complete content remains available in every theme.

## Research and metadata

Location records combine scene descriptions, geographical context, coordinates, identification evidence, access information and references. Each location includes a mapping link and at least one contextual, institutional, heritage or scholarly source.

The internal application profile maps selected fields to [Dublin Core Terms](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/). The four metadata presentations (Rich, Systematic, Tailored and Uniform) offer different ways of displaying the records. This is a field-level mapping, not a claim that the dataset is published as RDF. See the Documentation section of the exhibition and `metadata_profile` in `data.js`.

### Location identification and provenance

The atlas distinguishes identification evidence from interpretation and records uncertain matches. The film *Leila* is mapped to Velenjak, 13th Street, using coordinates supplied by the project team. The current photograph shows the wider neighbourhood rather than claiming an exact façade match. The exact façade and camera orientation remain matters for field verification, as explicitly noted on the site.

Legacy route records, unused film-page fields, unused per-film visual themes and references to nonexistent audio files were removed from the public dataset. Coincident Mirror Hall markers retain their exact coordinates and receive a small display-only offset so both film records remain accessible.

### Image sources and Then / Now comparisons

Present-day location photographs supplied by the project team have been matched to their corresponding records. Authentic cover or poster artwork is included for all ten works; see `IMAGE_CREDITS.txt` for references and rights information.

Location records show the film frame and present-day photograph as two independent cards. A slider is deliberately avoided because the available photographs were not taken from identical camera positions.

The Ettehadieh House record includes a supplied film-era frame, and the University of Tehran record includes the supplied gate reference image. Both retain their present-day location photographs; neither uses an empty image placeholder.

### Immersive audio

Open the Ettehadieh House / *My Uncle Napoleon* location record and select **Enter with sound**. The supplied 30-second theme and Asadolah Mirza dialogue start together after the visitor's click. The audio can be paused, replayed or muted, and stops when the record is closed. See `AUDIO_CREDITS.txt` for sound sources and credits.

## Running the project

1. Download the repository as a ZIP and extract it completely, or clone the repository.
2. Open the project folder.
3. Double-click `index.html` to open the exhibition in a modern browser.

No Node.js, npm, terminal commands, package installation, browser extension, build step or local server is required. An internet connection is only needed when following external map or research links.

Keep `index.html`, `style.css`, `app.js`, `data.js` and the `assets/` directory together. Do not move `index.html` on its own.

### Implementation

The Open-Index edition intentionally removes React, Vite, npm, Framer Motion, Three.js and other build-time packages from the earlier React edition so that the exhibition can be opened directly. It uses native HTML, lightweight CSS animations and JavaScript, with responsive layouts for desktop and mobile browsers.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Exhibition structure and navigation |
| `style.css` | Visual themes, layouts and responsive design |
| `app.js` | Rendering, map, narrative navigation and interactions |
| `data.js` | Film and location records, sources and metadata profile |
| `assets/` | Posters, film frames, location photographs, research images, theme artwork and audio |
| `assets/images/` | Scene photographs and posters |
| `assets/theme/` | Original theme artwork |
| `IMAGE_CREDITS.txt` | Image references and rights information |
| `AUDIO_CREDITS.txt` | Soundtrack and dialogue credits |
| `AI_USE_STATEMENT.txt` | Disclosure of generative-AI assistance and human review |

### Editing content

Edit location and film data in `data.js`, theme and page design in `style.css`, and interactions and rendering in `app.js`. Scene photographs and posters are stored in `assets/images/`, while original theme artwork is stored in `assets/theme/`.

To replace a scene image, replace the existing JPG while keeping exactly the same filename. If the filename changes, update the corresponding image path in `data.js`.

## Credits and academic context

The project was developed by Shabnam Kishani Farahani, Saman Abdolrashidi and Mahboobeh Shafaei Darestani.

Generative-AI assistance with early drafting, code prototyping, image research and editorial cleanup is disclosed in `AI_USE_STATEMENT.txt` and in the website disclaimer. The team retains responsibility for the final research, design and presentation.

Film posters, stills, soundtrack and dialogue may be subject to third-party rights. The original image and audio credit files explain their academic, non-commercial context. Inclusion in this repository does not grant permission to reuse third-party material.
