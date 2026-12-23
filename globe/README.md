# Globe data
- `day.jpg`, `day2k.jpg`, `night.jpg`, `topo.jpg`, `water.png`: NASA Blue Marble, Black Marble and topography, public domain, as shipped with [three-globe](https://github.com/vasturiano/three-globe).
- `borders/*.png` and `borders.json`: made from [historical-basemaps](https://github.com/aourednik/historical-basemaps) by André Ourednik and contributors, **GPL-3.0**, so these files are GPL-3.0 too. Each PNG holds one map: the grey value of a pixel is the number of an entry in `borders.json` (name, ruler, 1 = state / 0 = people or culture, label latitude, label longitude, size). Some spellings and a few names that did not fit their year were corrected. Rebuild with `borders.py`.
- `data.js`: events, cities and trade routes. Add an event with one line.
- `../lib/three.min.js`: [three.js](https://threejs.org) r188, MIT.
