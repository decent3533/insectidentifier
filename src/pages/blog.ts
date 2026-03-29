import { pageShell } from '../lib/layout'

export const BLOG_POSTS = [
  {
    slug: 'how-to-identify-dangerous-spiders',
    emoji: '🕷️', cat: 'Spider ID', readTime: '8 min',
    date: 'March 18, 2025',
    title: 'How to Identify the 10 Most Dangerous Spiders in North America',
    excerpt: 'From black widows to brown recluses — learn the key visual features that distinguish dangerous spiders from harmless ones before your next outdoor adventure.',
    content: `<p>North America is home to thousands of spider species, but only a handful pose a genuine risk to humans. Knowing how to visually distinguish dangerous spiders from harmless ones is an essential skill for hikers, gardeners, and homeowners alike.</p>
    <h3>1. Black Widow (<em>Latrodectus mactans</em>)</h3>
    <p>The most iconic dangerous spider in North America. Look for: jet-black body, bulbous abdomen, and the distinctive red hourglass marking on the underside. Females are 1.5 inches including legs. Males are smaller and less dangerous. Found in woodpiles, garages, and under outdoor furniture.</p>
    <h3>2. Brown Recluse (<em>Loxosceles reclusa</em>)</h3>
    <p>Identified by the violin-shaped marking on the cephalothorax (dark brown "fiddle" pointing toward the abdomen). Six eyes arranged in three pairs — most spiders have eight. Pale to dark brown color. Found in undisturbed areas like closets, attics, and cardboard boxes. <a href="/spider-identifier">Use our Spider Identifier</a> to confirm a suspected brown recluse sighting.</p>
    <h3>3. Hobo Spider (<em>Eratigena agrestis</em>)</h3>
    <p>Funnel-shaped webs in grass or corners. Brown with chevron patterns on abdomen. Common in the Pacific Northwest. Historically considered medically significant, though recent research has reduced concern about its venom toxicity.</p>
    <h3>4. Yellow Sac Spider (<em>Cheiracanthium inclusum</em>)</h3>
    <p>Small (1/4–3/8 inch), pale yellow to white. Often the culprit behind unexplained bites at night. Found indoors in high corners near walls and ceilings. Bites cause mild to moderate pain and occasional skin irritation.</p>
    <h3>Safety Tips</h3>
    <ul>
      <li>Never handle an unknown spider with bare hands</li>
      <li>Shake out shoes and clothing left outdoors</li>
      <li>Wear gloves when moving woodpiles or boxes</li>
      <li>Use a flashlight when working in dark spaces</li>
      <li>If bitten, capture the spider if safe to do so, then seek medical care</li>
    </ul>
    <p>For instant identification, upload a photo to our <a href="/spider-identifier">free AI Spider Identifier</a>. If you've been bitten, check our <a href="/bug-bite-identifier">Bug Bite Identifier</a> for first aid guidance.</p>`
  },
  {
    slug: 'common-garden-insects',
    emoji: '🐛', cat: 'Insect ID', readTime: '10 min',
    date: 'March 12, 2025',
    title: '50 Common Garden Insects: Friend or Foe?',
    excerpt: 'Not all garden insects are pests. Discover which bugs actively protect your plants and which ones require careful management to keep your garden thriving.',
    content: `<p>Before reaching for the pesticide spray, it's worth knowing whether the insect you've spotted is actually helping or hurting your garden. Roughly 97% of all insect species are either beneficial or completely neutral — genuine pests are the exception, not the rule.</p>
    <h3>Beneficial Insects (Your Allies)</h3>
    <p><strong>Ladybugs (<em>Coccinellidae</em>)</strong> — Each ladybug can consume up to 5,000 aphids in a lifetime. Recognizable by their red-and-black spotted shells. Encourage them by planting dill, fennel, and yarrow. Use our <a href="/insect-identifier">Insect Identifier</a> to confirm you have ladybugs and not their look-alike pests.</p>
    <p><strong>Ground Beetles (<em>Carabidae</em>)</strong> — Nocturnal hunters that prey on slugs, caterpillars, and soil-dwelling pests. Dark, shiny, fast-moving. Provide habitat with a layer of mulch or stone.</p>
    <p><strong>Lacewings (<em>Chrysopidae</em>)</strong> — Delicate green or brown wings, golden eyes. Larvae are voracious aphid predators nicknamed "aphid lions." Attracted by sweet alyssum and coriander.</p>
    <p><strong>Parasitic Wasps</strong> — Tiny and rarely noticed, these wasps lay eggs inside caterpillars and aphids, controlling pest populations naturally. Plant nectar-rich flowers to attract them.</p>
    <h3>Common Pest Insects</h3>
    <p><strong>Aphids</strong> — Tiny soft-bodied insects that cluster on new growth and undersides of leaves. Sticky honeydew residue is a telltale sign. Control with a strong blast of water or introduce ladybugs.</p>
    <p><strong>Colorado Potato Beetle (<em>Leptinotarsa decemlineata</em>)</strong> — Yellow with black stripes, devastating to Solanaceae family plants. Hand-pick eggs (orange clusters on leaf undersides) and adults.</p>
    <p>Use our <a href="/insect-identifier">free Insect Identifier</a> to quickly determine whether that mystery bug is a friend or foe before taking action. Also see our <a href="/blog/understanding-insect-life-cycles">guide to insect life cycles</a> to identify insects at every stage.</p>`
  },
  {
    slug: 'wildflower-identification-guide',
    emoji: '🌸', cat: 'Flower ID', readTime: '7 min',
    date: 'February 28, 2025',
    title: 'The Complete Wildflower Identification Guide for Beginners',
    excerpt: 'Learn the five key features to examine when identifying any wildflower, with expert tips on using AI tools for accurate species identification in the field.',
    content: `<p>Wildflower identification is one of the most rewarding skills a nature enthusiast can develop. With over 20,000 wildflower species in North America alone, knowing where to look and what to examine makes all the difference.</p>
    <h3>The 5 Key Features to Examine</h3>
    <p><strong>1. Petal Count and Arrangement</strong> — Count the petals carefully. Three petals usually indicates a monocot (lily family). Five petals are common in the rose family. Composite flowers like daisies have many ray petals surrounding a central disc.</p>
    <p><strong>2. Leaf Shape and Arrangement</strong> — Are leaves opposite (paired across the stem) or alternate? Simple or compound? Lobed or smooth-edged? Leaf venation (parallel vs. branching) is another key identifier.</p>
    <p><strong>3. Flower Color</strong> — Color alone won't identify a species, but combined with other features it narrows options dramatically. Note the exact shade — "purple" can mean violet, blue-purple, or magenta.</p>
    <p><strong>4. Stem Characteristics</strong> — Square stems often indicate the mint family. Round and hollow might suggest carrot family. Hairy stems, thorns, or waxy coating are all diagnostic features.</p>
    <p><strong>5. Habitat and Season</strong> — Where and when you find the flower is crucial. Wet meadows, dry prairies, forest understories, and rocky cliffs all host different species. Our <a href="/flower-identifier">Flower Identifier</a> asks for location context to improve accuracy.</p>
    <h3>Using AI for Wildflower ID</h3>
    <p>Modern AI tools have transformed wildflower identification. Our <a href="/flower-identifier">free Flower Identifier</a> uses GPT-4 Vision to analyze all these features simultaneously from a single photo. For best results, photograph the flower head, leaves, and stem separately if possible. Also see: <a href="/blog/poisonous-plants-to-avoid">Poisonous Plants to Avoid on Hikes</a>.</p>`
  },
  {
    slug: 'bug-bite-identification-guide',
    emoji: '🩹', cat: 'Bug Bites', readTime: '9 min',
    date: 'February 20, 2025',
    title: 'Bug Bite Identification: What Bit You and What to Do Next',
    excerpt: 'From mosquito bites to tick bites and spider stings — learn how to identify the culprit from bite appearance and get appropriate first-aid treatment immediately.',
    content: `<p>Waking up with an unexplained bite or sting is unsettling, especially when you're not sure what caused it. Most insect bites are harmless and resolve within days, but some require prompt medical attention. Here's how to identify common bites by appearance.</p>
    <h3>Mosquito Bites</h3>
    <p>Small, round, puffy wheal (raised bump) that appears within minutes. Becomes a firm, dark pink bump within 1–2 days. Intensely itchy. Multiple bites in a pattern suggest you were stationary. No significant danger unless in a disease-endemic area. Treatment: antihistamine cream, cold compress, avoid scratching.</p>
    <h3>Tick Bites</h3>
    <p>Often painless initially — you may find the tick still attached. The bite site may appear as a small red bump. <strong>Watch for the bull's-eye rash (erythema migrans)</strong> — a red expanding ring around the bite that indicates potential Lyme disease. If you see this rash, seek medical care immediately. Use our <a href="/bug-bite-identifier">Bug Bite Identifier</a> to assess your specific bite pattern.</p>
    <h3>Spider Bites</h3>
    <p>Most spider bites look like any other insect bite — small red bump, mild pain, and some swelling. Black widow bites: two tiny puncture marks, intense pain spreading from the site within 30–60 minutes, muscle cramps, sweating. Brown recluse bites: may be painless initially, then develop a necrotic (tissue-destroying) wound over 3–7 days. Seek medical care for any suspected venomous spider bite.</p>
    <h3>Fire Ant Stings</h3>
    <p>Fire ants both bite and sting. The result is a cluster of pustules (fluid-filled bumps) that appear within hours, arranged in a pattern matching the ant's movement. Very distinctive and usually obvious. Treat with antihistamines; watch for allergic reactions. See also: <a href="/blog/how-to-identify-dangerous-spiders">Spider Identification Guide</a>.</p>`
  },
  {
    slug: 'understanding-insect-life-cycles',
    emoji: '🦋', cat: 'Insect ID', readTime: '8 min',
    date: 'February 14, 2025',
    title: 'Understanding Insect Life Cycles: From Egg to Adult',
    excerpt: 'Identifying insects at different life stages can be challenging. This comprehensive guide covers complete and incomplete metamorphosis with real-world examples.',
    content: `<p>One of the biggest challenges in insect identification is recognizing the same species at different life stages. A caterpillar looks nothing like the butterfly it will become. Understanding life cycles is essential for accurate identification.</p>
    <h3>Complete Metamorphosis (Holometabolism)</h3>
    <p>Four distinct stages: egg → larva → pupa → adult. Used by beetles, flies, butterflies, moths, bees, and wasps. The larval stage (caterpillar, grub, maggot) looks entirely different from the adult. The pupal stage (chrysalis, cocoon) is a dormant transformation phase.</p>
    <p><strong>Butterfly example:</strong> Monarch eggs are tiny, ribbed, and cream-colored. Larvae (caterpillars) are striped yellow, black, and white. The chrysalis is jade green with gold dots. Adults have the famous orange-and-black wing pattern. Our <a href="/insect-identifier">Insect Identifier</a> can identify all four stages.</p>
    <h3>Incomplete Metamorphosis (Hemimetabolism)</h3>
    <p>Three stages: egg → nymph → adult. Used by grasshoppers, crickets, cockroaches, dragonflies, and true bugs. Nymphs look like miniature adults but lack wings. They molt multiple times (instars) before reaching maturity.</p>
    <h3>Why This Matters for Identification</h3>
    <p>Garden pests are often easier to manage at the larval stage. Identifying a caterpillar before it defoliates your plants, or recognizing aphid eggs before they hatch, gives you a significant advantage. Always provide the life stage context when using <a href="/insect-identifier">BugLens Insect Identifier</a> for larvae and nymphs. Also see: <a href="/blog/common-garden-insects">Garden Insects: Friend or Foe?</a></p>`
  },
  {
    slug: 'poisonous-plants-to-avoid',
    emoji: '☠️', cat: 'Plant ID', readTime: '9 min',
    date: 'February 6, 2025',
    title: '15 Poisonous Plants to Avoid on Your Next Hike',
    excerpt: 'From poison ivy to deadly nightshade — a visual guide to the most dangerous plants you might encounter on North American trails, with identification tips for each.',
    content: `<p>The outdoors is full of beautiful plants that can cause serious harm if touched or ingested. This guide covers the most commonly encountered toxic plants in North America and how to identify them quickly.</p>
    <h3>Poison Ivy (<em>Toxicodendron radicans</em>)</h3>
    <p>"Leaves of three, let it be." Compound leaves with three pointed leaflets, the middle leaflet on a slightly longer stalk. Green in summer, red in fall. Grows as a ground vine, shrub, or climbing vine. All parts contain urushiol oil — even touching the smoke from burning poison ivy can cause severe lung irritation. Use our <a href="/plant-identifier">Plant Identifier</a> to confirm before touching any three-leaved plant.</p>
    <h3>Deadly Nightshade (<em>Atropa belladonna</em>)</h3>
    <p>Bell-shaped purple flowers, shiny black berries that look deceptively appealing. Highly toxic — even a few berries can be fatal. Found in disturbed ground, forest edges, and roadsides. The name "belladonna" (beautiful woman) comes from historical cosmetic use; the berries dilate pupils.</p>
    <h3>Poison Hemlock (<em>Conium maculatum</em>)</h3>
    <p>Tall (up to 8 feet), white umbrella-shaped flower clusters. Stems have distinctive purple-reddish blotches or mottling. Hollow stems. Unpleasant musty smell when crushed. All parts are toxic. Easily confused with edible plants like wild carrot — never harvest wild plants without expert identification. See: <a href="/blog/wildflower-identification-guide">Wildflower Identification Guide</a>.</p>
    <h3>Prevention Tips</h3>
    <ul>
      <li>Never eat any wild plant without 100% positive identification</li>
      <li>Teach children to recognize the "leaves of three" rule</li>
      <li>Carry our <a href="/plant-identifier">Plant Identifier</a> on hikes for instant ID</li>
      <li>Wear long sleeves and gloves when clearing unfamiliar vegetation</li>
    </ul>`
  },
  {
    slug: 'spider-webs-identification',
    emoji: '🕸️', cat: 'Spider ID', readTime: '6 min',
    date: 'January 30, 2025',
    title: 'Identify Spiders by Their Webs: A Complete Visual Guide',
    excerpt: 'You can identify many spider species just by examining their web architecture. This guide covers 8 distinct web types and the spiders that build them.',
    content: `<p>Spider webs are engineering marvels — and remarkably consistent within species. Identifying web type is a powerful diagnostic tool when the spider itself is hiding or hard to photograph clearly.</p>
    <h3>Orb Webs</h3>
    <p>The classic spiral wheel shape everyone pictures. Built by orb-weaver spiders (Araneidae family). Typically rebuilt every day or two. The spider sits at the center or hides nearby connected by a signal thread. Common orb-weavers include garden spiders (<em>Argiope aurantia</em>) which add a distinctive zigzag stabilimentum through the center.</p>
    <h3>Funnel Webs</h3>
    <p>Flat sheet of silk leading to a narrow funnel retreat. Built by funnel-web spiders (Agelenidae). The spider waits in the funnel and rushes out when prey falls onto the sheet. Found in grass, low shrubs, and corners of buildings. Not to be confused with Australian funnel-web spiders (different family, much more dangerous).</p>
    <h3>Cobwebs (Tangle Webs)</h3>
    <p>The messy, three-dimensional tangles you find in house corners. Built by cobweb spiders (Theridiidae) — which includes black widows and cellar spiders. The irregular structure is intentional: prey insects trip over the sticky threads and become entangled.</p>
    <h3>No Web at All</h3>
    <p>Wolf spiders, jumping spiders, and crab spiders don't build webs for prey capture. Instead, they actively hunt. Finding a spider without a web narrows identification significantly. Use our <a href="/spider-identifier">Spider Identifier</a> for any spiders you encounter, with or without webs. Also see: <a href="/blog/how-to-identify-dangerous-spiders">Dangerous Spider Identification</a>.</p>`
  },
  {
    slug: 'monarch-butterfly-migration',
    emoji: '🦋', cat: 'Insect ID', readTime: '7 min',
    date: 'January 22, 2025',
    title: "The Monarch Butterfly Migration: Nature's Greatest Journey",
    excerpt: 'Every year, hundreds of millions of monarch butterflies travel up to 3,000 miles. Learn how to identify monarchs, support their population, and track the migration.',
    content: `<p>The monarch butterfly migration is one of nature's most spectacular phenomena — and one of the most urgent conservation stories of our time. Understanding this journey begins with being able to accurately identify these extraordinary insects.</p>
    <h3>Identifying Monarch Butterflies</h3>
    <p>Adults: Brilliant orange wings with black veining and white-spotted black borders. Wingspan 3.5–4 inches. Males have a distinctive black spot (scent patch) on each hindwing near the body. Females lack this spot and have slightly thicker wing veins. Use our <a href="/insect-identifier">Insect Identifier</a> to distinguish monarchs from the similar-looking viceroy butterfly.</p>
    <h3>The Migration Route</h3>
    <p>Eastern North American monarchs travel up to 3,000 miles from their summer breeding grounds in Canada and the northern United States to their overwintering sites in the oyamel fir forests of central Mexico. The journey takes 1–2 months. Remarkably, no single butterfly makes the full round trip — the return journey is completed by 3–4 subsequent generations.</p>
    <h3>Supporting Monarch Populations</h3>
    <p>Monarch populations have declined by over 80% since the 1990s, primarily due to milkweed loss. Monarchs can only lay eggs on milkweed (<em>Asclepias</em> species) — their larvae's sole food source. Planting native milkweed in your garden is one of the most impactful actions you can take. See also: <a href="/blog/common-garden-insects">Garden Insects Guide</a> and <a href="/blog/wildflower-identification-guide">Wildflower ID Guide</a>.</p>`
  },
  {
    slug: 'house-plant-disease-guide',
    emoji: '🌿', cat: 'Plant ID', readTime: '8 min',
    date: 'January 15, 2025',
    title: 'Is My Plant Sick? Visual Guide to 10 Common Houseplant Diseases',
    excerpt: 'Yellow leaves, brown spots, wilting, and white powder — learn to diagnose the 10 most common houseplant problems and their treatments using visual cues.',
    content: `<p>Plants can't talk, but they communicate clearly through their leaves, stems, and soil. Learning to read these visual signals allows you to diagnose and treat problems before they become fatal. Our <a href="/plant-identifier">Plant Identifier</a> can help identify your plant species — once you know what you're growing, you can look up species-specific disease susceptibilities.</p>
    <h3>1. Overwatering (Root Rot)</h3>
    <p>Symptoms: yellowing lower leaves, mushy stems at soil level, soggy soil, possible fungal gnats. Treatment: allow soil to dry completely, repot in fresh well-draining mix, trim rotted roots to healthy tissue, reduce watering frequency.</p>
    <h3>2. Powdery Mildew</h3>
    <p>White or grey powdery coating on leaf surfaces. Fungal disease favored by warm days and cool nights with low humidity. Common on roses, cucurbits, and begonias. Treatment: improve air circulation, reduce overhead watering, apply diluted neem oil or baking soda spray.</p>
    <h3>3. Spider Mite Infestation</h3>
    <p>Fine webbing on undersides of leaves, tiny moving dots, stippled (speckled) yellowing pattern. Worse in hot, dry conditions. Treatment: wash leaves with soapy water, increase humidity, apply neem oil or insecticidal soap. Identify mites using our <a href="/insect-identifier">Insect Identifier</a>.</p>
    <h3>4. Nutrient Deficiency</h3>
    <p>Yellowing between leaf veins (interveinal chlorosis) suggests iron or magnesium deficiency. Uniform yellow lower leaves suggest nitrogen deficiency. Purple-tinted undersides suggest phosphorus issues. Treatment: adjust pH to improve nutrient availability, apply appropriate balanced fertilizer. See also: <a href="/blog/poisonous-plants-to-avoid">Toxic Plant Guide</a>.</p>`
  },
  {
    slug: 'bees-vs-wasps-guide',
    emoji: '🐝', cat: 'Insect ID', readTime: '6 min',
    date: 'January 8, 2025',
    title: 'Bees vs. Wasps vs. Hornets: How to Tell Them Apart',
    excerpt: 'Many people confuse bees, wasps, and hornets — but they behave very differently and require different responses. Learn the key visual differences and how to respond safely.',
    content: `<p>Correctly identifying whether you're dealing with a bee, wasp, or hornet isn't just interesting trivia — it determines the appropriate response, the likelihood of stinging, and the best management strategy. Use our <a href="/insect-identifier">Insect Identifier</a> for instant confirmation.</p>
    <h3>Honey Bees (<em>Apis mellifera</em>)</h3>
    <p>Golden-brown and black, fuzzy/hairy body (pollen-collecting hairs). Relatively robust and rounded abdomen. Workers can only sting once (barbed stinger). Generally docile unless hive is threatened. Vital pollinators — never exterminate a honey bee colony; contact a local beekeeper for relocation.</p>
    <h3>Bumblebees (<em>Bombus</em> spp.)</h3>
    <p>Large and round with dense, fluffy hair. Often black with yellow or orange banding. Can sting multiple times but rarely aggressive. Excellent pollinators, especially for tomatoes (buzz pollination). Nest underground in small colonies of 50–400 individuals.</p>
    <h3>Yellow Jackets (<em>Vespula</em> spp.)</h3>
    <p>The wasp most often confused for bees. Bright yellow-and-black banding, smooth shiny body, narrow "wasp waist." Very aggressive near food sources, especially in late summer when colonies are largest. Can sting multiple times. Nest underground or in wall cavities.</p>
    <h3>Bald-Faced Hornets (<em>Dolichovespula maculata</em>)</h3>
    <p>Black with white/ivory markings on face and abdomen. Build large paper nests in trees (football-shaped, can be enormous). Aggressively defend a 3-foot radius around the nest. Can spray venom at eyes. Do not approach nests. See: <a href="/blog/bug-bite-identification-guide">Bug Bite Guide</a> if stung.</p>`
  },
  {
    slug: 'invasive-species-guide',
    emoji: '⚠️', cat: 'Insect ID', readTime: '9 min',
    date: 'December 30, 2024',
    title: '8 Invasive Insect Species Threatening North American Ecosystems',
    excerpt: "From spotted lanternflies to emerald ash borers — these invasive insects are causing billions in agricultural damage. Learn to identify them and what to do if you spot one.",
    content: `<p>Invasive species represent one of the greatest threats to biodiversity worldwide. Several recently established insects are causing devastating ecological and economic damage across North America. Citizen identification using tools like <a href="/insect-identifier">BugLens</a> plays a real role in tracking and containing these species.</p>
    <h3>Spotted Lanternfly (<em>Lycorma delicatula</em>)</h3>
    <p>Native to Asia, established in Pennsylvania since 2014, now spreading rapidly. Wings: gray with black spots when closed; brilliant red hindwings visible in flight. Nymphs are black with white spots early, red with white spots later. Feeds on over 70 plant species including grapes, apples, and hops. If you spot one: kill it and report to your state agriculture department. Mass egg scraping campaigns have helped in infested areas.</p>
    <h3>Emerald Ash Borer (<em>Agrilus planipennis</em>)</h3>
    <p>Brilliant metallic green, 1/2 inch long. Native to Asia, detected in Michigan in 2002. Has killed hundreds of millions of ash trees. Look for D-shaped exit holes, S-shaped larval galleries under bark, and crown dieback in ash trees. No ash tree within an infested zone is safe. <a href="/insect-identifier">Identify this beetle</a> and report sightings immediately.</p>
    <h3>Brown Marmorated Stink Bug (<em>Halyomorpha halys</em>)</h3>
    <p>Shield-shaped, mottled brown with alternating light and dark banding on antennae and abdomen edges. Distinctive stink when disturbed. Invasive agricultural pest damaging apples, peaches, peppers, corn, and soybeans. Overwintering pest that enters homes in fall. Also check: <a href="/blog/common-garden-insects">Garden Insects Guide</a>.</p>`
  },
  {
    slug: 'ai-nature-identification-guide',
    emoji: '🤖', cat: 'Guides', readTime: '5 min',
    date: 'December 22, 2024',
    title: 'How AI Is Revolutionizing Nature Identification in 2025',
    excerpt: 'AI vision models can now identify insects, plants, and animals with expert-level accuracy. Explore how these tools work and how to get the most from them.',
    content: `<p>The ability to photograph an unknown organism and receive an accurate identification within seconds was science fiction ten years ago. Today, it's the standard — and the technology behind BugLens represents the cutting edge of this transformation.</p>
    <h3>How AI Vision Identification Works</h3>
    <p>Modern AI identification tools use large multimodal language models with vision capabilities, like GPT-4 Vision. These models are trained on billions of images and scientific descriptions. When you upload a photo to <a href="/insect-identifier">BugLens</a>, the AI analyzes hundreds of visual features simultaneously — body shape, color patterns, proportions, texture, and distinctive markings — against its training data to generate an identification with a confidence score.</p>
    <h3>Accuracy and Limitations</h3>
    <p>BugLens achieves 95%+ accuracy for common, well-documented species when provided with a clear, high-resolution image. Accuracy decreases for rare species, larvae at early stages, damaged specimens, or blurry photos. Our <a href="/accuracy-report">full Accuracy Report</a> details performance across different taxa and conditions.</p>
    <h3>Tips for Best Results</h3>
    <ul>
      <li>Use natural light — avoid flash when possible</li>
      <li>Get as close as your camera allows while maintaining focus</li>
      <li>Capture multiple angles for ambiguous species</li>
      <li>Provide location context — many species are regionally distinct</li>
      <li>Note the environment (indoors, garden, forest, etc.)</li>
    </ul>
    <p>Explore all our tools: <a href="/insect-identifier">Insect ID</a> · <a href="/spider-identifier">Spider ID</a> · <a href="/plant-identifier">Plant ID</a> · <a href="/flower-identifier">Flower ID</a> · <a href="/bug-bite-identifier">Bug Bite ID</a></p>`
  },
  {
    slug: 'native-plants-pollinators',
    emoji: '🌺', cat: 'Plant ID', readTime: '7 min',
    date: 'December 14, 2024',
    title: 'Top 20 Native Plants That Support Local Pollinators',
    excerpt: 'Creating a pollinator garden starts with choosing the right plants. These 20 native species provide the best food and habitat for bees, butterflies, and other beneficial insects.',
    content: `<p>Native plants have co-evolved with local pollinators over thousands of years, making them far more valuable for local ecosystems than imported ornamentals. A garden planted with even a few native species can dramatically increase pollinator diversity. Use our <a href="/plant-identifier">Plant Identifier</a> and <a href="/flower-identifier">Flower Identifier</a> to identify what's already growing in your area.</p>
    <h3>Top Native Plants by Region</h3>
    <p><strong>Eastern North America:</strong> Milkweed (<em>Asclepias tuberosa</em>) — essential for monarchs; Purple coneflower (<em>Echinacea purpurea</em>) — attracts 100+ bee species; Wild bergamot (<em>Monarda fistulosa</em>) — beloved by bumblebees; Joe-pye weed (<em>Eutrochium purpureum</em>) — attracts swallowtail butterflies.</p>
    <p><strong>Pacific Northwest:</strong> Oregon grape (<em>Mahonia aquifolium</em>) — early-season nectar when little else is blooming; Camas lily (<em>Camassia quamash</em>) — critical for mason bees; Red flowering currant (<em>Ribes sanguineum</em>) — hummingbird and bee magnet.</p>
    <p><strong>Southwest:</strong> Desert willow (<em>Chilopsis linearis</em>) — attracts hummingbirds and carpenter bees; Globe mallow (<em>Sphaeralcea</em> spp.) — specialist bee plant; Penstemon species — essential for native bees.</p>
    <h3>Companion Planting for Maximum Impact</h3>
    <p>Planting in clusters of the same species (minimum 3×3 patches) is more effective than scattered individuals. Aim for continuous bloom from early spring through late fall. Include both open and tubular flowers to support different pollinator tongue lengths. Also see: <a href="/blog/bees-vs-wasps-guide">Bees vs. Wasps Guide</a> and <a href="/blog/monarch-butterfly-migration">Monarch Migration</a>.</p>`
  },
  {
    slug: 'tick-prevention-guide',
    emoji: '🪱', cat: 'Bug Bites', readTime: '8 min',
    date: 'December 6, 2024',
    title: 'Complete Tick Prevention and Removal Guide for Hikers',
    excerpt: 'Ticks transmit Lyme disease, Rocky Mountain spotted fever, and more. This essential guide covers prevention, proper removal technique, and when to seek medical care.',
    content: `<p>Ticks are among the most medically significant outdoor hazards in North America. Unlike most insects, ticks transmit disease through prolonged feeding rather than a brief bite — giving you a window of opportunity to find and remove them before infection occurs. If you find a bite you can't identify, our <a href="/bug-bite-identifier">Bug Bite Identifier</a> can help assess it.</p>
    <h3>Tick Identification</h3>
    <p>North America's most dangerous ticks: <strong>Deer tick / Black-legged tick (<em>Ixodes scapularis</em>)</strong> — transmits Lyme disease, anaplasmosis, babesiosis. Tiny (sesame seed-sized when unengorged), reddish-brown with dark legs. Found in woodland edges and leaf litter across eastern North America. <strong>American dog tick (<em>Dermacentor variabilis</em>)</strong> — larger, brown with white/grey mottled markings. Transmits Rocky Mountain spotted fever. Use our <a href="/insect-identifier">Insect Identifier</a> to confirm tick species.</p>
    <h3>Prevention Protocol</h3>
    <ul>
      <li>Apply EPA-registered repellents: DEET (20–30%), picaridin, or IR3535 on skin; permethrin on clothing and gear</li>
      <li>Wear long sleeves and pants, tuck pants into socks in high-risk areas</li>
      <li>Stay on trail centers, avoid brushing vegetation</li>
      <li>Perform full-body tick checks within 2 hours of being outdoors</li>
      <li>Shower within 2 hours — washes off unattached ticks</li>
    </ul>
    <h3>Proper Removal</h3>
    <p>Use fine-tipped tweezers. Grasp tick as close to the skin as possible. Pull upward with steady, even pressure — do not twist. Clean bite area with rubbing alcohol. Never crush, burn, or smother a tick. See: <a href="/blog/bug-bite-identification-guide">Bug Bite Guide</a> for post-bite monitoring advice.</p>`
  },
  {
    slug: 'medicinal-plants-guide',
    emoji: '🌿', cat: 'Plant ID', readTime: '7 min',
    date: 'November 28, 2024',
    title: '12 Medicinal Plants You Can Grow at Home (With Safety Notes)',
    excerpt: 'From aloe vera to echinacea — grow your own natural medicine cabinet. This guide covers identification, evidence-based uses, dosage, and important safety cautions.',
    content: `<p>Humans have used plants medicinally for over 60,000 years — and modern research continues to validate many traditional uses. However, "natural" doesn't mean "safe," and correct plant identification is absolutely critical before any medicinal use. Always use our <a href="/plant-identifier">Plant Identifier</a> to confirm species before harvesting any plant for medicinal purposes.</p>
    <h3>Aloe Vera (<em>Aloe barbadensis miller</em>)</h3>
    <p>Succulent with thick, fleshy, serrated leaves. Clear gel inside leaves has well-documented benefits for minor burns, sunburn, and skin irritation. Apply gel directly to affected area. Note: internal use of aloe latex (the yellow layer under the skin) is not recommended — it's a powerful laxative and potentially harmful in large doses.</p>
    <h3>Echinacea (<em>Echinacea purpurea</em>)</h3>
    <p>Large daisy-like purple flowers with a spiky orange-brown central cone. Multiple studies support modest benefit in reducing cold duration and severity. Use the above-ground parts or root as tea or tincture. Avoid if you have autoimmune conditions. Excellent pollinator plant — see <a href="/blog/native-plants-pollinators">Native Pollinator Plants</a>.</p>
    <h3>Lavender (<em>Lavandula angustifolia</em>)</h3>
    <p>Grey-green narrow leaves, tall spikes of purple-blue flowers, strong distinctive fragrance. Evidence supports use for anxiety, sleep quality improvement, and mild pain relief via aromatherapy. Topical diluted lavender oil may reduce headache intensity. Identify lavender using our <a href="/flower-identifier">Flower Identifier</a>.</p>
    <h3>Important Safety Principles</h3>
    <ul>
      <li>Never consume any plant without 100% confirmed identification</li>
      <li>Consult a healthcare provider before using medicinal plants alongside medications</li>
      <li>Start with small amounts to test for allergic reactions</li>
      <li>Pregnancy, breastfeeding, or existing conditions may contraindicate certain herbs</li>
      <li>Also see: <a href="/blog/poisonous-plants-to-avoid">Poisonous Plants to Avoid</a></li>
    </ul>`
  }
]

export function blogPage(): string {
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><span>Blog</span></div>
    <p class="section-label">Nature & Identification</p>
    <h1 class="section-title" style="font-family:'Playfair Display',serif;font-size:clamp(1.9rem,4vw,2.8rem)">The BugLens Blog</h1>
    <div class="divider"></div>
    <p class="section-sub">Expert articles on insect identification, spider safety, plant recognition, wildflowers, and the science of AI-powered nature identification.</p>
  </div>
</div>
<div class="page-wrap">
  <!-- Category filters -->
  <div style="display:flex;flex-wrap:wrap;gap:.6rem;margin-bottom:2.5rem" class="reveal">
    <button onclick="filterBlog('all')" class="blog-filter active" data-cat="all" style="padding:.35rem .9rem;border-radius:20px;border:1.5px solid var(--primary);background:var(--primary);color:#fff;font-size:.82rem;font-weight:700;cursor:pointer">All Posts</button>
    ${[...new Set(BLOG_POSTS.map(p=>p.cat))].map(c=>`<button onclick="filterBlog('${c}')" class="blog-filter" data-cat="${c}" style="padding:.35rem .9rem;border-radius:20px;border:1.5px solid var(--border);background:#fff;color:var(--text-muted);font-size:.82rem;font-weight:700;cursor:pointer;transition:all .2s">${c}</button>`).join('')}
  </div>
  <div class="blog-grid reveal" id="blogGrid">
    ${BLOG_POSTS.map(p => `
    <a href="/blog/${p.slug}" class="blog-card" data-cat="${p.cat}">
      <div class="blog-img">${p.emoji}</div>
      <div class="blog-body">
        <div class="blog-cat">${p.cat}</div>
        <div class="blog-title">${p.title}</div>
        <div class="blog-excerpt">${p.excerpt}</div>
        <div class="blog-meta"><i class="fas fa-clock"></i> ${p.readTime} read &nbsp;<i class="fas fa-calendar"></i> ${p.date}</div>
      </div>
    </a>`).join('')}
  </div>
</div>
<script>
function filterBlog(cat){
  document.querySelectorAll('.blog-filter').forEach(b=>{
    const active=b.dataset.cat===cat;
    b.style.background=active?'var(--primary)':'#fff';
    b.style.color=active?'#fff':'var(--text-muted)';
    b.style.borderColor=active?'var(--primary)':'var(--border)';
  });
  document.querySelectorAll('#blogGrid .blog-card').forEach(c=>{
    c.style.display=(cat==='all'||c.dataset.cat===cat)?'block':'none';
  });
}
document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.1}).observe(el)})
</script>`
  return pageShell('BugLens Blog — Insect, Spider, Plant & Nature Identification Articles', 'Expert articles on insect identification, spider safety, plant recognition, wildflowers, and AI-powered nature ID tools.', '/blog', body)
}

export function blogPostPage(slug: string): string {
  const post = BLOG_POSTS.find(p => p.slug === slug)
  if (!post) return ''
  const related = BLOG_POSTS.filter(p => p.slug !== slug && (p.cat === post.cat || Math.random() > 0.6)).slice(0, 3)
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><a href="/blog">Blog</a><span class="sep">/</span><span>${post.cat}</span></div>
    <span class="badge badge-green" style="margin-bottom:.8rem;display:inline-flex">${post.cat}</span>
    <h1 style="font-family:'Playfair Display',serif;font-size:clamp(1.6rem,4vw,2.5rem);font-weight:700;color:var(--text);max-width:780px;line-height:1.25;margin-bottom:.8rem">${post.title}</h1>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;font-size:.82rem;color:var(--text-muted)">
      <span><i class="fas fa-clock" style="color:var(--primary)"></i> ${post.readTime} read</span>
      <span><i class="fas fa-calendar" style="color:var(--primary)"></i> ${post.date}</span>
      <span><i class="fas fa-tag" style="color:var(--primary)"></i> ${post.cat}</span>
    </div>
  </div>
</div>
<div class="page-wrap">
  <div style="display:grid;grid-template-columns:1fr min(680px,100%) 1fr;gap:0">
    <div></div>
    <article>
      <div style="font-size:5rem;text-align:center;margin-bottom:1.5rem;background:var(--bg2);border-radius:var(--radius-lg);padding:2rem">${post.emoji}</div>
      <div style="font-size:1.08rem;line-height:1.85;color:var(--text-mid)" class="blog-content">
        ${post.content}
      </div>
      <div style="margin-top:3rem;padding:1.5rem;background:var(--bg2);border-radius:var(--radius-lg);border:1px solid var(--border2)">
        <p style="font-size:.85rem;font-weight:700;color:var(--primary);margin-bottom:.8rem"><i class="fas fa-tools"></i> &nbsp;Try Our Free Tools</p>
        <div style="display:flex;flex-wrap:wrap;gap:.6rem">
          <a href="/insect-identifier" class="btn-primary" style="font-size:.85rem;padding:.55rem 1.1rem">🐛 Insect ID</a>
          <a href="/spider-identifier" class="btn-outline" style="font-size:.85rem;padding:.5rem 1rem">🕷️ Spider ID</a>
          <a href="/plant-identifier" class="btn-outline" style="font-size:.85rem;padding:.5rem 1rem">🌿 Plant ID</a>
          <a href="/flower-identifier" class="btn-outline" style="font-size:.85rem;padding:.5rem 1rem">🌸 Flower ID</a>
          <a href="/bug-bite-identifier" class="btn-outline" style="font-size:.85rem;padding:.5rem 1rem">🩹 Bug Bite ID</a>
        </div>
      </div>
    </article>
    <div></div>
  </div>
  ${related.length > 0 ? `
  <div style="margin-top:4rem">
    <p class="section-label">Continue Reading</p>
    <h2 class="section-title">Related Articles</h2>
    <div class="divider"></div>
    <div class="blog-grid">
      ${related.map(p=>`<a href="/blog/${p.slug}" class="blog-card"><div class="blog-img">${p.emoji}</div><div class="blog-body"><div class="blog-cat">${p.cat}</div><div class="blog-title">${p.title}</div><div class="blog-excerpt">${p.excerpt}</div><div class="blog-meta"><i class="fas fa-clock"></i> ${p.readTime} &nbsp;<i class="fas fa-calendar"></i> ${p.date}</div></div></a>`).join('')}
    </div>
  </div>` : ''}
</div>
<style>
.blog-content h3{font-family:'Playfair Display',serif;font-size:1.2rem;font-weight:700;color:var(--text);margin:1.8rem 0 .6rem}
.blog-content p{margin-bottom:1.1rem;color:var(--text-mid)}
.blog-content ul{margin:.4rem 0 1.1rem 1.4rem;display:flex;flex-direction:column;gap:.4rem}
.blog-content li{color:var(--text-mid)}
.blog-content a{color:var(--primary);text-decoration:none;font-weight:600}
.blog-content a:hover{text-decoration:underline}
.blog-content strong{color:var(--text)}
.blog-content em{font-style:italic}
</style>`
  return pageShell(`${post.title}`, post.excerpt, '/blog', body)
}
