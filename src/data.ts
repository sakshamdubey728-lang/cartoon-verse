/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cartoon, Character, Collectible } from "./types";
// @ts-ignore
import DoraemonMainImg from "./assets/images/regenerated_image_1781892007262.png";

export const CARTOONS: Cartoon[] = [
  {
    id: "doraemon",
    title: "Doraemon",
    slug: "doraemon",
    year: 1979,
    genre: ["Anime", "Sci-Fi", "Comedy", "Family"],
    rating: 4.8,
    popularity: 96,
    description: "A futuristic robotic cat travels back in time from the 22nd century to aid a young, clumsy schoolboy named Nobita Nobi using a wide array of high-tech gadgets from his four-dimensional pocket.",
    image: DoraemonMainImg,
    category: "Anime",
    silhouetteEmoji: "🐱🔔"
  },
  {
    id: "shinchan",
    title: "Shin Chan",
    slug: "shinchan",
    year: 1992,
    genre: ["Anime", "Comedy", "Slice of Life"],
    rating: 4.6,
    popularity: 92,
    description: "Follow the hilarious, cheeky, and utterly unfiltered daily misadventures of 5-year-old Shinnosuke Shinosuke Nohara (Shin-chan), his family, pet dog Shiro, and kindergarten friends in Kasukabe.",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&auto=format&fit=crop&q=80",
    category: "Comedy",
    silhouetteEmoji: "🍑🦖"
  },
  {
    id: "pokemon",
    title: "Pokémon",
    slug: "pokemon",
    year: 1997,
    genre: ["Anime", "Adventure", "Fantasy", "Action"],
    rating: 4.9,
    popularity: 99,
    description: "The action-packed adventure of Ash Ketchum and his loyal partner Pikachu as they travel across multiple regions to win gym badges, meet legendary creatures, and achieve the ultimate dream of becoming a Pokémon Master.",
    image: "https://images.unsplash.com/photo-1613771404721-1f92d799e49f?w=500&auto=format&fit=crop&q=80",
    category: "Adventure",
    silhouetteEmoji: "⚡🐀"
  },
  {
    id: "ben10",
    title: "Ben 10",
    slug: "ben10",
    year: 2005,
    genre: ["Adventure", "Sci-Fi", "Action", "Superheroes"],
    rating: 4.7,
    popularity: 90,
    description: "Ten-year-old Ben Tennyson discovers a high-tech alien watch called the Omnitrix during a summer road trip with his cousin Gwen and grandfather Max, giving him the power to transform into ten unique alien heroes.",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop&q=80",
    category: "Adventure",
    silhouetteEmoji: "⌚👽"
  },
  {
    id: "dragonball",
    title: "Dragon Ball Z",
    slug: "dragonball",
    year: 1989,
    genre: ["Anime", "Action", "Fantasy", "Martial Arts"],
    rating: 4.9,
    popularity: 98,
    description: "Sayan warrior Goku, along with the Z Fighters, defends Earth against devastating intergalactic threats including conquerors, androids, and ancient magical entities, pushing human and alien boundaries to new heights.",
    image: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=500&auto=format&fit=crop&q=80",
    category: "Anime",
    silhouetteEmoji: "🐉☄️"
  },
  {
    id: "tomjerry",
    title: "Tom and Jerry",
    slug: "tomjerry",
    year: 1940,
    genre: ["Comedy", "Slapstick", "Classic", "Animation"],
    rating: 4.9,
    popularity: 95,
    description: "The iconic, timeless, award-winning slapstick battle of wits between the house cat Tom, who devises elaborate trap networks, and the clever, nimble mouse Jerry, who constantly outmaneuvers him.",
    image: "https://images.unsplash.com/photo-1601647998801-b8471e48fd6b?w=500&auto=format&fit=crop&q=80",
    category: "Classic",
    silhouetteEmoji: "🐱🐭"
  },
  {
    id: "scoobydoo",
    title: "Scooby-Doo",
    slug: "scoobydoo",
    year: 1969,
    genre: ["Adventure", "Mystery", "Comedy", "Classic"],
    rating: 4.5,
    popularity: 88,
    description: "Four young amateur detectives (Fred, Velma, Daphne, Shaggy) and their cowardly talking Great Dane dog Scooby-Doo travel in the Mystery Machine van to unmask spooky, seemingly supernatural villains.",
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500&auto=format&fit=crop&q=80",
    category: "Classic",
    silhouetteEmoji: "🐕🔍"
  },
  {
    id: "naruto",
    title: "Naruto",
    slug: "naruto",
    year: 2002,
    genre: ["Anime", "Action", "Adventure", "Ninja"],
    rating: 4.8,
    popularity: 97,
    description: "An outcast orphan boy named Naruto Uzumaki, who contains a dangerous sealed demon Fox, struggles for recognition in the Hidden Leaf Village with the ultimate dream of becoming the Hokage, the village leader.",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&auto=format&fit=crop&q=80",
    category: "Anime",
    silhouetteEmoji: "🦊🌀"
  },
  {
    id: "onepiece",
    title: "One Piece",
    slug: "onepiece",
    year: 1999,
    genre: ["Anime", "Adventure", "Fantasy", "Pirate"],
    rating: 4.9,
    popularity: 99,
    description: "Monkey D. Luffy, a boy whose body holds the properties of rubber, forms the Straw Hat Pirates and sails the dangerous Grand Line to find the legendary, world-changing treasure known as One Piece.",
    image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=500&auto=format&fit=crop&q=80",
    category: "Anime",
    silhouetteEmoji: "👒🏴‍☠️"
  },
  {
    id: "adventuretime",
    title: "Adventure Time",
    slug: "adventuretime",
    year: 2010,
    genre: ["Adventure", "Fantasy", "Comedy", "Surrealism"],
    rating: 4.7,
    popularity: 91,
    description: "In the post-apocalyptic Land of Ooo, Finn, a courageous human boy, and his magical shape-shifting adoptive brother Jake the Dog embark on surreal adventures, fighting monsters and rescuing princesses.",
    image: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=500&auto=format&fit=crop&q=80",
    category: "Adventure",
    silhouetteEmoji: "⚔️🐕"
  },
  {
    id: "spongebob",
    title: "SpongeBob SquarePants",
    slug: "spongebob",
    year: 1999,
    genre: ["Comedy", "Family", "Ocean", "Absurdism"],
    rating: 4.8,
    popularity: 95,
    description: "Deep on the Pacific Ocean floor in the subterranean city of Bikini Bottom, SpongeBob, an optimistic sea sponge, cooks famous Krabby Patties, troubles his high-strung neighbor Squidward, and plays with Patrick Star.",
    image: "https://images.unsplash.com/photo-1594736297302-019df5835c65?w=500&auto=format&fit=crop&q=80",
    category: "Comedy",
    silhouetteEmoji: "🍍🧽"
  }
];

export const CHARACTERS: Character[] = [
  // Doraemon Characters
  {
    id: "doraemon-char",
    cartoonId: "doraemon",
    name: "Doraemon",
    slug: "doraemon",
    role: "Main protagonist",
    description: "A 22nd-century blue robotic cat manufactured by Matsushiba Robot Factory, sent to the past to help Nobita.",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Doraemon Volume 1, Chapter 1 (1970)",
    abilities: ["High future spatial awareness", "Limitless storage pocket", "Kind and analytical nature"],
    gadgets: ["Anywhere Door", "Bamboo Copter", "Time Machine", "Small Light", "Translation Gummy"],
    origin: "22nd-century factory, where his ears were bitten off by a robotic mouse, causing him to turn blue from crying.",
    catchphrase: "Nobita-kun! Try this future gadget!",
    biography: "Doraemon is highly intelligent but fearful of mice. He possesses a four-dimensional pocket on his stomach containing millions of futuristic wonder gadgets. He loves Dorayaki (red bean pancakes) and is highly protective of Nobita, though often scolds him for abusing devices.",
    friends: ["Nobita Nobi", "Shizuka Minamoto", "Suneo Honekawa", "Takeshi 'Gian' Goda", "Dorami"],
    enemies: ["Robotic mice", "Uncontrolled gadgets", "Gian (sometimes)"],
    trivia: [
      "His favorite snack is Dorayaki, and he can be bribed with it.",
      "His original color was yellow before his ears were destroyed.",
      "His official weight is exactly 129.3 kg, and his height is 129.3 cm."
    ],
    relatedCharacterIds: ["nobita", "shizuka", "dorami"]
  },
  {
    id: "nobita",
    cartoonId: "doraemon",
    name: "Nobita Nobi",
    slug: "nobita",
    role: "Main protagonist",
    description: "An optimistic but notoriously lazy and unlucky 10-year-old schoolboy who sleeps too much and scores zeros.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Doraemon Volume 1, Chapter 1 (1970)",
    abilities: ["Instant sleeping (0.93 seconds)", "Elite marksmanship with toy guns", "Advanced string play (Ayatori)"],
    gadgets: ["Glasses of Truth", "Task-completing notebook"],
    origin: "Tokyo suburb, born to Hiroshi and Tamako Nobi.",
    catchphrase: "Doraemonnn! Please help me, Gian took my toys!",
    biography: "Nobita is the central figure who gets saved by Doraemon. Although average at schoolwork and sports, his emotional depth, kindness to animals, and capacity to love make him a heroic figure in times of cosmic film crises.",
    friends: ["Doraemon", "Shizuka Minamoto", "Dekisugi"],
    enemies: ["Gian (bully)", "Suneo (boaster)", "School tests"],
    trivia: [
      "Can initiate sleep in less than a second under any conditions.",
      "Despite his grades, he frequently excels in complex dimensional exploration."
    ],
    relatedCharacterIds: ["doraemon-char", "shizuka", "gian"]
  },
  {
    id: "shizuka",
    cartoonId: "doraemon",
    name: "Shizuka Minamoto",
    slug: "shizuka",
    role: "Supporting",
    description: "The intelligent, polite, and clean-cut neighborhood girl who is Nobita's love interest and classmate.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Doraemon Volume 1 (1970)",
    abilities: ["Classical violin", "High academic performance", "Superb negotiation skills"],
    gadgets: ["None directly owned, frequent guest user"],
    origin: "Tokyo suburb class-neighborhood.",
    catchphrase: "I need to take a bath, Nobita-san!",
    biography: "Shizuka loves taking hot spring baths and sweet potatoes. She acts as Nobita's moral anchor and is predetermined to marry him in the future, saving his descendants from deep financial ruin.",
    friends: ["Nobita Nobi", "Doraemon", "Dekisugi", "Suneo", "Gian"],
    enemies: ["Muddy baseballs", "Gian's horrible singing"],
    trivia: [
      "Takes up to five baths a day when stressed.",
      "She actually plays the violin, but it sounds almost as bad as Gian's singing."
    ],
    relatedCharacterIds: ["nobita", "doraemon-char"]
  },
  {
    id: "gian",
    cartoonId: "doraemon",
    name: "Takeshi 'Gian' Goda",
    slug: "gian",
    role: "Antagonist",
    description: "The local bully who rules the playground, known for his physical size, anger temper, and terrible singing.",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Doraemon Volume 1 (1970)",
    abilities: ["Raw brute force", "Absolute authority on playground", "Ear-shattering sonic vocals"],
    gadgets: ["Rented from other friends (without permission)"],
    origin: "Goda Family Store, Kasukabe/Tokyo border.",
    catchphrase: "What's mine is mine, and what's yours is also mine!",
    biography: "Gian is tough, demanding, and frequently steals toys from Nobita and Suneo. However, in major Doraemon movies and interstellar adventures, his courage, loyalty to his friends, and self-sacrificing nature show he has a golden heart.",
    friends: ["Suneo", "Nobita (rarely)", "Doraemon"],
    enemies: ["His mother", "Poor concert turnouts"],
    trivia: [
      "Wants to be an international pop singing superstar.",
      "Genuinely terrified of his mother, who can instantly ground him with a single shout."
    ],
    relatedCharacterIds: ["suneo", "nobita"]
  },
  {
    id: "suneo",
    cartoonId: "doraemon",
    name: "Suneo Honekawa",
    slug: "suneo",
    role: "Supporting",
    description: "The boastful, wealthy kid with fox-like facial features who sucks up to Gian and displays his luxury toys to induce jealousy.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Doraemon Volume 1 (1970)",
    abilities: ["Advanced flatterer", "RC plane piloting", "Designing and mechanics"],
    gadgets: ["High-tech robotic assemblies"],
    origin: "Affluent Tokyo family estate.",
    catchphrase: "My cousin from Hawaii got me this limited edition model!",
    biography: "Suneo is highly conscious of class status and flaunts expensive gifts, trips, and gadgets. He hangs out with Gian as a shield, but genuinely values Doraemon and Nobita when disaster strikes.",
    friends: ["Gian", "Doraemon", "Nobita"],
    enemies: ["Giant waves washing away toys", "Gian taking his items"],
    trivia: [
      "Wants to be a fashion designer or RC flight expert.",
      "Secretly wets his bed when extremely frightened."
    ],
    relatedCharacterIds: ["gian", "nobita"]
  },
  {
    id: "dorami",
    cartoonId: "doraemon",
    name: "Dorami",
    slug: "dorami",
    role: "Supporting",
    description: "Doraemon's incredibly polite, highly advanced yellow robotic little sister who is smarter and more efficient.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Doraemon Chapter 80 (1973)",
    abilities: ["Advanced processing speed", "Cleanliness", "Careful planning"],
    gadgets: ["Melon Bread generators", "Polite security bots"],
    origin: "Matsushiba Factory, utilizing the same central oil reserve as Doraemon but processed later.",
    catchphrase: "Brother! You need to clean your pocket!",
    biography: "Dorami lives in the 22nd century with Nobita's grandson Sewashi but travels to the past to substitute for Doraemon when he goes for systemic feline repairs or runs into panic loop attacks.",
    friends: ["Nobita Nobi", "Doraemon", "Sewashi"],
    enemies: ["Roaches", "Disorderly storage rooms"],
    trivia: [
      "Her ears are styled as a red bow to prevent scaring her brother.",
      "She and Doraemon are siblings because they shared the same oil can."
    ],
    relatedCharacterIds: ["doraemon-char", "nobita"]
  },

  // Shin Chan
  {
    id: "shinchan-char",
    cartoonId: "shinchan",
    name: "Shinnosuke 'Shin-chan' Nohara",
    slug: "shin-chan",
    role: "Main protagonist",
    description: "The mischievous, five-year-old boy whose funny dances and cheeky antics push adults to their absolute limits.",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Weekly Manga Action (1990)",
    abilities: ["Action Bastion beam mimicking", "Wiggle butt dance", "Inconceivable master of escape"],
    gadgets: ["Action Mask Toys", "Chocobi biscuits"],
    origin: "Kasukabe, Saitama Prefecture, Japan.",
    catchphrase: "Hey baby, do you like green peppers?",
    biography: "Shinnosuke is an eccentric kindergarten boy who loves Chocobi biscuits, Action Bastion, and flirting with ladies over 20, while despising green peppers and picking up his toys.",
    friends: ["Shiro", "Kazama", "Masao", "Nene", "Bo-chan"],
    enemies: ["Green peppers", "His mother Misae's 'fist-drills'"],
    trivia: ["He thinks his mom's fist drill is the scariest weapon on earth.", "Can communicate fluently with his dog Shiro."],
    relatedCharacterIds: ["shiro-char"]
  },
  {
    id: "shiro-char",
    cartoonId: "shinchan",
    name: "Shiro",
    slug: "shiro",
    role: "Supporting",
    description: "The fluffy white dog of the Nohara family who is easily the most responsible occupant of the household.",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Shin Chan Episode 2 (1992)",
    abilities: ["Rolling into a cotton ball", "Doing grocery runs", "Unmatched high canine IQ"],
    gadgets: ["Dog collar with Kasukabe police connection"],
    origin: "Found in a cardboard box on the street by Shin-chan.",
    catchphrase: "Woof! (Please feed me, Shinnosuke forgot again!)",
    biography: "Shiro is highly intelligent, often walking himself, buying groceries, and cleaning up Shin-chan's messes. Despite being neglected, he is fiercely loyal.",
    friends: ["Shinnosuke Nohara", "Himawari Nohara"],
    enemies: ["Fleas", "Empty pet food bowls"],
    trivia: ["His name literally means 'White'.", "Can perfectly mimic a cotton candy cloud."],
    relatedCharacterIds: ["shinchan-char"]
  },

  // Pokémon
  {
    id: "pikachu",
    cartoonId: "pokemon",
    name: "Pikachu",
    slug: "pikachu",
    role: "Main protagonist",
    description: "An electric-type Pokémon who refuses to reside in a Pokéball and became Ash's best friend.",
    image: "https://images.unsplash.com/photo-1608889174636-47a3fd9f7da4?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Pokémon Episode 1 (1997)",
    abilities: ["Thunderbolt", "Iron Tail", "Electro Ball", "Volt Tackle"],
    gadgets: ["None, carries high-voltage electricity in red cheeks"],
    origin: "Pallet Town forest, caught by Professor Oak.",
    catchphrase: "Pika-Pika! Pikachu!",
    biography: "Starting as a stubborn, disobedient starter Pokémon, Pikachu grew into the ultimate battle partner, defeating gods, champions, and Team Rocket over countless adventures.",
    friends: ["Ash Ketchum", "Charizard", "Misty", "Brock"],
    enemies: ["Team Rocket", "Meowth", "Legendary entities"],
    trivia: ["Refuses to ever evolve using a Thunder Stone.", "Has his own dedicated giant ketchup bottle obsession."],
    relatedCharacterIds: ["ash-char"]
  },
  {
    id: "ash-char",
    cartoonId: "pokemon",
    name: "Ash Ketchum",
    slug: "ash-ketchum",
    role: "Main protagonist",
    description: "A passionate, never-give-up Pokémon trainer from Pallet Town who finally achieved World Monarch status.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Pokémon Episode 1 (1997)",
    abilities: ["Uncanny battle strategy", "Aura manipulation", "Endless enthusiasm"],
    gadgets: ["Pokédex", "Z-Ring", "Dynamax Band", "Pokéballs"],
    origin: "Pallet Town, Kanto Region.",
    catchphrase: "Pikachu, I choose you!",
    biography: "Ash Ketchum is a high-spirited boy who travels across continents saving regions, bonding deeply with Pokémon, and finally winning the elite Masters Eight tournament to become the World Monarch.",
    friends: ["Pikachu", "Brock", "Misty", "Serena", "Goh"],
    enemies: ["Giovanni", "Team Rocket (Jesse and James)"],
    trivia: ["Remained exactly 10 years old for over 25 seasons.", "Has caught or befriended hundreds of unique Pokémon species."],
    relatedCharacterIds: ["pikachu"]
  },

  // Ben 10
  {
    id: "ben-tennyson",
    cartoonId: "ben10",
    name: "Ben Tennyson",
    slug: "ben-tennyson",
    role: "Main protagonist",
    description: "A cocky, quick-witted kid who uses his alien watchdog to defend Earth from intergalactic invasions.",
    image: "https://images.unsplash.com/photo-1563089145-599997674d42?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Ben 10 Season 1 Episode 1: 'And Then There Were 10' (2005)",
    abilities: ["10+ unique alien morphs", "Quick reflexes", "Tactical adaptation"],
    gadgets: ["Omnitrix", "Proto-Tool (via partners)"],
    origin: "Bellwood, USA, during a summer vacation camp.",
    catchphrase: "It's Hero Time!",
    biography: "Ben Tennyson found the watch that fell from space. With transformations like Heatblast, Four Arms, Diamonhead, and XLR8, he defeats intergalactic warlords while constantly teasing his cousin Gwen.",
    friends: ["Gwen Tennyson", "Grandpa Max", "Kevin Levin (Kevin 11)", "Rook Blonko"],
    enemies: ["Vilgax", "Dr. Animo", "Zs'Skayr", "Khyber"],
    trivia: ["Omnitrix was originally intended for his grandfather, Max Tennyson.", "His favorite smoothie flavor is Mr. Smoothy's grasshopper beef."],
    relatedCharacterIds: ["gwen-tennyson"]
  },
  {
    id: "gwen-tennyson",
    cartoonId: "ben10",
    name: "Gwen Tennyson",
    slug: "gwen-tennyson",
    role: "Supporting",
    description: "Ben's intelligent, martial arts-practicing cousin who discovers her own innate magical and alien heritage.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Ben 10 Season 1 Episode 1 (2005)",
    abilities: ["Anodite energy constructs", "Spell casting", "Gymnastic high combat"],
    gadgets: ["Spellbooks", "Charms of Bezel"],
    origin: "Bellwood, cousin of Ben.",
    catchphrase: "You are such a dweeb, Ben!",
    biography: "Often acts as the brain of the team. Gwen discovers she is part Anodite, allowing her to control pink mana fields and perform ancient magical rites. She saves Ben from his own stupidity countless times.",
    friends: ["Ben Tennyson", "Grandpa Max", "Kevin Levin"],
    enemies: ["Charmcaster", "Hex", "Vilgax"],
    trivia: ["Went on to attend college early due to her exceptional IQ.", "Can summon shields and tracks enemies using mana lines."],
    relatedCharacterIds: ["ben-tennyson"]
  },

  // Dragon Ball
  {
    id: "goku",
    cartoonId: "dragonball",
    name: "Son Goku",
    slug: "goku",
    role: "Main protagonist",
    description: "An incredibly powerful Saiyan martial artist who thrives on seeking stronger opponents to fight.",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Weekly Shōnen Jump (1984)",
    abilities: ["Kamehameha", "Super Saiyan Forms", "Ultra Instinct", "Spirit Bomb", "Instant Transmission"],
    gadgets: ["Power Pole", "Flying Nimbus", "Senzu Beans"],
    origin: "Planet Vegeta, sent to Earth as an infant to conquer it, but suffered memory loss from a head bump.",
    catchphrase: "Yo! I'm Goku!",
    biography: "Goku is pure of heart, simple-minded, but a genius in combat. He trains non-stop, achieves godly forms, and repeatedly saves the universe because he simply loves a good sparring match.",
    friends: ["Krillin", "Bulma", "Vegeta", "Piccolo", "Gohan"],
    enemies: ["Frieza", "Cell", "Majin Buu", "Jiren"],
    trivia: ["His Saiyan names is Kakarot.", "Afraid of nothing except medical needles and an angry Chi-Chi."],
    relatedCharacterIds: ["vegeta"]
  },
  {
    id: "vegeta",
    cartoonId: "dragonball",
    name: "Prince Vegeta",
    slug: "vegeta",
    role: "Supporting",
    description: "The proud, extremely competitive Prince of all Saiyans who wants to surpass Goku at any cost.",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Dragon Ball Z Chapter 5 (1989)",
    abilities: ["Final Flash", "Galick Gun", "Super Saiyan Blue", "Ultra Ego"],
    gadgets: ["Saiyan Scouter", "Gravity chamber simulator"],
    origin: "Planet Vegeta, royal blood heir.",
    catchphrase: "I am the Prince of all Saiyans!",
    biography: "Initially an ruthless enemy invader, Vegeta went through one of the greatest redemption arcs in anime, marrying Bulma, raising children, and fighting alongside Goku to break outer boundaries.",
    friends: ["Goku", "Bulma", "Trunks", "Piccolo"],
    enemies: ["Frieza", "Kakarot (Rival)"],
    trivia: ["Slightly shorter than Goku but has a much larger forehead.", "Genuinely cares for his daughter Bulla but refuses to show soft weakness."],
    relatedCharacterIds: ["goku"]
  },

  // Tom and Jerry
  {
    id: "tom-cat",
    cartoonId: "tomjerry",
    name: "Tom Cat",
    slug: "tom-cat",
    role: "Main protagonist",
    description: "A determined domestic cat who has dedicated his life to trapping Jerry, with disastrous results for the house furniture.",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Puss Gets the Boot (1940) as 'Jasper'",
    abilities: ["Instant bodily regeneration", "Expert piano performance", "Composing traps"],
    gadgets: ["Cast-iron frying pans", "TNT barrels", "Mouse traps"],
    origin: "Standard suburban household.",
    catchphrase: "*High pitched cat scream of absolute pain*",
    biography: "Tom is a classy cat who loves milk, napping, and playing instruments. He has standard hunter instincts, but his traps usually backfire on him due to gravity, physics, and Jerry's speed.",
    friends: ["Jerry (sometimes, secretly)", "Butch Cat"],
    enemies: ["Jerry Mouse", "Spike Bulldog", "Mammy Two Shoes' broom"],
    trivia: ["Can survive being smashed flat, blown up, or chopped into cubes.", "Actually plays classical piano flawlessly under pressure."],
    relatedCharacterIds: ["jerry-mouse"]
  },
  {
    id: "jerry-mouse",
    cartoonId: "tomjerry",
    name: "Jerry Mouse",
    slug: "jerry-mouse",
    role: "Main protagonist",
    description: "The tiny, brown, highly clever house mouse who turns Tom's hunts into a masterclass in comedy survival science.",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=500&fit=crop&q=80",
    firstAppearance: "Puss Gets the Boot (1940)",
    abilities: ["Absolute agility", "Structural manipulation", "Superb strength calibration"],
    gadgets: ["Cheese slices", "Pins", "Matches", "Fireworks"],
    origin: "Wall baseboard cavity, right beside Tom's doghouse.",
    catchphrase: "*Naughty giggle of triumph*",
    biography: "Jerry lives in a comfortable hollow wall. He loves cheese, protecting small canary birds or ducks, and teasing Tom. Deep down, he cares for Tom and cannot survive without their playful rivalry.",
    friends: ["Tuffy Mouse", "Spike Bulldog", "Tom (sometimes)"],
    enemies: ["Tom Cat", "Butch Cat"],
    trivia: ["Possesses supernatural strength when angry, easily lifting anvils.", "Once danced with Gene Kelly in a live-action crossover film."],
    relatedCharacterIds: ["tom-cat"]
  }
];

export const COLLECTIBLES: Collectible[] = [
  {
    id: "col-doraemon-toy",
    productName: "Vintage Doraemon Die-Cast Propeller Figure",
    price: 49.99,
    rating: 4.9,
    description: "A gorgeous, solid die-cast retro model of Doraemon with real rotating bamboo-copter and interchangeable face plates (happy, crying, shocked). Real collector quality with metallic finish.",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=400&fit=crop&q=80",
    category: "Figurines",
    ratingCount: 124,
    stock: 14,
    reviews: [
      { id: "rev1", username: "DoraFan99", rating: 5, comment: "Unbelievable details. The weight is fantastic and the pocket actually opens slightly!", date: "2026-05-12" },
      { id: "rev2", username: "NobisNob", rating: 4, comment: "Perfect on my desk. I wish it also had the Anywhere Door replica.", date: "2026-06-01" }
    ]
  },
  {
    id: "col-pokemon-set",
    productName: "Gotta Catch 'Em All: Premium Neon Poster",
    price: 24.99,
    rating: 4.8,
    description: "An 18x24 high-definition silkscreen poster depicting the 1st Generation starters (Bulbasaur, Charmander, Squirtle) and Pikachu in a stunning cyberpunk neon color-glow aesthetic. Fits standard custom frames.",
    image: "https://images.unsplash.com/photo-1613771404721-1f92d799e49f?w=400&h=400&fit=crop&q=80",
    category: "Posters",
    ratingCount: 310,
    stock: 85,
    reviews: [
      { id: "rev3", username: "PikaElectric", rating: 5, comment: "Colors pop extraordinarily under blacklight. Best poster on my wall hands down.", date: "2026-04-20" }
    ]
  },
  {
    id: "col-dragonball-goku",
    productName: "Super Saiyan Goku 1/8 Scale Masterpiece Figure",
    price: 129.99,
    rating: 5.0,
    description: "A massive, beautifully hand-painted action statue displaying Goku releasing his ultimate Kamehameha wave. Built-in LED lights embedded in the blue power base illuminate Goku's golden hair.",
    image: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=400&h=400&fit=crop&q=80",
    category: "Action Figures",
    ratingCount: 88,
    stock: 5,
    reviews: [
      { id: "rev4", username: "KakarotKira", rating: 5, comment: "The LED aura light is dynamic. This sculpture captures the rage perfectly.", date: "2026-06-10" }
    ]
  },
  {
    id: "col-tomjerry-canvas",
    productName: "Slapstick Symphonies Retro Wooden Wall Art",
    price: 74.99,
    rating: 4.7,
    description: "Premium laser-etched and stained cherrywood canvas illustrating Tom squeezed into a literal acoustic guitar shape while Jerry giggles. A spectacular conversation piece for classic collectors.",
    image: "https://images.unsplash.com/photo-1601647998801-b8471e48fd6b?w=400&h=400&fit=crop&q=80",
    category: "Wall Art",
    ratingCount: 42,
    stock: 19,
    reviews: []
  },
  {
    id: "col-ben10-sticker-pack",
    productName: "Omnitrix Alien Grid Holographic Sticker Pack",
    price: 9.99,
    rating: 4.6,
    description: "Pack of 12 premium thick-cut waterproof vinyl stickers of the classic Ben 10 aliens (Heatblast, Diamondhead, Ghostfreak, XLR8, etc.) with a shiny holographic futuristic chrome finish.",
    image: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=400&h=400&fit=crop&q=80",
    category: "Stickers",
    ratingCount: 155,
    stock: 200,
    reviews: [
      { id: "rev5", username: "TennysonFan", rating: 4, comment: "I stuck them on my laptop and their colors reflect beautifully. Top notch quality.", date: "2026-05-30" }
    ]
  },
  {
    id: "col-shinchan-butt-fig",
    productName: "Shinnosuke Cheeky Cosplay Desktop Figurine",
    price: 34.99,
    rating: 4.9,
    description: "Official Kasukabe Studio collectable. Shin-chan performing his ultimate trademark 'Wiggle Butt' dance in an adorable Action Bastion costume. Small, hilarious, and high-quality resin.",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=400&fit=crop&q=80",
    category: "Figurines",
    ratingCount: 94,
    stock: 22,
    reviews: [
      { id: "rev6", username: "ShinChuu", rating: 5, comment: "Genuinely puts a massive smile on my face every single morning. Best desktop companion.", date: "2026-06-15" }
    ]
  },
  {
    id: "col-custom-frame-black",
    productName: "Neon Cyan Smart LED Poster Frame",
    price: 59.99,
    rating: 4.8,
    description: "Specifically designed for standard 18x24 collectors posters. Includes integrated smart USB-powered Neon Aqua border lightning. Elevates any standard cartoon poster into a sci-fi museum masterpiece.",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=400&fit=crop&q=80",
    category: "Custom Frames",
    ratingCount: 79,
    stock: 30,
    reviews: []
  },
  {
    id: "col-spongebob-socks",
    productName: "Bikini Bottom Pineapple Canvas Print",
    price: 89.99,
    rating: 4.9,
    description: "An elegant, textured cotton canvas print depicting SpongeBob's cozy pineapple home under the sea, with gorgeous lighting and ambient jellyfish silhouettes. Highly detailed premium art.",
    image: "https://images.unsplash.com/photo-1594736297302-019df5835c65?w=400&h=400&fit=crop&q=80",
    category: "Wall Art",
    ratingCount: 112,
    stock: 12,
    reviews: []
  }
];
