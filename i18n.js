// Bilingual dictionary (RU / EN) and 180 category translations for «Ловлю на слове!» / "Catch the Word!"
import { EXTRA_CATEGORIES_EN } from './categories_extra.js';

export const DIE_TITLES_EN = {
  1: 'Die 1: Food, Drinks, Home, Chores & Shopping',
  2: 'Die 2: Tech, Brands, Office, Social Media & AI',
  3: 'Die 3: Nature, Animals, Body, Seasons & Senses',
  4: 'Die 4: World, Names, Emotions, Actions & School',
  5: 'Die 5: Games, Sports, Shapes, Clothes & Gifts',
  6: 'Die 6: Cinema, Books, Mystic, Trends & Humor'
};

function ruFacesWord(n) {
  const mod100 = n % 100;
  const mod10 = n % 10;
  if (mod100 >= 11 && mod100 <= 14) return 'граней';
  if (mod10 === 1) return 'грань';
  if (mod10 >= 2 && mod10 <= 4) return 'грани';
  return 'граней';
}

export const LETTER_TILES_EN = [
  { id: 'tile_a', letters: ['A'], displayLabel: 'A', isComposite: false },
  { id: 'tile_b', letters: ['B'], displayLabel: 'B', isComposite: false },
  { id: 'tile_c', letters: ['C'], displayLabel: 'C', isComposite: false },
  { id: 'tile_d', letters: ['D'], displayLabel: 'D', isComposite: false },
  { id: 'tile_e', letters: ['E'], displayLabel: 'E', isComposite: false },
  { id: 'tile_f', letters: ['F'], displayLabel: 'F', isComposite: false },
  { id: 'tile_g', letters: ['G'], displayLabel: 'G', isComposite: false },
  { id: 'tile_h', letters: ['H'], displayLabel: 'H', isComposite: false },
  { id: 'tile_i', letters: ['I'], displayLabel: 'I', isComposite: false },
  { id: 'tile_j_k', letters: ['J', 'K'], displayLabel: 'J, K', isComposite: true },
  { id: 'tile_l', letters: ['L'], displayLabel: 'L', isComposite: false },
  { id: 'tile_m', letters: ['M'], displayLabel: 'M', isComposite: false },
  { id: 'tile_n', letters: ['N'], displayLabel: 'N', isComposite: false },
  { id: 'tile_o', letters: ['O'], displayLabel: 'O', isComposite: false },
  { id: 'tile_p', letters: ['P'], displayLabel: 'P', isComposite: false },
  { id: 'tile_q_u', letters: ['Q', 'U'], displayLabel: 'Q, U', isComposite: true },
  { id: 'tile_r', letters: ['R'], displayLabel: 'R', isComposite: false },
  { id: 'tile_s', letters: ['S'], displayLabel: 'S', isComposite: false },
  { id: 'tile_t', letters: ['T'], displayLabel: 'T', isComposite: false },
  { id: 'tile_v_w', letters: ['V', 'W'], displayLabel: 'V, W', isComposite: true },
  { id: 'tile_x_y_z', letters: ['X', 'Y', 'Z'], displayLabel: 'X, Y, Z', isComposite: true }
];

export const CATEGORIES_EN = {
  // DIE 1 (20)
  cook_dishes: {
    name: 'Cookbook Dishes',
    shortName: 'Cookbook Dishes',
    desc: 'Any prepared meals, soups, salads, side dishes, appetizers, or baked dishes.',
    examples: ['Borscht', 'Beef Stroganoff', 'Burrito', 'Biryani', 'Bruschetta']
  },
  fruits_veggies: {
    name: 'Fruits & Vegetables',
    shortName: 'Fruits & Veggies',
    desc: 'Fresh or cooked plant fruits, berries, melons, greens, and root vegetables.',
    examples: ['Banana', 'Broccoli', 'Beetroot', 'Blueberry', 'Bell pepper']
  },
  sweets_brands: {
    name: 'Sweets & Candy Brands',
    shortName: 'Sweets & Candy',
    desc: 'Candies, chocolate, pastries, desserts, ice cream, and confectionery brands.',
    examples: ['Brownie', 'Bounty', 'Butterscotch', 'Baklava', 'Bonbon']
  },
  drinks_brands: {
    name: 'Drinks & Beverage Brands',
    shortName: 'Drinks & Brands',
    desc: 'Soft and alcoholic drinks, teas, coffees, juices, sodas, and beverage brands.',
    examples: ['Bourbon', 'Brandy', 'Boba tea', 'Buttermilk', 'Birch juice']
  },
  grocery_food: {
    name: 'Groceries & Food Staples',
    shortName: 'Groceries & Food',
    desc: 'Grains, dairy, bread, flour, spices, sauces, canned food, and cheeses.',
    examples: ['Bacon', 'Beans', 'Basil', 'Bagel', 'Butter']
  },
  restaurants_cafes: {
    name: 'Cafes, Restaurants & World Cuisines',
    shortName: 'World Cuisines',
    desc: 'Dining spots, national cuisines, coffee shops, pizzerias, and bakeries.',
    examples: ['Bistro', 'Bakery', 'Buffet', 'Burger King', 'Bavarian cuisine']
  },
  fast_food: {
    name: 'Fast Food & Street Food',
    shortName: 'Fast Food',
    desc: 'Pizza, burgers, hot dogs, wraps, snacks, and street food.',
    examples: ['Burger', 'Burrito', 'Bagel dog', 'Banh mi', 'Boxty']
  },
  baking_bread: {
    name: 'Bread & Baking',
    shortName: 'Bread & Baking',
    desc: 'Breads, loaves, pies, puff pastries, croissants, and rolls.',
    examples: ['Baguette', 'Brioche', 'Bun', 'Breadstick', 'Biscuit']
  },
  spices_sauces: {
    name: 'Spices, Sauces & Condiments',
    shortName: 'Spices & Sauces',
    desc: 'Herbs, spices, marinades, sauces, vinegars, and dressings.',
    examples: ['Basil', 'Barbecue', 'Balsamic', 'Bechamel', 'Bay leaf']
  },
  dairy_cheese: {
    name: 'Cheese & Dairy Products',
    shortName: 'Cheese & Dairy',
    desc: 'Cheese varieties, cottage cheese, cream, yogurts, butter, and kefir.',
    examples: ['Brie', 'Burrata', 'Butter', 'Buttermilk', 'Blue cheese']
  },
  meat_poultry: {
    name: 'Meat, Poultry & Meat Dishes',
    shortName: 'Meat & Poultry',
    desc: 'Steaks, sausages, BBQ, poultry, ham, and meat delicacies.',
    examples: ['Bacon', 'Brisket', 'Beef', 'Burger patty', 'Bratwurst']
  },
  seafood_delicacies: {
    name: 'Fish & Seafood',
    shortName: 'Fish & Seafood',
    desc: 'Saltwater and freshwater fish, shrimp, squid, crab, and caviar.',
    examples: ['Bass', 'Barracuda', 'Beluga', 'Bluefin tuna', 'Bream']
  },
  soups_broths: {
    name: 'Soups, Broths & Stews',
    shortName: 'Soups & Broths',
    desc: 'Hot and cold first courses, cream soups, chowders, and stews.',
    examples: ['Borscht', 'Bouillon', 'Bisque', 'Beef stew', 'Broth']
  },
  salads_appetizers: {
    name: 'Salads & Cold Appetizers',
    shortName: 'Salads & Snacks',
    desc: 'Vegetable and meat salads, canapes, tapas, and cold starters.',
    examples: ['Bruschetta', 'Bean salad', 'Beet salad', 'Baba ganoush', 'Blinis']
  },
  desserts_cakes: {
    name: 'Cakes, Pastries & Desserts',
    shortName: 'Cakes & Desserts',
    desc: 'Confections, jellies, mousses, puddings, and celebration cakes.',
    examples: ['Brownie', 'Banana split', 'Bundt cake', 'Bavarian cream', 'Baked Alaska']
  },
  breakfast_food: {
    name: 'Breakfast Foods & Dishes',
    shortName: 'Breakfasts',
    desc: 'Omelets, oatmeal, cereals, toasts, sandwiches, and morning dishes.',
    examples: ['Bacon', 'Bagel', 'Belgian waffle', 'Breakfast burrito', 'Bran flakes']
  },
  tea_coffee: {
    name: 'Tea, Coffee & Hot Drinks',
    shortName: 'Tea & Coffee',
    desc: 'Tea varieties, coffee drinks, cocoa, herbal infusions, and mulled wine.',
    examples: ['Black tea', 'Bergamot tea', 'Barista brew', 'Brazilian coffee', 'Bancha']
  },
  berries_nuts: {
    name: 'Berries, Nuts & Dried Fruit',
    shortName: 'Berries & Nuts',
    desc: 'Wild and garden berries, nuts, seeds, raisins, and dried fruit.',
    examples: ['Blueberry', 'Blackberry', 'Brazil nut', 'Beechnut', 'Boysenberry']
  },
  kitchen_utensils: {
    name: 'Cookware & Kitchen Utensils',
    shortName: 'Kitchen Utensils',
    desc: 'Plates, pots, pans, knives, glasses, and baking dishes.',
    examples: ['Blender', 'Bowl', 'Baking sheet', 'Butter knife', 'Bottle']
  },
  culinary_actions: {
    name: 'Culinary Terms & Techniques',
    shortName: 'Culinary Terms',
    desc: 'Boiling, frying, braising, baking, slicing, and gastronomic terms.',
    examples: ['Blanching', 'Braising', 'Baking', 'Basting', 'Broiling']
  },

  // DIE 2 (20)
  auto_parts_brands: {
    name: 'Car Parts & Automobile Brands',
    shortName: 'Cars & Parts',
    desc: 'Car brands, automakers, parts, mechanisms, and vehicle components.',
    examples: ['Bumper', 'Brake', 'Battery', 'Bentley', 'Bugatti']
  },
  electronics_brands: {
    name: 'Appliances & Electronics Brands',
    shortName: 'Appliances',
    desc: 'Home appliances, electronics, power tools, gadgets, and brands.',
    examples: ['Blender', 'Boiler', 'Breadmaker', 'Bosch', 'Braun']
  },
  transport_types: {
    name: 'Land Transport Vehicles',
    shortName: 'Land Transport',
    desc: 'Trucks, passenger cars, heavy machinery, buses, and tractors.',
    examples: ['Bulldozer', 'Bus', 'Buggy', 'Bike', 'Box truck']
  },
  tools_hardware: {
    name: 'Tools & Building Materials',
    shortName: 'Tools & Hardware',
    desc: 'Hand and power tools, fasteners, construction materials, and gear.',
    examples: ['Bolt', 'Brick', 'Bandsaw', 'Bit', 'Blowtorch']
  },
  gadgets_apps: {
    name: 'Gadgets, Smartphones & Apps',
    shortName: 'Gadgets & IT',
    desc: 'Digital devices, smartwatches, tablets, messengers, and apps.',
    examples: ['Browser', 'Bluetooth', 'Bitcoin', 'Blog', 'Backup']
  },
  space_science: {
    name: 'Space & Space Technology',
    shortName: 'Space & Astronomy',
    desc: 'Rockets, satellites, telescopes, space stations, and launchpads.',
    examples: ['Booster', 'Black hole', 'Betelgeuse', 'Big Bang', 'Buran']
  },
  air_transport: {
    name: 'Airplanes, Helicopters & Aviation',
    shortName: 'Aviation & Flight',
    desc: 'Passenger and military aircraft, gliders, airships, and drones.',
    examples: ['Boeing', 'Biplane', 'Bomber', 'Balloon', 'Black Hawk']
  },
  sea_vessels: {
    name: 'Ships, Boats & Watercraft',
    shortName: 'Ships & Boats',
    desc: 'Steamers, yachts, speedboats, tankers, submarines, and liners.',
    examples: ['Barge', 'Battleship', 'Boat', 'Brigantine', 'Bathyscaphe']
  },
  rail_transport: {
    name: 'Trains, Metro & Railways',
    shortName: 'Trains & Rail',
    desc: 'Locomotives, train cars, subway stations, trams, and rail tracks.',
    examples: ['Bullet train', 'Boxcar', 'Baggage car', 'Brake van', 'Buffer stop']
  },
  computer_hardware: {
    name: 'Computers & Hardware',
    shortName: 'PC Hardware',
    desc: 'Processors, GPUs, monitors, keyboards, and storage drives.',
    examples: ['BIOS', 'Byte', 'Bus', 'Blade server', 'Battery pack']
  },
  software_internet: {
    name: 'Websites, Software & Internet',
    shortName: 'Internet & Tech',
    desc: 'Search engines, social networks, programming languages, and web tools.',
    examples: ['Browser', 'Bot', 'Backend', 'Benchmark', 'Bookmark']
  },
  smart_home: {
    name: 'Smart Home & Robotics',
    shortName: 'Smart Home',
    desc: 'Sensors, robot vacuums, controllers, and home automation systems.',
    examples: ['Beacon', 'Biometrics', 'Bot', 'Base station', 'Breaker']
  },
  measurement_tools: {
    name: 'Measuring Instruments & Sensors',
    shortName: 'Measuring Tools',
    desc: 'Scales, thermometers, gauges, rulers, compasses, and rangefinders.',
    examples: ['Barometer', 'Binoculars', 'Balance scale', 'Beaker', 'Breathalyzer']
  },
  audio_video_tech: {
    name: 'Audio Gear & Video Cameras',
    shortName: 'Audio & Video',
    desc: 'Headphones, microphones, speakers, TVs, projectors, and lenses.',
    examples: ['Boombox', 'Bluetooth speaker', 'Bass amp', 'Broadcast cam', 'Blu-ray']
  },
  eco_transport: {
    name: 'Bicycles, Scooters & Eco-Transport',
    shortName: 'Bikes & Scooters',
    desc: 'Bicycles, e-scooters, hoverboards, unicycles, and skates.',
    examples: ['Bicycle', 'BMX', 'Balance bike', 'Board', 'Bike rack']
  },
  power_energy: {
    name: 'Energy, Batteries & Power',
    shortName: 'Power & Batteries',
    desc: 'Power plants, cables, generators, batteries, and chargers.',
    examples: ['Battery', 'Breaker', 'Biogas', 'Backup power', 'Blackout']
  },
  military_tech: {
    name: 'Military Tech & Gear',
    shortName: 'Military Tech',
    desc: 'Tanks, armored vehicles, radars, helmets, camouflage, and gear.',
    examples: ['Bazooka', 'Bunker', 'Battleship', 'Ballistic vest', 'Bomber']
  },
  materials_metals: {
    name: 'Metals, Alloys & Materials',
    shortName: 'Metals & Materials',
    desc: 'Steel, aluminum, copper, plastic, rubber, glass, and polymers.',
    examples: ['Bronze', 'Brass', 'Basalt', 'Beryllium', 'Brick']
  },
  photography_optics: {
    name: 'Photography & Optics',
    shortName: 'Photo & Optics',
    desc: 'Cameras, lenses, tripods, microscopes, prisms, and filters.',
    examples: ['Binoculars', 'Bokeh', 'Body', 'Backlight', 'Bulb mode']
  },
  future_inventions: {
    name: 'Inventions & Future Tech',
    shortName: 'Future Tech',
    desc: 'Neural networks, quantum computers, nanorobots, and breakthroughs.',
    examples: ['Bionics', 'Blockchain', 'Bioprinter', 'Brain-computer', 'Biochip']
  },

  // DIE 3 (20)
  animals: {
    name: 'Animals',
    shortName: 'Animals',
    desc: 'Wild and domestic animals, mammals, rodents, and predators.',
    examples: ['Bear', 'Badger', 'Beaver', 'Bison', 'Baboon']
  },
  plants: {
    name: 'Plants',
    shortName: 'Plants & Trees',
    desc: 'Trees, shrubs, wild and indoor flowers, grasses, mosses, and ferns.',
    examples: ['Birch', 'Bamboo', 'Begonia', 'Baobab', 'Barberry']
  },
  water_bodies: {
    name: 'Oceans, Rivers & Lakes',
    shortName: 'Oceans & Rivers',
    desc: 'Geographic bodies of water: oceans, seas, rivers, lakes, straits, canals.',
    examples: ['Baikal', 'Baltic Sea', 'Black Sea', 'Bering Strait', 'Bay of Bengal']
  },
  birds_sea_life: {
    name: 'Fish & Underwater World',
    shortName: 'Marine Life',
    desc: 'Saltwater and freshwater fish, sharks, rays, whales, corals, mollusks.',
    examples: ['Barracuda', 'Beluga', 'Bass', 'Blue whale', 'Blowfish']
  },
  birds_world: {
    name: 'Wild & Domestic Birds',
    shortName: 'Birds',
    desc: 'Birds of prey, waterfowl, songbirds, owls, and poultry.',
    examples: ['Bluejay', 'Bald eagle', 'Barn owl', 'Buzzard', 'Blackbird']
  },
  insects_bugs: {
    name: 'Insects & Arachnids',
    shortName: 'Insects & Bugs',
    desc: 'Beetles, butterflies, ants, bees, spiders, and dragonflies.',
    examples: ['Butterfly', 'Bumblebee', 'Beetle', 'Bedbug', 'Black widow']
  },
  nature_landscapes: {
    name: 'Mountains, Caves & Landforms',
    shortName: 'Mountains & Caves',
    desc: 'Mountain peaks, volcanoes, gorges, canyons, caves, and cliffs.',
    examples: ['Butte', 'Basin', 'Bluff', 'Badlands', 'Beach']
  },
  forest_trees: {
    name: 'Trees & Shrubs',
    shortName: 'Forest & Trees',
    desc: 'Coniferous and deciduous trees, groves, woods, and bushes.',
    examples: ['Birch', 'Beech', 'Banyan', 'Boxwood', 'Balsam fir']
  },
  flowers_flora: {
    name: 'Flowers & Houseplants',
    shortName: 'Flowers & Flora',
    desc: 'Garden and wildflowers, bouquets, medicinal herbs, and houseplants.',
    examples: ['Begonia', 'Buttercup', 'Bluebell', 'Bougainvillea', 'Bird of paradise']
  },
  weather_phenomena: {
    name: 'Weather, Precipitation & Climate',
    shortName: 'Weather',
    desc: 'Rain, snow, fog, wind, thunderstorms, rainbows, frost, and thaws.',
    examples: ['Blizzard', 'Breeze', 'Barometric low', 'Black ice', 'Bluster']
  },
  natural_disasters: {
    name: 'Natural Disasters & Cataclysms',
    shortName: 'Natural Disasters',
    desc: 'Earthquakes, tsunamis, hurricanes, volcanic eruptions, and avalanches.',
    examples: ['Blizzard', 'Bushfire', 'Blackout', 'Blowdown', 'Breakwater surge']
  },
  mushrooms_moss: {
    name: 'Mushrooms, Moss & Lichens',
    shortName: 'Mushrooms & Moss',
    desc: 'Edible and wild mushrooms, moss, lichen, and spore plants.',
    examples: ['Boletus', 'Button mushroom', 'Blewit', 'Bracket fungus', 'Black truffle']
  },
  reptiles_amphibians: {
    name: 'Snakes, Lizards & Amphibians',
    shortName: 'Reptiles & Amphibians',
    desc: 'Crocodiles, snakes, lizards, chameleons, turtles, toads, and newts.',
    examples: ['Boa', 'Bullfrog', 'Box turtle', 'Basilisk', 'Black mamba']
  },
  nature_zones: {
    name: 'Biomes (Taiga, Desert, Tundra)',
    shortName: 'Biomes & Zones',
    desc: 'Steppes, savannas, jungles, tundra, forest-steppe, and polar ice.',
    examples: ['Bog', 'Boreal forest', 'Bushland', 'Bayou', 'Badlands']
  },
  islands_peninsulas: {
    name: 'Islands, Capes & Peninsulas',
    shortName: 'Islands & Capes',
    desc: 'Archipelagos, atolls, spits, capes, reefs, and remote islands.',
    examples: ['Borneo', 'Bali', 'Bermuda', 'Baffin Island', 'Balkan Peninsula']
  },
  minerals_gems: {
    name: 'Minerals, Stones & Gems',
    shortName: 'Gems & Minerals',
    desc: 'Precious stones, ores, granites, marble, gemstones, and quartz.',
    examples: ['Beryl', 'Basalt', 'Bloodstone', 'Bismuth', 'Black opal']
  },
  fossils_prehistoric: {
    name: 'Dinosaurs & Prehistoric Animals',
    shortName: 'Dinosaurs & Fossils',
    desc: 'Dinosaurs, mammoths, trilobites, saber-toothed cats, and fossils.',
    examples: ['Brontosaurus', 'Brachiosaurus', 'Baryonyx', 'Belemnite', 'Bison antiquus']
  },
  pets_domestic: {
    name: 'Pets & Animal Breeds',
    shortName: 'Pets & Breeds',
    desc: 'Dog and cat breeds, parrots, hamsters, rabbits, and aquarium fish.',
    examples: ['Bulldog', 'Beagle', 'Bengal cat', 'Budgie', 'Boxer']
  },
  waterfalls_geysers: {
    name: 'Waterfalls, Geysers & Springs',
    shortName: 'Waterfalls & Springs',
    desc: 'Mountain streams, hot springs, waterfalls, creeks, and lagoons.',
    examples: ['Brook', 'Bridalveil Fall', 'Boiling spring', 'Blue Lagoon', 'Beck']
  },
  constellations_stars: {
    name: 'Stars, Constellations & Night Sky',
    shortName: 'Stars & Night Sky',
    desc: 'Zodiac constellations, bright stars, nebulae, comets, and moon phases.',
    examples: ['Betelgeuse', 'Big Dipper', 'Bellatrix', 'Bootes', 'Barnard star']
  },

  // DIE 4 (20)
  cities: {
    name: 'Cities',
    shortName: 'Cities',
    desc: 'Cities anywhere in the world: capitals, megacities, historic and small towns.',
    examples: ['Berlin', 'Barcelona', 'Boston', 'Budapest', 'Brussels']
  },
  countries: {
    name: 'Countries',
    shortName: 'Countries',
    desc: 'Modern and historical sovereign states across all continents.',
    examples: ['Brazil', 'Belgium', 'Bulgaria', 'Belarus', 'Bolivia']
  },
  professions: {
    name: 'Professions',
    shortName: 'Professions',
    desc: 'Careers, jobs, trades, crafts, roles, and official titles.',
    examples: ['Baker', 'Barber', 'Biologist', 'Bartender', 'Builder']
  },
  landmarks_places: {
    name: 'Landmarks & Famous Buildings',
    shortName: 'Landmarks',
    desc: 'Monuments, castles, palaces, cathedrals, towers, and bridges.',
    examples: ['Big Ben', 'Brandenburg Gate', 'Brooklyn Bridge', 'Buckingham Palace', 'Basilica']
  },
  school_sciences: {
    name: 'School Subjects & Sciences',
    shortName: 'Sciences & Study',
    desc: 'Academic disciplines, sciences, school and university subjects.',
    examples: ['Biology', 'Botany', 'Biochemistry', 'Biophysics', 'Business']
  },
  nations_peoples: {
    name: 'Peoples, Nationalities & Residents',
    shortName: 'Peoples & Nations',
    desc: 'World peoples, ethnic groups, and residents of regions and nations.',
    examples: ['British', 'Brazilians', 'Bulgarians', 'Belgians', 'Basques']
  },
  historical_eras: {
    name: 'Historical Eras & Events',
    shortName: 'History & Eras',
    desc: 'Wars, revolutions, peace treaties, historical periods, and centuries.',
    examples: ['Bronze Age', 'Battle of Britain', 'Boston Tea Party', 'Byzantine Era', 'Baroque']
  },
  currencies_money: {
    name: 'Currencies, Money & Finance',
    shortName: 'Money & Currencies',
    desc: 'World currencies, coins, banking terms, loans, and securities.',
    examples: ['Baht', 'Bolivar', 'Bitcoin', 'Banknote', 'Budget']
  },
  city_places: {
    name: 'City Places & Landmarks',
    shortName: 'City Places',
    desc: 'Streets, squares, stations, parks, embankments, bridges, and plazas.',
    examples: ['Boulevard', 'Bank', 'Bakery', 'Bridge', 'Bus stop']
  },
  law_government: {
    name: 'Government, Law & Justice',
    shortName: 'Law & Government',
    desc: 'Constitutions, courts, elections, parliaments, codes, and civil rights.',
    examples: ['Bill', 'Ballot', 'Bail', 'Bureaucracy', 'Bankruptcy']
  },
  languages_scripts: {
    name: 'World Languages & Scripts',
    shortName: 'Languages',
    desc: 'Languages, dialects, alphabets, characters, runes, and grammar.',
    examples: ['Bengali', 'Basque', 'Bulgarian', 'Belarusian', 'Burmese']
  },
  famous_people: {
    name: 'Great Scientists & Leaders',
    shortName: 'Famous Figures',
    desc: 'Historical figures, generals, inventors, and Nobel laureates.',
    examples: ['Bohr', 'Bell', 'Beethoven', 'Bonaparte', 'Bismarck']
  },
  medical_health: {
    name: 'Medicine, Health & Anatomy',
    shortName: 'Medicine & Health',
    desc: 'Human organs, medications, diagnoses, medical tools, and doctors.',
    examples: ['Bandage', 'Bronchitis', 'Bacteria', 'Biceps', 'Blood test']
  },
  space_geography: {
    name: 'World Capitals & Megacities',
    shortName: 'World Capitals',
    desc: 'Major political and cultural capitals across every continent.',
    examples: ['Bangkok', 'Brasilia', 'Budapest', 'Bucharest', 'Bogota']
  },
  sea_ports_canals: {
    name: 'Sea Ports, Canals & Lighthouses',
    shortName: 'Ports & Canals',
    desc: 'Shipping canals, harbors, straits, shipyards, and piers.',
    examples: ['Bosporus', 'Baltiysk', 'Beirut port', 'Bremen', 'Bristol port']
  },
  museums_theatres: {
    name: 'Museums, Theaters & Galleries',
    shortName: 'Museums & Theaters',
    desc: 'Cultural institutions, opera houses, concert halls, and galleries.',
    examples: ['British Museum', 'Bolshoi Theater', 'Broadway', 'Biennale', 'Belvedere']
  },
  university_faculties: {
    name: 'Universities & Higher Education',
    shortName: 'Universities',
    desc: 'Academies, colleges, student life terms, degrees, and exams.',
    examples: ['Bachelor', 'Berkeley', 'Boston College', 'Board exam', 'Business school']
  },
  traditions_cultures: {
    name: 'Customs, Rituals & Folk Culture',
    shortName: 'Culture & Customs',
    desc: 'Wedding, folk, and family traditions, folklore, and etiquette.',
    examples: ['Blessing', 'Banquet', 'Bridal shower', 'Bar mitzvah', 'Ball']
  },
  continents_regions: {
    name: 'World Regions, States & Provinces',
    shortName: 'Regions & States',
    desc: 'Regions, states, territories, cantons, and historical provinces.',
    examples: ['Bavaria', 'Burgundy', 'Brittany', 'British Columbia', 'Bengal']
  },
  social_roles: {
    name: 'Family & Social Roles',
    shortName: 'Family & Society',
    desc: 'Relatives, family members, friends, coworkers, and social roles.',
    examples: ['Brother', 'Boss', 'Bride', 'Baby', 'Best friend']
  },

  // DIE 5 (20)
  toys_games: {
    name: 'Toys & Game Titles',
    shortName: 'Toys & Games',
    desc: 'Board, video, and outdoor games, building sets, dolls, and sports games.',
    examples: ['Barbie', 'Badminton', 'Bakugan', 'Billiards', 'Basketball']
  },
  sports: {
    name: 'Sports',
    shortName: 'Sports',
    desc: 'Olympic, team, individual, and extreme sporting disciplines.',
    examples: ['Biathlon', 'Boxing', 'Basketball', 'Badminton', 'Bobsled']
  },
  clothes_designers: {
    name: 'Clothing, Designers & Fashion Brands',
    shortName: 'Clothing & Brands',
    desc: 'Garments, footwear, accessories, fashion designers, and brands.',
    examples: ['Blouse', 'Blazer', 'Boots', 'Balenciaga', 'Burberry']
  },
  accessories_items: {
    name: 'Accessories, Jewelry & Watches',
    shortName: 'Accessories',
    desc: 'Jewelry, bags, watches, glasses, belts, hats, and style items.',
    examples: ['Bracelet', 'Brooch', 'Beret', 'Bandana', 'Bowtie']
  },
  music_instruments_artists: {
    name: 'Instruments, Musicians, Bands & Songs',
    shortName: 'Music & Bands',
    desc: 'Musical instruments, singers, composers, bands, and hit songs.',
    examples: ['Banjo', 'Bass guitar', 'Beatles', 'Beyonce', 'Bohemian Rhapsody']
  },
  hobbies_crafts: {
    name: 'Hobbies, Crafts & Creativity',
    shortName: 'Hobbies & Crafts',
    desc: 'Creative pastimes, collecting, handicrafts, and leisure.',
    examples: ['Batik', 'Beading', 'Bowling', 'Ballet', 'Birdwatching']
  },
  board_card_games: {
    name: 'Board & Card Games',
    shortName: 'Board Games',
    desc: 'Strategy games, chess, checkers, card games, solitaire, and tokens.',
    examples: ['Bridge', 'Blackjack', 'Bingo', 'Battleship', 'Backgammon']
  },
  winter_sports: {
    name: 'Winter Sports',
    shortName: 'Winter Sports',
    desc: 'Skiing, snowboarding, figure skating, hockey, and sledding.',
    examples: ['Biathlon', 'Bobsled', 'Bandy', 'Backcountry ski', 'Bob']
  },
  water_sports: {
    name: 'Water Sports & Swimming',
    shortName: 'Water Sports',
    desc: 'Swimming, surfing, diving, water polo, rowing, and sailing.',
    examples: ['Butterfly stroke', 'Breaststroke', 'Bodyboarding', 'Boating', 'Backstroke']
  },
  footwear_shoes: {
    name: 'Footwear & Shoes',
    shortName: 'Footwear',
    desc: 'Sneakers, boots, heels, loafers, sandals, flip-flops, and moccasins.',
    examples: ['Boots', 'Brogues', 'Ballet flats', 'Boat shoes', 'Birkenstocks']
  },
  fabrics_materials: {
    name: 'Fabrics, Textiles & Sewing',
    shortName: 'Fabrics & Sewing',
    desc: 'Silk, cotton, wool, lace, thread, buttons, and sewing patterns.',
    examples: ['Burlap', 'Batiste', 'Brocade', 'Buckram', 'Button']
  },
  sports_equipment: {
    name: 'Sports Equipment & Gear',
    shortName: 'Sports Gear',
    desc: 'Balls, rackets, dumbbells, barbells, bars, mats, and nets.',
    examples: ['Bat', 'Ball', 'Balance beam', 'Barbell', 'Boomerang']
  },
  dance_styles: {
    name: 'Dances & Choreography',
    shortName: 'Dance Styles',
    desc: 'Ballroom dances, modern styles, folk dances, and tango.',
    examples: ['Ballet', 'Bachata', 'Bolero', 'Breakdance', 'Boogie-woogie']
  },
  jewelry_precious: {
    name: 'Jewelry & Precious Items',
    shortName: 'Jewelry',
    desc: 'Rings, earrings, pendants, necklaces, tiaras, chains, and signets.',
    examples: ['Bracelet', 'Brooch', 'Beads', 'Bangle', 'Bar pin']
  },
  headwear_hats: {
    name: 'Hats, Headwear & Hairstyles',
    shortName: 'Headwear',
    desc: 'Hats, caps, sun hats, beanies, crowns, and stylish headwear.',
    examples: ['Beret', 'Bandana', 'Beanie', 'Bowler hat', 'Baseball cap']
  },
  bag_luggage: {
    name: 'Bags, Backpacks & Luggage',
    shortName: 'Bags & Luggage',
    desc: 'Briefcases, suitcases, clutches, gym bags, and duffels.',
    examples: ['Backpack', 'Briefcase', 'Bag', 'Baggage', 'Barrel bag']
  },
  team_sports: {
    name: 'Team Sports',
    shortName: 'Team Sports',
    desc: 'Soccer, volleyball, rugby, hockey, polo, and cricket.',
    examples: ['Basketball', 'Baseball', 'Badminton', 'Bandy', 'Bocce']
  },
  extreme_sports: {
    name: 'Extreme Sports & Adventure',
    shortName: 'Extreme Sports',
    desc: 'Skydiving, rafting, climbing, parkour, skateboarding, wakeboarding.',
    examples: ['BASE jumping', 'Bungee jumping', 'Bouldering', 'BMX', 'Boardercross']
  },
  outdoor_activities: {
    name: 'Camping, Hiking & Fishing',
    shortName: 'Camping & Fishing',
    desc: 'Tents, fishing rods, campfires, sleeping bags, compasses, trails.',
    examples: ['Bait', 'Backpack', 'Bonfire', 'Binoculars', 'Bivouac']
  },
  fitness_gym: {
    name: 'Fitness, Workouts & Gymnastics',
    shortName: 'Fitness & Gym',
    desc: 'Exercises, gym machines, stretching, cardio, yoga, and pilates.',
    examples: ['Burpee', 'Bodybuilding', 'Bench press', 'Barbell curl', 'Balance training']
  },

  // DIE 6 (20)
  movies_tv_actors: {
    name: 'Movies, TV Shows, Actors & Hosts',
    shortName: 'Movies & Actors',
    desc: 'Films, series, talk shows, cartoons, actors, actresses, and hosts.',
    examples: ['Batman', 'Braveheart', 'Breaking Bad', 'Brad Pitt', 'Bill Murray']
  },
  books_authors: {
    name: 'Book Titles & Authors',
    shortName: 'Books & Authors',
    desc: 'Novels, stories, poems, literary works, writers, and poets.',
    examples: ['Bulgakov', 'Byron', 'Brave New World', 'Beowulf', 'Bradbury']
  },
  fairytales_heroes: {
    name: 'Fairy-Tale, Folk & Mythical Heroes',
    shortName: 'Fairy-Tale Heroes',
    desc: 'Heroes of fairy tales, legends, mythology, gods, and folk creatures.',
    examples: ['Baba Yaga', 'Beauty', 'Bambi', 'Beowulf', 'Boggart']
  },
  cartoons_series: {
    name: 'Cartoons & Animation',
    shortName: 'Cartoons',
    desc: 'Animated movies, cartoon series, classic and modern animation.',
    examples: ['Bambi', 'Boss Baby', 'Batman', 'Baloo', 'Bugs Bunny']
  },
  video_games_heroes: {
    name: 'Video Games & Characters',
    shortName: 'Video Games',
    desc: 'Video games, esports titles, and iconic game characters.',
    examples: ['Brawl Stars', 'Bowser', 'Bioshock', 'Bloodborne', 'Bayonetta']
  },
  celebrations_customs: {
    name: 'Holidays, Traditions & Events',
    shortName: 'Holidays & Events',
    desc: 'Calendar, folk, and national holidays, ceremonies, and festivals.',
    examples: ['Ball', 'Banquet', 'Birthday', 'Boxing Day', 'Biennale']
  },
  superheroes_comics: {
    name: 'Superheroes, Comics & Villains',
    shortName: 'Superheroes',
    desc: 'Marvel, DC, manga characters, superpowers, and graphic novels.',
    examples: ['Batman', 'Black Panther', 'Bane', 'Blade', 'Beast']
  },
  detectives_mysteries: {
    name: 'Detectives, Mysteries & Thrillers',
    shortName: 'Mysteries',
    desc: 'Detectives, spies, secret orders, investigations, and whodunits.',
    examples: ['Baker Street', 'Bond', 'Bourne', 'Bruce Wayne', 'Baskerville']
  },
  music_genres_bands: {
    name: 'Music Genres & Rock Bands',
    shortName: 'Genres & Bands',
    desc: 'Rock, jazz, pop, rap, classical music, and famous bands.',
    examples: ['Blues', 'Beatles', 'Black Sabbath', 'Bee Gees', 'Bluegrass']
  },
  theatre_plays: {
    name: 'Theater Plays, Operas & Ballets',
    shortName: 'Theater & Plays',
    desc: 'Stage plays, dramas, vaudeville, stagecraft, and backstage.',
    examples: ['Boris Godunov', 'Ballet', 'Broadway', 'Barber of Seville', 'Balcony']
  },
  art_styles_artists: {
    name: 'Painters, Artworks & Art Styles',
    shortName: 'Art & Painters',
    desc: 'Portraits, landscapes, impressionism, avant-garde, sculpture.',
    examples: ['Botticelli', 'Baroque', 'Banksy', 'Bruegel', 'Brushwork']
  },
  folklore_legends: {
    name: 'Myths, Epics & Legends',
    shortName: 'Myths & Legends',
    desc: 'Greek, Norse, and Slavic myths, folklore epics, and legends.',
    examples: ['Beowulf', 'Bastet', 'Brahma', 'Baldur', 'Berserker']
  },
  tv_shows_programs: {
    name: 'TV Shows, Game Shows & Series',
    shortName: 'TV Shows',
    desc: 'Reality shows, quiz shows, sitcoms, morning shows, and talk shows.',
    examples: ['Breaking Bad', 'Big Brother', 'Brooklyn 99', 'Bones', 'Black Mirror']
  },
  sci_fi_fantasy: {
    name: 'Sci-Fi, Fantasy & Fictional Worlds',
    shortName: 'Sci-Fi & Fantasy',
    desc: 'Space operas, elves, dragons, robots, time travel, and magic.',
    examples: ['Bilbo', 'Blade Runner', 'Battlestar', 'Boba Fett', 'Balrog']
  },
  poetry_poems: {
    name: 'Poetry, Poems & Great Poets',
    shortName: 'Poetry & Poets',
    desc: 'Verses, rhymes, ballads, sonnets, and classic poets.',
    examples: ['Byron', 'Blake', 'Brodsky', 'Burns', 'Ballad']
  },
  circus_magic: {
    name: 'Circus, Magic & Illusions',
    shortName: 'Circus & Magic',
    desc: 'Acrobats, jugglers, magicians, clowns, tamers, and circus ring.',
    examples: ['Balancing act', 'Big top', 'Balloon animal', 'Baton', 'Blindfold trick']
  },
  cinema_professions: {
    name: 'Cinema & Film Production',
    shortName: 'Filmmaking',
    desc: 'Directing, VFX, stunts, makeup, screenwriting, and film sets.',
    examples: ['Blockbuster', 'Boom mic', 'Backstage', 'Biopic', 'Body double']
  },
  carnivals_festivals: {
    name: 'Carnivals, Festivals & Fairs',
    shortName: 'Festivals',
    desc: 'Masquerades, street parades, open-air concerts, and fairs.',
    examples: ['Brazilian carnival', 'Biennale', 'Bazaar', 'Burning Man', 'Balloon fest']
  },
  board_rpg_quests: {
    name: 'Quests, Adventures & RPGs',
    shortName: 'Quests & RPGs',
    desc: 'D&D, tabletop adventures, escape rooms, heroes, and dungeons.',
    examples: ['Boss', 'Bard', 'Berserker', 'Buckler', 'Battleaxe']
  },
  comedy_humor: {
    name: 'Comedy, Humor & Satire',
    shortName: 'Comedy & Humor',
    desc: 'Stand-up, sketches, jokes, parodies, satire, and comedy shows.',
    examples: ['Banter', 'Burlesque', 'Benny Hill', 'Blunder', 'Black comedy']
  },
  ...EXTRA_CATEGORIES_EN
};

export const UI_STRINGS = {
  ru: {
    htmlLang: 'ru',
    docTitle: 'Ловлю на слове! — Настольная игра',
    docDesc: 'Электронный помощник для настольной игры «Ловлю на слове!» (Стиль Жизни): броски кубиков, таймер 90 сек, карточки букв, Wake Lock, звуки и учёт кристаллов.',
    brandTitle: 'Ловлю на слове!',
    brandTitleTooltip: 'Выйти на главный экран',
    brandTitleHomeTooltip: 'Ловлю на слове!',
    langBtnText: 'RU',
    langBtnTooltip: 'Switch to English (Переключить на английский)',
    settingsBtnTooltip: 'Настройки',
    backBtn: 'Назад',
    // Screen 1: Home
    homeTagline: 'Настольная игра слов и скорости',
    homeStartGameCta: 'Начать игру',
    homeSavedPartyTitle: (round) => `Текущая партия · Раунд ${round}`,
    homeResumeBtn: 'Продолжить партию',
    homeDeletePartyTitle: 'Удалить сохранённую партию',
    homeNewGameBtn: 'Новая игра',
    homePartyDeletedToast: 'Сохранённая партия удалена',
    // Screen 2: Match Settings
    setupScreenTitle: 'Настройки партии',
    setupScreenSub: 'Выберите цель и время раунда',
    homeGoalLabel: 'Кристаллов до победы',
    homeTimerLabel: 'Время на раунд',
    setupGoalFast: 'Быстрая',
    setupGoalStd: 'Стандарт',
    setupGoalLong: 'Долгая',
    setupTimerFast: 'Быстро',
    setupTimerStd: 'Классика',
    setupTimerRelax: 'Спокойно',
    setupNextPlayersCta: 'Далее · Игроки',
    // Screen 3: Players
    stagePlayersTitle: 'Настройка игроков',
    stagePlayersCount: (n) => `${n} из 6`,
    stagePlayersHint: 'Нажмите «1-й», чтобы выбрать, кто ходит первым',
    savedBtn: 'Сохранённые',
    savedPlayersBtn: (n) => `Сохранённые (${n})`,
    addPlayerBtn: 'Добавить игрока',
    rosterAddBtn: 'Добавить',
    playerPlaceholder: 'Имя игрока',
    defaultPlayerName: (n) => `Игрок ${n}`,
    firstBadge: '👑 1-й',
    makeFirstBtn: '1-й',
    firstPlayerTitle: 'Ходит первым в раунде',
    removeBtnTitle: 'Удалить',
    toDiceCta: 'Бросить кубики',
    // Screen 4: Dice
    roundChip: (r) => `Раунд ${r}`,
    roundShortChip: (r) => `Раунд ${r}`,
    rollAllDice: 'Бросить',
    allPickedLabel: 'Все темы выбраны!',
    rerollDieTitle: 'Перебросить кубик',
    allFacesTitle: (count) => `Все ${count} ${ruFacesWord(count)}`,
    infoExamplesTitle: 'Описание и примеры',
    pickBtn: 'Выбрать',
    unpickBtn: 'Отменить выбор',
    freeDie: 'Не выбран',
    ctaToBrief: 'Открыть букву раунда',
    ctaWaitingPicks: (n) => `Осталось выбрать тем: ${n}`,
    // Screen 5: Round Brief & Letter Reveal
    briefTitle: (r) => `Раунд ${r}`,
    briefSubtitle: 'Буква и темы игроков',
    briefLimitsLine: (n) => `Своя тема — до 3 слов · Чужие — всего до ${n}`,
    compositeLetterLabel: 'Составная буква',
    roundLetterLabel: 'Буква раунда',
    anyOfLetters: (list) => `На любую из: ${list}`,
    wordsStartingWith: (l) => `Слова на букву «${l}»`,
    deckCount: (n) => `Колода ${n}/21`,
    tapToChangeLetter: 'Нажмите, чтобы вытянуть другую',
    startTimerCta: (sec) => `Запустить таймер · ${sec} сек`,
    // Screen 6: Active Timer
    timerTitle: (r) => `Раунд ${r} · Время идёт`,
    timerPausedLabel: 'Пауза',
    timerDoneLabel: 'Время вышло!',
    startBtn: 'Старт',
    restartBtn: 'Ещё раз',
    pauseBtn: 'Пауза',
    add15sBtn: '+15 сек',
    secSuffix: ' сек',
    tabletopLimitsHint: (n) => `Своя тема — до 3 слов · Чужие — всего до ${n}`,
    upTo3Words: 'до 3 слов',
    notPicked: 'Не выбрана',
    toScoringCta: 'Перейти к подсчёту очков',
    toScoringDoneCta: 'Время вышло · Подсчёт очков',
    // Screen 7: Scoring
    scoringTitle: (r) => `Раунд ${r} · Очки`,
    scoringTurnTitle: (avatar, name) => `Первым читает слова: ${avatar} ${name}`,
    scoringTurnSub: '+1 💎 за слово, которого нет у соперников',
    roundDeltaLabel: (n) => `+${n} за раунд`,
    roundTotalBadge: (n) => `+${n} 💎 за раунд`,
    targetLabel: (n) => `Цель: ${n} 💎`,
    noTopic: 'Без темы',
    addCrystalTitle: 'Добавить +1 кристалл',
    inRoundShort: 'Раунд',
    totalShort: 'Всего',
    nextRoundCta: (n) => `Следующий раунд (${n})`,
    toVictoryCta: 'Объявить победителя 🏆',
    // Stage 7: Victory
    victoryKicker: 'Победитель партии',
    victorySubtitle: (c, target) => `Собрано ${c} 💎 (цель — ${target})`,
    victoryRankingTitle: 'Итоговая таблица',
    playAgainSameBtn: 'Сыграть ещё раз',
    backHomeBtn: 'На главный экран',
    // Standalone Timer
    standaloneTitle: 'Автономный таймер',
    standaloneDesc: 'Для игры с физическими кубиками — гонг и вибрация.',
    resetTimerBtn: (s) => `Сбросить на ${s} сек`,
    dur60: '60 сек',
    dur90: '90 сек',
    dur120: '120 сек',
    // Symbols Library
    symbolsLibTitle: (total) => `Справочник · ${total} тем`,
    symbolsLibDesc: (facesPerDie) => `6 кубиков × ${facesPerDie} ${ruFacesWord(facesPerDie)}. Нажмите на тему для примеров.`,
    facesCountLabel: (title, count) => `${title} (${count})`,
    symbolsSearchPlaceholder: 'Поиск темы или примера...',
    symbolsFilterAll: (n) => `Все (${n})`,
    symbolsFilterHome: 'Дом и быт',
    symbolsFilterEmotions: 'Эмоции',
    symbolsFilterTrends: 'Тренды',
    symbolsFilterFamily: 'Семья',
    symbolsEmptyText: 'По вашему запросу темы не найдены.',
    symbolsResetFilterBtn: 'Сбросить фильтр',
    // Settings Modal
    settingsTitle: 'Настройки',
    settingsGroupGuide: 'Игра и справка',
    settingsRulesTitle: 'Правила игры',
    settingsRulesDesc: 'Ход раунда, лимиты слов и кристаллы',
    settingsSymbolsTitle: 'Справочник 192 тем',
    settingsSymbolsDesc: 'Все 6 кубиков с примерами слов',
    settingsTimerTitle: 'Автономный таймер',
    settingsTimerDesc: 'Отдельный таймер для игры с физическими кубиками',
    settingsGroupTheme: 'Оформление',
    settingsThemeLight: 'Светлая',
    settingsThemeDark: 'Тёмная',
    settingsGroupPrefs: 'Комфорт и защита',
    settingsSoundTitle: 'Звуковые эффекты',
    settingsSoundDesc: 'Бросок кубиков, гонг таймера и кристаллы',
    settingsHapticsTitle: 'Тактильная отдача',
    settingsHapticsDesc: 'Вибрация при нажатиях и окончании времени',
    settingsWakeLockTitle: 'Экран всегда включён',
    settingsWakeLockDesc: 'Не гаснет во время раунда (Wake Lock)',
    settingsGuardTitle: 'Защита от перезагрузки',
    settingsGuardDesc: 'Предотвращает случайный сброс и свайп назад',
    settingsGroupPwa: 'Автономная работа и установка',
    pwaStatusStandalone: 'Установлено · Автономный режим активен',
    pwaStatusOnline: 'Готово к установке · Работает без интернета',
    pwaStatusOffline: 'Офлайн-режим · Используются сохранённые файлы',
    settingsInstallBtn: 'Установить на устройство',
    settingsInstalledBtn: 'Приложение установлено ✓',
    settingsReinstallBtn: 'Переустановить (сохранения останутся)',
    settingsReinstallingBtn: 'Обновление файлов...',
    settingsIsolationNote: 'Кэш и сохранения изолированы только для этой игры — другие программы на GitHub Pages не затрагиваются.',
    reinstallOfflineErr: 'Нет интернета. Переустановка доступна при подключении к сети.',
    reinstallProgress: 'Сохраняем данные, обновляем кэш игры...',
    reinstallFailErr: 'Не удалось обновить кэш. Попробуйте ещё раз.',
    // Toasts
    toastBackGuard: 'Нажмите «Назад» ещё раз или используйте логотип для выхода',
    toastWakeLockUnsupported: 'Wake Lock не поддерживается этим браузером',
    toastOfflineReady: 'Офлайн-режим готов',
    // Rules Modal
    rulesModalTitle: 'Официальные правила игры',
    rulesGoalHeading: 'Цель игры',
    rulesGoalText: 'Первым набрать победные кристаллы (стандарт: 15 кристаллов), придумывая слова на заданную букву и ловя соперников на слове!',
    rulesRoundHeading: 'Ход раунда',
    rulesRoundLi1: '<strong>Бросок 6 кубиков:</strong> Первый игрок бросает все 6 кубиков и выбирает один символ. Далее игроки по очереди выбирают по одному кубику.',
    rulesRoundLi2: '<strong>Буква и 90 секунд:</strong> Открывается жетон с буквой раунда и запускается таймер. За 90 секунд игроки тайно записывают слова за ширмой.',
    rulesRoundLi3: '<strong>Лимит слов:</strong> Для своего символа — не более <strong>3 слов</strong>. Для символов соперников — суммарно столько слов, сколько игроков участвует в партии.',
    rulesRoundLi4: '<strong>Ловля на слове:</strong> Игроки зачитывают слова. Если соперник написал такое же, он кричит «Поймал на слове!» и слово вычёркивается. За каждое уникальное слово: +1 кристалл 💎.',
    rulesCompositeHeading: 'Составные жетоны букв',
    rulesCompositeText: 'Если открылся жетон с несколькими буквами (например: <strong>Е, Ё, Ж</strong> или <strong>И, Й</strong> или <strong>Э, Ю, Я</strong>), можно писать слова на любую из них!',
    rulesGotItBtn: 'Понятно',
    // Install Guide Modal
    iosTitle: 'Установка на iPhone / iPad',
    iosIntro: 'Чтобы игра работала на весь экран и полностью без интернета:',
    iosStep1: 'Нажмите кнопку <strong>«Поделиться»</strong> (квадрат со стрелкой вверх) на нижней панели Safari.',
    iosStep2: 'Пролистайте меню вниз и выберите <strong>«На экран „Домой“»</strong>.',
    iosStep3: 'Нажмите <strong>«Добавить»</strong> в правом верхнем углу.',
    genericInstallTitle: 'Установка приложения',
    genericInstallIntro: 'Установите игру на устройство для автономной работы без интернета:',
    genericStep1: 'Откройте меню браузера (три точки <strong>⋮</strong> или значок установки в адресной строке).',
    genericStep2: 'Выберите <strong>«Установить приложение»</strong> или <strong>«Добавить на главный экран»</strong>.',
    genericStep3: 'После установки игра будет открываться как отдельное приложение офлайн.',
    // Other Modals
    symbolAcceptHeading: 'Что засчитывается:',
    symbolExamplesHeading: 'Примеры подходящих слов:',
    closeBtn: 'Закрыть',
    diceFacesTitle: (id, count) => `Кубик #${id}: ${count} ${ruFacesWord(count)}`,
    diceFacesSubtitle: 'Нажмите на грань, чтобы выбрать её вручную',
    diceFaceActive: '✓ Выбрана',
    diceFacePick: 'Выбрать',
    doneBtn: 'Готово',
    rosterTitle: 'Сохранённые игроки',
    rosterEmpty: 'Список пуст. Имена игроков сохраняются автоматически при игре!',
    rosterAlreadyIn: 'Уже в партии',
    rosterSaved: 'Из прошлых игр',
    exitModalTitle: 'Выйти на главный экран?',
    exitModalBodyActive: 'Точно хотите выйти? Текущая партия сохранится — вы сможете продолжить её позже.',
    exitModalBodySimple: 'Точно хотите вернуться на главный экран?',
    exitStayBtn: 'Остаться',
    exitConfirmBtn: 'Выйти'
  },
  en: {
    htmlLang: 'en',
    docTitle: 'Catch the Word! — Board Game Companion',
    docDesc: 'Digital companion for the "Catch the Word!" board game: 6 topic dice, 90s sand timer, letter tiles, Wake Lock, sounds & haptics, and crystal score tracker.',
    brandTitle: 'Catch the Word!',
    brandTitleTooltip: 'Exit to main screen',
    brandTitleHomeTooltip: 'Catch the Word!',
    langBtnText: 'EN',
    langBtnTooltip: 'Переключить на русский (Switch to Russian)',
    settingsBtnTooltip: 'Settings',
    backBtn: 'Back',
    // Screen 1: Home
    homeTagline: 'Fast-paced tabletop word party game',
    homeStartGameCta: 'Start Game',
    homeSavedPartyTitle: (round) => `Current Game · Round ${round}`,
    homeResumeBtn: 'Resume Game',
    homeDeletePartyTitle: 'Delete saved game',
    homeNewGameBtn: 'New Game',
    homePartyDeletedToast: 'Saved game deleted',
    // Screen 2: Match Settings
    setupScreenTitle: 'Match Settings',
    setupScreenSub: 'Choose crystal goal and round timer',
    homeGoalLabel: 'Crystals to Win',
    homeTimerLabel: 'Round Timer',
    setupGoalFast: 'Quick',
    setupGoalStd: 'Standard',
    setupGoalLong: 'Long',
    setupTimerFast: 'Fast',
    setupTimerStd: 'Classic',
    setupTimerRelax: 'Relaxed',
    setupNextPlayersCta: 'Next · Players',
    // Screen 3: Players
    stagePlayersTitle: 'Player Setup',
    stagePlayersCount: (n) => `${n} of 6`,
    stagePlayersHint: 'Tap “1st” to choose who goes first',
    savedBtn: 'Saved',
    savedPlayersBtn: (n) => `Saved (${n})`,
    addPlayerBtn: 'Add Player',
    rosterAddBtn: 'Add',
    playerPlaceholder: 'Player name',
    defaultPlayerName: (n) => `Player ${n}`,
    firstBadge: '👑 1st',
    makeFirstBtn: '1st',
    firstPlayerTitle: 'Goes first in the round',
    removeBtnTitle: 'Remove',
    toDiceCta: 'Roll the Dice',
    // Screen 4: Dice
    roundChip: (r) => `Round ${r}`,
    roundShortChip: (r) => `Round ${r}`,
    rollAllDice: 'Roll',
    allPickedLabel: 'All topics picked!',
    rerollDieTitle: 'Reroll this die',
    allFacesTitle: (count) => `All ${count} faces`,
    infoExamplesTitle: 'Info & examples',
    pickBtn: 'Pick',
    unpickBtn: 'Cancel selection',
    freeDie: 'Unused',
    ctaToBrief: 'Reveal Round Letter',
    ctaWaitingPicks: (n) => `Topics left to pick: ${n}`,
    // Screen 5: Round Brief & Letter Reveal
    briefTitle: (r) => `Round ${r}`,
    briefSubtitle: 'Round letter & player topics',
    briefLimitsLine: (n) => `Your topic: up to 3 words · Others: up to ${n} total`,
    compositeLetterLabel: 'Composite Letter',
    roundLetterLabel: 'Round Letter',
    anyOfLetters: (list) => `Start with any: ${list}`,
    wordsStartingWith: (l) => `Words starting with “${l}”`,
    deckCount: (n) => `Deck ${n}/21`,
    tapToChangeLetter: 'Tap tile to draw another',
    startTimerCta: (sec) => `Start Timer · ${sec} sec`,
    // Screen 6: Active Timer
    timerTitle: (r) => `Round ${r} · Timer`,
    timerPausedLabel: 'Paused',
    timerDoneLabel: "Time's up!",
    startBtn: 'Start',
    restartBtn: 'Restart',
    pauseBtn: 'Pause',
    add15sBtn: '+15 sec',
    secSuffix: ' sec',
    tabletopLimitsHint: (n) => `Your topic: up to 3 words · Others: up to ${n} total`,
    upTo3Words: 'up to 3 words',
    notPicked: 'Not picked',
    toScoringCta: 'Go to Score Count',
    toScoringDoneCta: "Time's Up · Count Score",
    // Screen 7: Scoring
    scoringTitle: (r) => `Round ${r} · Score`,
    scoringTurnTitle: (avatar, name) => `Reads words first: ${avatar} ${name}`,
    scoringTurnSub: '+1 💎 for each word nobody else wrote',
    roundDeltaLabel: (n) => `+${n} this round`,
    roundTotalBadge: (n) => `+${n} 💎 this round`,
    targetLabel: (n) => `Goal: ${n} 💎`,
    noTopic: 'No topic',
    addCrystalTitle: 'Add +1 crystal',
    inRoundShort: 'Round',
    totalShort: 'Total',
    nextRoundCta: (n) => `Next Round (${n})`,
    toVictoryCta: 'See Winner 🏆',
    // Stage 7: Victory
    victoryKicker: 'Game Winner',
    victorySubtitle: (c, target) => `Collected ${c} 💎 (goal: ${target})`,
    victoryRankingTitle: 'Final Standings',
    playAgainSameBtn: 'Play Again',
    backHomeBtn: 'Main Screen',
    // Standalone Timer
    standaloneTitle: 'Standalone Timer',
    standaloneDesc: 'For playing with physical dice — chime and haptics.',
    resetTimerBtn: (s) => `Reset to ${s} sec`,
    dur60: '60 sec',
    dur90: '90 sec',
    dur120: '120 sec',
    // Symbols Library
    symbolsLibTitle: (total) => `Reference · ${total} Topics`,
    symbolsLibDesc: (facesPerDie) => `6 dice × ${facesPerDie} faces. Tap any topic for examples.`,
    facesCountLabel: (title, count) => `${title} (${count})`,
    symbolsSearchPlaceholder: 'Search topic or example...',
    symbolsFilterAll: (n) => `All (${n})`,
    symbolsFilterHome: 'Home',
    symbolsFilterEmotions: 'Emotions',
    symbolsFilterTrends: 'Trends',
    symbolsFilterFamily: 'Family',
    symbolsEmptyText: 'No topics match your search.',
    symbolsResetFilterBtn: 'Reset Filter',
    // Settings Modal
    settingsTitle: 'Settings',
    settingsGroupGuide: 'Game & Reference',
    settingsRulesTitle: 'Game Rules',
    settingsRulesDesc: 'Round flow, word limits, and scoring',
    settingsSymbolsTitle: '192 Topics Reference',
    settingsSymbolsDesc: 'Browse all 6 dice with word examples',
    settingsTimerTitle: 'Standalone Timer',
    settingsTimerDesc: 'Dedicated timer for playing with physical dice',
    settingsGroupTheme: 'Appearance',
    settingsThemeLight: 'Light',
    settingsThemeDark: 'Dark',
    settingsGroupPrefs: 'Comfort & Protection',
    settingsSoundTitle: 'Sound Effects',
    settingsSoundDesc: 'Dice roll, timer gong, and crystal chimes',
    settingsHapticsTitle: 'Haptic Feedback',
    settingsHapticsDesc: 'Vibration on taps and timer end',
    settingsWakeLockTitle: 'Keep Screen Awake',
    settingsWakeLockDesc: 'Prevent display sleep during play (Wake Lock)',
    settingsGuardTitle: 'Accidental Reload Guard',
    settingsGuardDesc: 'Prevents accidental refresh and swipe-back exit',
    settingsGroupPwa: 'Offline App & Install',
    pwaStatusStandalone: 'Installed · Offline standalone mode active',
    pwaStatusOnline: 'Ready to install · Works offline without internet',
    pwaStatusOffline: 'Offline mode · Running from cached files',
    settingsInstallBtn: 'Install on Device',
    settingsInstalledBtn: 'App Installed ✓',
    settingsReinstallBtn: 'Reinstall (Keep All Saves)',
    settingsReinstallingBtn: 'Updating app files...',
    settingsIsolationNote: 'Cache and saves are strictly scoped to this game — other apps on GitHub Pages stay untouched.',
    reinstallOfflineErr: 'No internet connection. Reinstalling requires being online.',
    reinstallProgress: 'Preserving saves & refreshing game cache...',
    reinstallFailErr: 'Could not refresh cache. Please try again.',
    // Toasts
    toastBackGuard: 'Press Back again or tap the logo to exit',
    toastWakeLockUnsupported: 'Wake Lock is not supported by this browser',
    toastOfflineReady: 'Offline mode ready',
    // Rules Modal
    rulesModalTitle: 'Official Game Rules',
    rulesGoalHeading: 'Objective',
    rulesGoalText: 'Be the first to collect the target crystals (standard: 15) by writing words for the round letter and catching opponents!',
    rulesRoundHeading: 'Round Flow',
    rulesRoundLi1: '<strong>Roll 6 Dice:</strong> The first player rolls all 6 dice and picks one symbol. Players then take turns picking one die each.',
    rulesRoundLi2: '<strong>Letter & 90 Seconds:</strong> Reveal a round letter tile and start the timer. Write words secretly behind your screen.',
    rulesRoundLi3: '<strong>Word Limits:</strong> Up to <strong>3 words</strong> for your own symbol. For opponents’ symbols, up to as many words total as there are players.',
    rulesRoundLi4: '<strong>Catching Words:</strong> Read words aloud in turn. If an opponent wrote the same word, they shout "Caught You!" and both cross it out. Each unique word scores +1 crystal 💎.',
    rulesCompositeHeading: 'Composite Letter Tiles',
    rulesCompositeText: 'If a tile shows multiple letters (e.g. <strong>J, K</strong> or <strong>X, Y, Z</strong>), you may write words starting with any of them!',
    rulesGotItBtn: 'Got It',
    // Install Guide Modal
    iosTitle: 'Install on iPhone / iPad',
    iosIntro: 'Install for full-screen standalone play with zero internet needed:',
    iosStep1: 'Tap the <strong>Share</strong> button (square with upward arrow) in Safari.',
    iosStep2: 'Scroll down and tap <strong>Add to Home Screen</strong>.',
    iosStep3: 'Tap <strong>Add</strong> in the top-right corner.',
    genericInstallTitle: 'Install App',
    genericInstallIntro: 'Install this game on your device for full offline play:',
    genericStep1: 'Open your browser menu (three dots <strong>⋮</strong> or install icon in the address bar).',
    genericStep2: 'Choose <strong>Install App</strong> or <strong>Add to Home Screen</strong>.',
    genericStep3: 'Launch directly from your home screen anytime, even offline.',
    // Other Modals
    symbolAcceptHeading: 'What counts:',
    symbolExamplesHeading: 'Example matching words:',
    closeBtn: 'Close',
    diceFacesTitle: (id, count) => `Die #${id}: ${count} Faces`,
    diceFacesSubtitle: 'Tap any face to select it manually',
    diceFaceActive: '✓ Selected',
    diceFacePick: 'Pick',
    doneBtn: 'Done',
    rosterTitle: 'Saved Players',
    rosterEmpty: 'List is empty. Player names save automatically as you play!',
    rosterAlreadyIn: 'Already in game',
    rosterSaved: 'From past games',
    exitModalTitle: 'Exit to Main Screen?',
    exitModalBodyActive: 'Are you sure you want to leave? Your current game will be saved so you can resume later.',
    exitModalBodySimple: 'Are you sure you want to return to the main screen?',
    exitStayBtn: 'Stay',
    exitConfirmBtn: 'Exit'
  }
};

