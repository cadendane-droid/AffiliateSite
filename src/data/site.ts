export const SITE_NAME = 'Appliance Ledger';
export const SITE_TAGLINE = 'Major appliances, specced and verified — so the machine you buy once actually fits and does the job.';
export const SITE_PROMISE =
  'Every appliance here is evaluated by the numbers — verified fit dimensions, real noise and energy figures, and owner-reported reliability — so you can replace a dishwasher, range, or fridge once, correctly, without gambling on marketing copy.';

/**
 * Email capture is stubbed until a provider is chosen.
 * Replace with a real endpoint (Buttondown, ConvertKit, etc.) and wire the
 * form in EmailCapture.astro to POST to it.
 */
export const TODO_EMAIL_PROVIDER = 'TODO_EMAIL_PROVIDER';

export interface CategoryMeta {
  slug: string;
  title: string;
  blurb: string;
  /** Hub-page intro: what actually matters when buying in this category. */
  intro: string;
}

export const CATEGORY_META: CategoryMeta[] = [
  {
    slug: 'dishwashers',
    title: 'Dishwashers',
    blurb: 'Built-in and portable dishwashers, rated by noise and fit.',
    intro:
      'A dishwasher is a three-way trade between how quiet it is, how well it dries, and whether it clears your cabinet opening — and the box only advertises the one it wins. We lead with the rated noise level in dBA (the number that decides whether you can run it during dinner), the drying method (heated element vs. condensation vs. fan-assisted, which owner reviews argue about most), and the true cutout width, because "24-inch" models range from 23.5 to 24 inches and the half-inch is what fails an install. Cycle time and third-rack layout are quoted from manufacturer specs, not from the marketing bullet.',
  },
  {
    slug: 'refrigerators',
    title: 'Refrigerators',
    blurb: 'French-door, side-by-side, and top-freezer fridges by fit and capacity.',
    intro:
      'The number that sinks a refrigerator purchase is fit: not just cutout width, height, and depth, but door-swing and handle clearance in a real kitchen. We separate counter-depth from standard-depth, report usable capacity against advertised total capacity (they are never the same), and list the annual energy figure from the EnergyGuide label rather than trusting an ENERGY STAR badge alone. Ice-maker and water-line requirements are called out, because they are the retrofit most buyers forget.',
  },
  {
    slug: 'ranges',
    title: 'Ranges & Cooktops',
    blurb: 'Gas, electric, and induction ranges and cooktops.',
    intro:
      'Fuel type decides everything before features do: a gas range needs a gas line, a standard electric range needs a 240-volt circuit, and induction needs both the circuit and cookware a magnet sticks to. We report the actual cutout width (30 inches is standard but not universal), oven capacity in cubic feet, and burner or element output in BTU or watts — including whether the "power burner" number applies to one burner or all of them. Self-clean method and whether the oven is true convection are quoted from the spec sheet.',
  },
  {
    slug: 'wall-ovens',
    title: 'Wall Ovens',
    blurb: 'Single and double built-in wall ovens.',
    intro:
      'Wall ovens are the least forgiving appliance to fit: the cabinet cutout height, width, and depth must match the model within a fraction of an inch, and a double oven that is an inch too tall is a returned oven. We lead with the full cutout dimensions and electrical requirement, then usable cavity capacity, true (rear-fan) convection versus a fan-only "convection" setting, and the owner-reported reliability of the touch controls that tend to fail first.',
  },
  {
    slug: 'washers',
    title: 'Washing Machines',
    blurb: 'Front-load and top-load washers by capacity and noise.',
    intro:
      'Front-load versus top-load is the first fork, and it drives everything downstream: capacity, spin speed, water and energy use, and whether the unit can stack. We report tub capacity in cubic feet against the load you actually wash, maximum spin RPM (which decides how wet clothes reach the dryer), and the vibration and noise figures that matter in a second-floor or thin-wall laundry. Stackability and door-hinge side are called out because both are install-blockers.',
  },
  {
    slug: 'dryers',
    title: 'Clothes Dryers',
    blurb: 'Electric, gas, vented, and heat-pump dryers.',
    intro:
      'A dryer choice is really a venting and power choice: vented electric needs a 240-volt circuit and a duct run, gas needs a line, and a ventless heat-pump dryer trades longer cycles for no duct and far lower energy use. We match dryer capacity to the paired washer (an undersized dryer is a slow dryer), report the energy figure honestly, and flag the 240V-versus-120V distinction on heat-pump models that surprises buyers expecting a standard outlet.',
  },
  {
    slug: 'microwaves',
    title: 'Microwaves',
    blurb: 'Over-the-range, countertop, and built-in microwaves.',
    intro:
      'Over-the-range microwaves do two jobs, and the second one — venting the range below — is where they quietly fail: many move air through a recirculating filter that vents nothing outside. We report exhaust CFM and whether it can be ducted, cooking wattage (the number tied to actual heating speed), interior cubic-foot capacity against the footprint it occupies, and, for built-ins, the exact cutout and trim-kit requirement.',
  },
  {
    slug: 'range-hoods',
    title: 'Range Hoods',
    blurb: 'Under-cabinet, wall-mount, and insert range hoods.',
    intro:
      'A range hood is bought on one honest number — how much air it actually moves, ducted, against the noise it makes doing it — and both are routinely overstated. We report CFM with the duct assumption stated, noise in sones at the speed you will actually use (not the whisper-quiet lowest setting), the width relative to the cooktop it must cover, and whether high-CFM models trip your local make-up-air code, which is the permit issue most buyers never hear about until inspection.',
  },
  {
    slug: 'water-heaters',
    title: 'Water Heaters',
    blurb: 'Tank and tankless water heaters by capacity and fuel.',
    intro:
      'Tank versus tankless is not a simple upgrade: tankless delivers endless hot water but is rated in gallons-per-minute at a given temperature rise, and undersizing one is how a "endless" heater runs cold in winter. We report first-hour rating for tanks and GPM at a stated temperature rise for tankless, the fuel and venting requirement (gas, standard electric, or heat-pump), and the UEF efficiency figure that determines the operating cost the sticker price hides.',
  },
];

export const categoryMeta = (slug: string): CategoryMeta => {
  const meta = CATEGORY_META.find((c) => c.slug === slug);
  if (!meta) throw new Error(`Unknown category: ${slug}`);
  return meta;
};
