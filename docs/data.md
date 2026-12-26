# Gemstone data and English catalog

The [catalog source](../web/gems.json) groups colors by mineral or material family. The loader merges each family with each color. A color overrides fields inherited from its family. The selected treatment and user edits then refine the material.

## Fields

| Field | Meaning |
| --- | --- |
| en, cn | English family name and original vocabulary used for backward compatibility |
| colors | Dictionary of color entries keyed by stable identifiers |
| ior, disp, biref | Refractive index, dispersion and birefringence |
| hard, sg | Mohs hardness and specific gravity |
| color, body, pleo | Base color, body scattering data and directional colors |
| k, depth | Concentration and adjustable range |
| names, grades | Display names or grades selected by concentration thresholds |
| cut, mm | Default cut and size |
| treats, treat | Possible treatments and current treatment |
| from | Reference locality |
| uv, phos | UV response and afterglow |

## Adding a color

Choose a stable English key. Check for collisions after converting hyphens and underscores to spaces. Add an entry under the appropriate family, including a unique legacy name. Supply measured constants where available, record assumptions and add the English name to the interface dictionary. Check the default cut, treatment, limits, preview and a copied recipe. Keep new reference material in [sources](sources.md).

## Catalog

The values below are family defaults. Color and treatment overrides can change them. Use any name in the final column as a recipe token.

| Family | RI | SG | Hardness | English recipe names |
| --- | --- | --- | --- | --- |
| Diamond | 2.417 | 3.52 | 10 | diamond, yellow diamond, pink diamond, blue diamond, green diamond, orange diamond, champagne diamond, red diamond, black diamond, grey diamond, purple diamond, white diamond, chameleon diamond |
| Corundum | 1.766 | 4 | 9 | ruby, sapphire, padparadscha, purple sapphire, yellow sapphire, orange sapphire, green sapphire, teal sapphire, colour change sapphire, parti sapphire, white sapphire, star ruby, star sapphire, black star sapphire, trapiche ruby |
| Beryl | 1.577 | 2.73 | 7.5–8 | emerald, aquamarine, aquamarine cats eye, morganite, peach morganite, heliodor, red beryl, goshenite, emerald cats eye, trapiche emerald |
| Pezzottaite | 1.613 | 3.09 | 8 | pezzottaite |
| Euclase | 1.663 | 3.1 | 6.5–7.5 | blue euclase, green euclase, colourless euclase |
| Phenakite | 1.662 | 2.96 | 7.5–8 | phenakite, yellow phenakite |
| Chrysoberyl | 1.75 | 3.74 | 8.5 | alexandrite, alexandrite brazil, alexandrite srilanka, alexandrite tanzania, chrysoberyl, cats eye, alexandrite cats eye |
| Spinel | 1.718 | 3.59 | 8 | red spinel, mahenge spinel, pink spinel, flame spinel, cobalt spinel, lavender spinel, grey spinel, star spinel, blue spinel, colour change spinel, black spinel, jedi spinel |
| Gahnite | 1.8 | 4.4 | 7.5–8 | blue gahnite, green gahnite |
| Taaffeite | 1.723 | 3.61 | 8–8.5 | mauve taaffeite, pink taaffeite |
| Musgravite | 1.729 | 3.65 | 8–8.5 | grey musgravite, green musgravite |
| Sapphirine | 1.713 | 3.49 | 7.5 | sapphirine |
| Garnet | 1.76 | — | 7–7.5 | pyrope, almandine, rhodolite, spessartine, malaya, tsavorite, hessonite, demantoid, topazolite, colour change garnet, star garnet, hydrogrossular, pink hydrogrossular, mali garnet, uvarovite, melanite, rainbow garnet |
| Tourmaline | 1.63 | 2.97 | 7–7.5 | rubellite, verdelite, cats eye tourmaline, indicolite, paraiba, chrome tourmaline, canary tourmaline, achroite, watermelon, bicolour tourmaline, tricolour tourmaline, black tourmaline, dravite, pink cats eye tourmaline |
| Topaz | 1.62 | 3.53 | 8 | imperial topaz, sherry topaz, pink topaz, blue topaz, white topaz, mystic topaz, yellow topaz, red topaz |
| Zunyite | 1.6 | 2.87 | 7 | zunyite |
| Danburite | 1.633 | 3 | 7 | danburite, yellow danburite, pink danburite |
| Jeremejevite | 1.644 | 3.29 | 6.5–7.5 | blue jeremejevite, yellow jeremejevite, colourless jeremejevite |
| Johachidolite | 1.72 | 3.45 | 7.5 | johachidolite |
| Poudretteite | 1.521 | 2.52 | 5 | poudretteite |
| Milarite | 1.54 | 2.535 | 5.5–6 | milarite |
| Zektzerite | 1.583 | 2.79 | 6 | zektzerite |
| Boracite | 1.665 | 2.95 | 7–7.5 | green boracite |
| Chambersite | 1.738 | 3.5 | 7 | chambersite |
| Zircon | 1.95 | 4.7 | 7.5 | blue zircon, golden zircon, red zircon, green zircon, white zircon, orange zircon, brown zircon |
| Scheelite | 1.928 | 6.1 | 4.5–5 | orange scheelite, yellow scheelite, colourless scheelite |
| Huebnerite | 2.245 | 7.15 | 4–4.5 | huebnerite |
| Powellite | 1.979 | 4.23 | 3.5–4 | yellow powellite, blue powellite |
| Bastnäsite | 1.77 | 4.99 | 4–4.5 | bastnasite |
| Parisite | 1.721 | 4.38 | 4.5 | parisite |
| Monazite | 1.82 | 5.15 | 5–5.5 | monazite |
| Quartz | 1.547 | 2.65 | 7 | amethyst, citrine, ametrine, smoky quartz, prasiolite, rock crystal, rose quartz, tigers eye, rutilated quartz, rutilated quartz straight, phantom quartz, star rose quartz, aventurine, hawks eye, red tigers eye, red phantom quartz, white phantom quartz, titanium quartz, red rutilated quartz, green hair quartz, black hair quartz, rabbit hair quartz, strawberry quartz, milky quartz, quartz cats eye, morion, lemon quartz, goethite amethyst, gold coated quartz, gold platinum coated quartz, titania coated quartz, blue aventurine, purple aventurine, red rabbit hair, silver rutilated quartz |
| Pietersite | 1.54–1.55 | 2.54 | 6.5–7 | blue pietersite, golden pietersite, red pietersite |
| Tiger iron | — | 2.68 | 5–7 | tiger iron |
| Peridot | 1.67 | 3.35 | 6.5–7 | peridot |
| Tephroite | 1.7975 | 4.11 | 6 | tephroite |
| Sinhalite | 1.689 | 3.48 | 6.5–7 | brown sinhalite, yellow sinhalite |
| Clinohumite | 1.65 | 3.25 | 6 | clinohumite |
| Chondrodite | 1.63 | 3.15 | 6–6.5 | chondrodite |
| Zoisite | 1.695 | 3.35 | 6–7 | tanzanite, green zoisite, pink zoisite, yellow zoisite, thulite, ruby in zoisite |
| Lawsonite | 1.6755 | 3.085 | 6–7.5 | lawsonite |
| Epidote | 1.749 | 3.4 | 6–7 | epidote |
| Clinozoisite | 1.702 | 3.3 | 6–7 | clinozoisite |
| Vesuvianite | 1.712 | 3.4 | 6.5 | green vesuvianite, brown vesuvianite, californite |
| Cordierite | 1.54 | 2.62 | 7–7.5 | iolite, bloodshot iolite |
| Axinite | 1.68 | 3.3 | 6.5–7 | axinite, yellow axinite |
| Staurolite | 1.749 | 3.75 | 7–7.5 | staurolite |
| Kornerupine | 1.673 | 3.35 | 6.5 | green kornerupine, brown kornerupine |
| Spodumene | 1.665 | 3.18 | 6.5–7 | kunzite, hiddenite, triphane |
| Petalite | 1.511 | 2.4 | 6–6.5 | petalite |
| Pollucite | 1.521 | 2.9 | 6.5–7 | pollucite |
| Amblygonite | 1.595 | 3.05 | 6 | yellow amblygonite, green amblygonite, colourless amblygonite |
| Triphylite | 1.6955 | 3.42 | 4–5 | triphylite |
| Brazilianite | 1.612 | 2.98 | 5.5 | brazilianite |
| Augelite | 1.58 | 2.723 | 4.5–5 | augelite |
| Beryllonite | 1.557 | 2.82 | 5.5–6 | beryllonite |
| Herderite | 1.615 | 2.96 | 5–5.5 | green herderite, violet herderite |
| Hambergite | 1.591 | 2.36 | 7.5 | hambergite |
| Rhodizite | 1.69 | 3.4 | 8–8.5 | rhodizite |
| Scapolite | 1.55 | 2.66 | 5.5–6 | yellow scapolite, purple scapolite, pink scapolite, colourless scapolite, scapolite cats eye |
| Fluorite | 1.434 | 3.13 | 4 | purple fluorite, green fluorite, blue fluorite, yellow fluorite, pink fluorite, colourless fluorite, colour change fluorite, rainbow fluorite, blue john |
| Villiaumite | 1.33 | 2.79 | 2 | villiaumite |
| Cryolite | 1.3385 | 2.97 | 2.5 | cryolite |
| Sellaite | 1.384 | 3.15 | 5–5.5 | sellaite |
| Celestine | 1.627 | 3.98 | 3–3.5 | blue celestine, orange celestine |
| Barite | 1.642 | 4.45 | 3–3.5 | golden barite, blue barite, colourless barite |
| Moonstone | 1.52 | 2.58 | 6–6.5 | moonstone, indian blue moonstone, violet moonstone, madagascar moonstone, rainbow moonstone, rainbow moonstone madagascar, white moonstone, moonstone cats eye, peach moonstone, grey moonstone, black moonstone, star moonstone |
| Sanidine | 1.524 | 2.58 | 6 | brown sanidine, colourless sanidine |
| Amazonite | 1.526 | 2.57 | 6–6.5 | amazonite |
| Labradorite | 1.56 | 2.7 | 6–6.5 | labradorite, spectrolite, golden labradorite |
| Sunstone | 1.565 | 2.64 | 6–6.5 | oregon sunstone, oregon champagne, oregon red, oregon green, oregon dichroic, oregon zoned, sunstone |
| Andesine | 1.553 | 2.67 | 6–6.5 | red andesine, yellow andesine |
| Bytownite | 1.572 | 2.73 | 6–6.5 | bytownite |
| Anorthite | 1.5835 | 2.76 | 6–6.5 | anorthite |
| Albite | 1.534 | 2.62 | 6–6.5 | colourless albite, peristerite |
| Oligoclase | 1.5435 | 2.645 | 6–6.5 | oligoclase |
| Opal | 1.45 | 2.15 | 5.5–6.5 | fire opal, black opal, white opal, crystal opal, boulder opal, welo opal, pink opal, blue opal, prase opal, hyalite, opal cats eye |
| Pearl | — | 2.73 | 2.5–4.5 | akoya, south sea white, south sea gold, tahitian, freshwater pink, freshwater lavender, conch, melo, freshwater white, freshwater peach, edison, madama, tahitian peacock, chocolate pearl, mabe pearl |
| Benitoite | 1.78 | 3.66 | 6–6.5 | benitoite, colourless benitoite, bicolour benitoite |
| Painite | 1.802 | 4.01 | 8 | painite |
| Titanite | 1.95 | 3.53 | 5–5.5 | sphene, chrome sphene, golden sphene |
| Sphalerite | 2.37 | 4 | 3.5–4 | sphalerite, red sphalerite, green sphalerite |
| Wulfenite | 2.344 | 6.75 | 2.5–3 | orange wulfenite, red wulfenite, yellow wulfenite |
| Stolzite | 2.23 | 8.12 | 2.5–3 | stolzite |
| Vanadinite | 2.383 | 6.88 | 2.5–3 | vanadinite |
| Pyromorphite | 2.053 | 7.04 | 3.5–4 | pyromorphite |
| Mimetite | 2.138 | 7.24 | 3.5–4 | mimetite |
| Bayldonite | 1.97 | 5.5 | 4.5 | bayldonite |
| Crocoite | 2.485 | 6 | 2.5–3 | crocoite |
| Zincite | 2.021 | 5.68 | 4–4.5 | red zincite, orange zincite, yellow zincite |
| Andalusite | 1.64 | 3.13 | 7–7.5 | andalusite, green andalusite, chiastolite |
| Sillimanite | 1.669 | 3.25 | 6.5–7.5 | blue sillimanite, yellow sillimanite, sillimanite cats eye |
| Apatite | 1.635 | 3.2 | 5 | neon apatite, yellow apatite, green apatite, purple apatite, apatite cats eye |
| Phosphophyllite | 1.608 | 3.1 | 3–3.5 | phosphophyllite |
| Legrandite | 1.721 | 4 | 4.5–5 | legrandite |
| Adamite | 1.74 | 4.4 | 3.5 | adamite |
| Scorodite | 1.801 | 3.28 | 3.5–4 | scorodite |
| Vivianite | 1.6 | 2.67 | 1.5–2 | vivianite |
| Ludlamite | 1.673 | 3.15 | 3–4 | ludlamite |
| Lazulite | 1.629 | 3.09 | 5.5–6 | lazulite |
| Eosphorite | 1.656 | 3.07 | 5 | eosphorite |
| Childrenite | 1.658 | 3.16 | 4.5–5 | childrenite |
| Hureaulite | 1.647–1.667 | 3.17 | 3.5 | hureaulite |
| Väyrynenite | 1.653 | 3.22 | 5 | vayrynenite |
| Triplite | 1.673 | 3.9 | 5–5.5 | triplite |
| Neptunite | 1.713 | 3.21 | 5–6 | neptunite |
| Ekanite | 1.595 | 3.3 | 6–6.5 | ekanite |
| Cinnabar | 3.08 | 8.1 | 2–2.5 | cinnabar |
| Realgar | 2.621 | 3.56 | 1.5–2 | realgar |
| Orpiment | 2.71 | 3.49 | 1.5–2 | orpiment |
| Sulfur | 2.102 | 2.07 | 1.5–2.5 | sulfur |
| Cuprite | 2.849 | 6.14 | 3.5–4 | cuprite |
| Proustite | 2.94 | 5.57 | 2.5 | proustite |
| Pyrargyrite | 2.98 | 5.85 | 2.5 | pyrargyrite |
| Hemimorphite | 1.625 | 3.4 | 4.5–5 | colourless hemimorphite, blue hemimorphite |
| Willemite | 1.705 | 4 | 5.5 | green willemite, orange willemite, blue willemite |
| Dioptase | 1.681 | 3.31 | 5 | dioptase |
| Prehnite | 1.638 | 2.9 | 6–6.5 | prehnite, yellow prehnite, cab prehnite |
| Datolite | 1.646 | 2.95 | 5–5.5 | green datolite, colourless datolite |
| Apophyllite | 1.535 | 2.37 | 4.5–5 | green apophyllite, colourless apophyllite |
| Carletonite | 1.519 | 2.45 | 4–4.5 | carletonite |
| Natrolite | 1.486 | 2.23 | 5–5.5 | natrolite |
| Analcime | 1.486 | 2.255 | 5–5.5 | analcime |
| Leucite | 1.5 | 2.485 | 5.5–6 | leucite |
| Chabazite | 1.482 | 2.105 | 4–5 | chabazite |
| Diaspore | 1.726 | 3.39 | 6.5–7 | colour change diaspore, yellow diaspore, pink diaspore |
| Kyanite | 1.722 | 3.6 | 4–7.5 | kyanite, orange kyanite, green kyanite |
| Grandidierite | 1.611 | 2.98 | 7.5 | grandidierite |
| Serendibite | 1.699 | 3.44 | 6.5–7 | serendibite |
| Diopside | 1.685 | 3.29 | 5.5–6.5 | star diopside, chrome diopside, yellow green diopside, diopside cats eye, violet diopside |
| Augite | 1.722 | 3.38 | 5.5–6 | augite |
| Aegirine | 1.783 | 3.55 | 6 | aegirine |
| Enstatite | 1.668 | 3.25 | 5–6 | green enstatite, brown enstatite, star enstatite, bronzite |
| Hypersthene | 1.702 | 3.45 | 5–6 | hypersthene |
| Tremolite | 1.618 | 3 | 5–6 | hexagonite |
| Actinolite | 1.615 | 3.05 | 5.5–6 | actinolite cats eye |
| Pargasite | 1.638 | 3.15 | 5–6 | green pargasite |
| Cassiterite | 2.048 | 6.95 | 6–7 | cassiterite, yellow cassiterite, red cassiterite |
| Manganotantalite | 2.265 | 7.85 | 5.5–6.5 | manganotantalite |
| Stibiotantalite | 2.41 | 7.55 | 5.5–6 | stibiotantalite |
| Simpsonite | 2.005 | 6.38 | 7–7.5 | simpsonite |
| Microlite | 2.007 | 5.5 | 5–5.5 | orange microlite, green microlite |
| Rutile | 2.757 | 4.25 | 6–6.5 | natural rutile |
| Anatase | 2.525 | 3.9 | 5.5–6 | honey anatase, blue anatase |
| Brookite | 2.642 | 4.13 | 5.5–6 | brookite |
| Cerussite | 1.942 | 6.52 | 3–3.5 | cerussite, golden cerussite |
| Phosgenite | 2.131 | 6.13 | 2–3 | phosgenite |
| Boleite | 2.05 | 5.05 | 3–3.5 | boleite |
| Anglesite | 1.886 | 6.38 | 2.5–3 | yellow anglesite, colourless anglesite |
| Calcite | 1.572 | 2.71 | 3 | iceland spar, cobalt calcite, golden calcite |
| Aragonite | 1.606 | 2.95 | 3.5–4 | golden aragonite, blue aragonite |
| Strontianite | 1.595 | 3.7075 | 3.5 | strontianite |
| Witherite | 1.603 | 4.53 | 3–3.5 | witherite |
| Shortite | 1.5505 | 2.6 | 3 | shortite |
| Gypsum | 1.526 | 2.32 | 2 | selenite, satin spar, alabaster |
| Ulexite | 1.505 | 1.96 | 2–2.5 | ulexite |
| Colemanite | 1.6 | 2.42 | 4.5 | colemanite |
| Whewellite | 1.57 | 2.22 | 2.5–3 | whewellite |
| Anhydrite | 1.592 | 2.94 | 3.5 | purple anhydrite, angelite |
| Creedite | 1.473 | 2.72 | 4 | creedite |
| Ettringite | 1.4805 | 1.77 | 2–2.5 | ettringite |
| Smithsonite | 1.735 | 4.35 | 4–4.5 | yellow smithsonite, pink smithsonite, green smithsonite, blue smithsonite |
| Siderite | 1.754 | 3.96 | 3.5–4.5 | siderite |
| Turquoise | 1.61 | 2.58 | 5–6 | turquoise, spiderweb turquoise, green turquoise, porcelain turquoise, canola turquoise, wulanhua turquoise |
| Variscite | 1.577 | 2.5 | 4–5 | variscite, matrix variscite |
| Wardite | 1.595 | 2.84 | 5 | wardite |
| Gaspéite | 1.61–1.83 | 3.21 | 4.5–5 | gaspeite |
| Howlite | 1.59 | 2.55 | 3.5 | howlite |
| Magnesite | 1.509–1.72 | 3 | 3.5–4.5 | magnesite |
| Dolomite | 1.5–1.679 | 2.86 | 3.5–4 | dolomite |
| Pectolite | 1.62 | 2.81 | 4.5–5 | larimar |
| Wollastonite | 1.6345 | 2.945 | 4.5–5 | wollastonite |
| Spurrite | 1.6595 | 3 | 5 | spurrite |
| Serandite | 1.686 | 3.34 | 5–5.5 | serandite |
| Chrysocolla | 1.46–1.57 | 2.24 | 2–4 | chrysocolla |
| Lapis lazuli | 1.5 | 2.75 | 5–5.5 | lapis |
| Haüyne | 1.502 | 2.45 | 5.5–6 | hauyne |
| Tugtupite | 1.499 | 2.45 | 5.5–6 | tugtupite |
| Sodalite | 1.485 | 2.3 | 5.5–6 | blue sodalite, hackmanite, veined sodalite |
| Cancrinite | 1.491–1.524 | 2.47 | 5–6 | cancrinite |
| Nepheline | 1.536 | 2.605 | 5.5–6 | nepheline |
| Sugilite | 1.61 | 2.74 | 6–6.5 | sugilite |
| Charoite | 1.555 | 2.68 | 5–6 | charoite |
| Clinochlore | 1.571–1.597 | 2.65 | 2–2.5 | seraphinite, renbu jade |
| Lepidolite | 1.56 | 2.85 | 2.5–4 | lepidolite |
| Stichtite | 1.516–1.544 | 2.16 | 1.5–2 | stichtite |
| Muscovite | 1.552–1.618 | 2.83 | 2.5 | fuchsite, guanglv jade, xian green |
| Brucite | 1.56–1.6 | 2.39 | 2.5 | yellow brucite, blue brucite |
| Talc | 1.539–1.596 | 2.75 | 1 | talc |
| Pyrophyllite | 1.58 | 2.775 | 1–2 | pyrophyllite |
| Palygorskite | 1.55 | 2.15 | 4.5 | palygorskite |
| Phosphosiderite | 1.692–1.739 | 2.75 | 3.5–4 | phosphosiderite |
| Purpurite | 1.85–1.92 | 3.3 | 4–4.5 | purpurite |
| Eudialyte | 1.591–1.633 | 2.87 | 5–5.5 | eudialyte |
| Malachite | 1.655–1.909 | 3.68 | 3.5–4 | malachite |
| Azurite | 1.73–1.838 | 3.77 | 3.5–4 | azurite, azurmalachite |
| Linarite | 1.834 | 5.35 | 2.5 | linarite |
| Dumortierite | 1.669–1.723 | 3.33 | 7–8.5 | dumortierite |
| Shattuckite | 1.752–1.815 | 3.97 | 3.5–4 | shattuckite |
| Cavansite | 1.547 | 2.26 | 3–4 | cavansite |
| Jadeite | 1.66 | 3.34 | 6.5–7 | imperial jade, lavender jade, icy jade, red jade, yellow jade, floating jade, bean jade, oily jade, black jade, spring colour jade, three colour jade, white ground green jade, flower green jade, golden thread jade, furong jade, tielongsheng jade, glutinous jade, glassy jade, blue water jade, qingshui jade, yellow green jade, wuji jade, guatemala jade, apple green jade, ice glutinous jade, bashan jade, lotus root jade, horse tooth jade, porcelain jade, longshi jade |
| Nephrite | 1.62 | 2.97 | 6–6.5 | mutton fat, spinach jade, bluish white jade, green nephrite, yellow nephrite, sugar nephrite, ink nephrite, nephrite cats eye, green flecked nephrite, qinghua nephrite, smoky violet nephrite, qinghai nephrite, korean nephrite, hemo nephrite, taiwan nephrite, luodian nephrite, russian nephrite, russian spinach jade, black green nephrite, shazao nephrite, duck egg nephrite, yellow mouth nephrite, dahua nephrite |
| Serpentine | 1.56 | 2.6 | 2.5–5.5 | xiuyan jade, dark serpentine, taishan green jade, taishan black jade, jiacui, jiuquan jade, xinyi jade, bowenite |
| Dushan jade | 1.56–1.7 | 2.95 | 6–6.5 | green dushan, mixed dushan, white dushan, purple dushan, black dushan, pink dushan |
| Maw-sit-sit | 1.52–1.68 | 2.8 | 6 | maw sit sit |
| Unakite | 1.525–1.76 | 3 | 6–7 | unakite |
| Marble | 1.486–1.658 | 2.7 | 3 | white marble, lantian jade, afghan jade, pakistan jade, mexican jade |
| Quartzite | 1.54 | 2.65 | 7 | beijing white jade, jinsi jade, guizhou jade, mi jade, huanglashi, guilin jixueyu, malay jade, shetai jade |
| Albite jade | 1.52–1.53 | 2.62 | 6 | albite jade |
| Shoushan stone | 1.56 | 2.62 | 2–2.5 | tianhuang, furong stone, lychee stone, peach blossom stone |
| Qingtian stone | 1.56 | 2.78 | 1–2 | fengmen qing, dengguang dong, huangjin yao |
| Balin stone | 1.56 | 2.62 | 2–2.5 | balin fuhuang, balin dong |
| Laos stone | 1.565 | 2.6 | 2–2.5 | laos stone |
| Changhua stone | 1.56 | 2.65 | 2–3 | changhua dong |
| Chicken-blood stone | 1.56 | 2.65 | 2–3 | chicken blood, balin blood |
| Coral | 1.49 | 2.65 | 3.5–4 | oxblood coral, angel skin coral, sardinian coral, momo coral, white coral, deep sea coral |
| Shell | 1.53–1.69 | 2.76 | 2.5–4.5 | abalone shell, white lip shell, black lip shell, shell pearl, gold lip shell |
| Ammolite | 1.52–1.67 | 2.78 | 4 | ammolite |
| Obsidian | 1.49 | 2.38 | 5–6 | obsidian, snowflake obsidian, mahogany obsidian, golden obsidian, silver obsidian, rainbow obsidian |
| Moldavite | 1.49 | 2.35 | 5–6.5 | moldavite |
| Indochinite | 1.5 | 2.42 | 5–6.5 | indochinite |
| Libyan desert glass | 1.462 | 2.21 | 5–6.5 | libyan desert glass |
| Amber | 1.54 | 1.07 | 2–2.5 | golden amber, blood amber, blue amber, beeswax amber, white amber, swirl amber, root amber, green amber, cherry amber, plant amber, bright amber, brown amber, tea amber |
| Copal | 1.54 | 1.07 | 2–3 | copal |
| Jet | 1.66 | 1.27 | 2.5–4 | jet |
| Tagua nut | 1.54 | 1.415 | 2.5 | tagua |
| Hematite | 2.94–3.22 | 5.26 | 5–6.5 | hematite, specularite |
| Pyrite | — | 5.01 | 6–6.5 | pyrite |
| Marcasite | — | 4.89 | 6–6.5 | marcasite |
| Magnetite | — | 5.15 | 5.5–6 | magnetite |
| Covellite | 1.45–2.62 | 4.68 | 1.5–2 | covellite |
| Bornite | — | 5.07 | 3–3.25 | bornite |
| Chalcopyrite | — | 4.2 | 3.5–4 | chalcopyrite |
| Nickeline | — | 7.78 | 5–5.5 | nickeline |
| Breithauptite | — | 7.91 | 5.5 | breithauptite |
| Native gold | — | 19.3 | 2.5–3 | native gold |
| Native silver | — | 10.5 | 2.5–3 | native silver |
| Native copper | — | 8.95 | 2.5–3 | native copper |
| Iron meteorite | — | 7.9 | 4 | iron meteorite |
| Chalcedony | 1.535 | 2.61 | 6.5–7 | carnelian, chrysoprase, onyx, banded agate, nanhong agate, zhanguohong agate, blue lace agate, moss agate, bloodstone, yellow chalcedony, purple chalcedony, blue chalcedony, gem silica, white chalcedony, petrified wood, sardonyx, grape agate, cherry blossom agate, yanyuan agate, huanglong jade, dendritic agate, persimmon nanhong, rose nanhong, ice drift nanhong, red white nanhong, beihong agate, fire agate |
| Jasper | 1.54 | 2.7 | 6.5–7 | red jasper, yellow jasper, picture jasper |
| Rhodochrosite | 1.597–1.817 | 3.58 | 3.5–4 | rhodochrosite, gem rhodochrosite |
| Rhodonite | 1.73 | 3.65 | 5.5–6.5 | rhodonite, veined rhodonite |
| Pyroxmangite | 1.746 | 3.77 | 5–6 | pyroxmangite |
| Bustamite | 1.685 | 3.38 | 5.5–6 | bustamite |
| Hodgkinsonite | 1.733 | 4.07 | 4.5–5 | hodgkinsonite |
| Moissanite | 2.67 | 3.22 | 9.25 | moissanite, grey moissanite, green moissanite |
| Laboratory-grown diamond | 2.417 | 3.52 | 10 | lab diamond, pink lab diamond, blue lab diamond |
| Cubic zirconia | 2.165 | 5.75 | 8.5 | colourless cz, pink cz, yellow cz, champagne cz, lavender cz, red cz, blue cz, green cz, orange cz, black cz |
| Synthetic rutile | 2.76 | 4.25 | 6–6.5 | synthetic rutile |
| Strontium titanate | 2.409 | 5.13 | 5.5 | strontium titanate |
| Lithium niobate | 2.255 | 4.65 | 5.5 | lithium niobate |
| Yttrium aluminium garnet | 1.833 | 4.55 | 8–8.5 | colourless yag, green yag, blue yag, lilac yag |
| Gadolinium gallium garnet | 1.97 | 7.05 | 6.5 | ggg |
| Flame-fusion synthetic corundum | 1.766 | 4 | 9 | synthetic colour change corundum, synthetic star ruby, synthetic star sapphire |
| Flame-fusion synthetic spinel | 1.727 | 3.64 | 8 | synthetic white spinel, synthetic aqua spinel, synthetic cobalt spinel, synthetic lime spinel |
| Hydrothermal synthetic beryl | 1.572 | 2.69 | 7.5–8 | hydrothermal emerald, hydrothermal aquamarine, hydrothermal red beryl |
| Synthetic alexandrite | 1.75 | 3.73 | 8.5 | synthetic alexandrite |
| Synthetic chrysoberyl | 1.75 | 3.73 | 8.5 | synthetic mint chrysoberyl |
| Synthetic jadeite | 1.66 | 3.34 | 6.5–7 | synthetic green jadeite, synthetic lavender jadeite |
| Synthetic turquoise | 1.61 | 2.76 | 5–6 | synthetic turquoise, synthetic spiderweb turquoise |
| Synthetic malachite | 1.655–1.909 | 3.68 | 3.5–4 | synthetic malachite |
| Synthetic lapis lazuli | 1.5 | 2.35 | 3 | synthetic lapis |
| Strontium aluminate borate | 1.665 | 3.39 | 6.5 | strontium aluminate borate |
| Hydrothermal synthetic quartz | 1.547 | 2.65 | 7 | hydrothermal amethyst, hydrothermal blue quartz, hydrothermal green quartz, hydrothermal citrine, hydrothermal smoky quartz |
| Synthetic opal | 1.445 | 1.9 | 5.5–6.5 | synthetic white opal, synthetic dark opal |
| Glass | 1.52 | 2.5 | 5–6 | goldstone, blue goldstone, purple goldstone, cats eye glass, green cats eye glass, uranium glass, green goldstone, opalite glass, rhinestone, neodymium glass, aurora rhinestone, liuli, peacock liuli, devitrified glass |
| Plastic | 1.58 | 1.3 | 1–3 | orange plastic, red plastic, bakelite, celluloid |

[Original technical record in Chinese](https://github.com/Eridanus-Multiverse/Gemstone-Workshop/blob/98a68d61e759b1ff847ff0c8f266919c8b94d64c/docs/data.md)
