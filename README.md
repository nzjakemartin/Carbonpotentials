# Carbon Potentials

A static restoration of **carbonpotentials.org**, the Curtin Carbon Group's interactive tool for comparing interatomic potentials for carbon.

The original site was a Laravel application. Its server was lost, and this copy was rebuilt in December 2026 from the Internet Archive (Wayback Machine) captures of the site, so that the tool can be viewed again.

## What is restored

- The Compare tool for 11 potentials, with their plot data and the graphite and diamond property tables
- The Potentials and Methodology pages
- 3D structures for all 84 entries of those 11 potentials:
  - 44 structures (6 potentials x 4 densities, amorphous and annealed) from the coordinate set published with de Tomas et al., Carbon 109, 681-693 (2016); see `structures/README-2016-structures.txt`
  - 40 structures (AIREBO, Erhart/Albe, Zhou, Tersoff-S and Extended Tersoff at 4 densities, amorphous and annealed) recovered from the original LAMMPS run folders of the 2019 study. These are the final frames of the quench (step 205000) and of the 400 ps anneal (step 4240000). Their coordination fractions match the values plotted on the site, and the one structure the Internet Archive had saved (AIREBO, annealed, 1.5 g/cc) has identical coordinates.

## What differs from the original

- The home page was not archived and has been rewritten.
- GAP, REBO2-S and mTersoff/Nordlund are hidden for now. Their plot data was recovered from the archive, but their structure files were not, so they have been taken out of the Compare tool until the simulations are rerun or the original files are found. The untouched captured data for all 14 potentials is kept in `data/original/`.
- Preview images and slice files were regenerated from the full structures (10 Angstrom slab through the cell centre). The original slice thickness is not known.
- The plot download button now builds its CSV in the browser.
- The feedback form and forum depended on the old server and have been removed.

## Layout

- `data/` holds the captured JSON that the app loads
- `structures/full`, `structures/slice`, `structures/preview` are named by the original datafile id
- `js/app.js` is the original application bundle with its server paths pointed at these files; `js/static-site.js` holds the small additions

## References

- C. de Tomas, I. Suarez-Martinez and N. A. Marks, Graphitization of amorphous carbons: A comparative study of interatomic potentials, Carbon 109, 681-693 (2016).
- C. de Tomas et al., Transferability in interatomic potentials for carbon, Carbon 155, 624-634 (2019). https://doi.org/10.1016/j.carbon.2019.07.074
