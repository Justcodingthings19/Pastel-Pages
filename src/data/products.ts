import { Product } from '../types';

// Let's define the 9 core categories with their 15 specific product titles
const categoryRawData: {
  category: string;
  icon: string;
  image: string;
  items: string[];
  subcategories: string[];
  brands: string[];
  imageBank: string[];
}[] = [
  {
    category: "Books",
    icon: "BookOpen",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600",
    subcategories: ["Self Help", "Fiction", "Biography", "Academic", "Manga", "Comics", "Poetry"],
    brands: ["Penguin Business", "HarperCollins", "Shinkai Co.", "Bloomsbury", "Plata Publishing", "Random House", "NCERT Press"],
    imageBank: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600"
    ],
    items: [
      "Atomic Habits", "Rich Dad Poor Dad", "Ikigai", "The Psychology of Money", "Deep Work",
      "Harry Potter Collection", "Wings of Fire", "The Alchemist", "Think and Grow Rich",
      "Diary of a Wimpy Kid", "NCERT Science Books", "Engineering Mathematics", "Manga Collection",
      "Comic Book Collection", "Poetry Collection"
    ]
  },
  {
    category: "Stationery",
    icon: "PenTool",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600",
    subcategories: ["Pens", "Highlighters", "Notebooks", "Diaries", "Geometry Kits", "Calculators", "Markers"],
    brands: ["Pastel Velvet", "DraftPro", "Zebra Mild", "StickWithMe", "Aesthetic Agenda", "Casio Pro", "Sharpie Art"],
    imageBank: [
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1531346878377-a5ec20888e57?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600"
    ],
    items: [
      "Premium Gel Pen Set", "Mechanical Pencil Set", "Highlighter Pack", "Sticky Notes Collection",
      "Study Planner", "Academic Notebook", "Luxury Journal", "Daily Diary",
      "Geometry Box", "Scientific Calculator", "Whiteboard Markers", "Colored Pens",
      "Fountain Pen Set", "Index Tabs", "Clipboard Organizer"
    ]
  },
  {
    category: "Art Supplies",
    icon: "Palette",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600",
    subcategories: ["Watercolors", "Acrylic Paints", "Canvas Boards", "Paint Brushes", "Alcohol Markers", "Calligraphy Kits", "Scrapbooking Supplies"],
    brands: ["Sakura Art", "Liquitex Basics", "Mont Marte", "Mildliner", "Artisan Forge", "Speedball Luxe", "Canson"],
    imageBank: [
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1551029506-0807df4e2031?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600"
    ],
    items: [
      "Watercolor Set", "Acrylic Paint Kit", "Sketchbook", "Canvas Board",
      "Paint Brush Set", "Alcohol Markers", "Oil Pastels", "Charcoal Pencil Kit",
      "Calligraphy Set", "Brush Pens", "Diamond Painting Kit", "Scrapbooking Kit",
      "Coloring Book", "Palette Knife Set", "Artist Easel"
    ]
  },
  {
    category: "Kawaii Collection",
    icon: "Heart",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
    subcategories: ["Anime Notebooks", "Cute Pens", "Decorative Stickers", "Washi Tapes", "Acrylic Bookmarks", "Mini Printers", "Pencil Pouches", "Cute Planners"],
    brands: ["Sailor Dream", "Rabbity Crafts", "ChibiBox", "Beary Cozy", "PrintyBear", "Neko Comfort", "MangaVibe"],
    imageBank: [
      "https://images.unsplash.com/photo-1595121271032-1596a575a7c5?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1627389955611-70c92a5d2e2f?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1627389955611-70c92a5d2e2f?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1595121271032-1596a575a7c5?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600"
    ],
    items: [
      "Anime Notebook", "Cute Bear Journal", "Bunny Pen Set", "Kawaii Sticky Notes",
      "Decorative Stickers", "Washi Tape Collection", "Acrylic Bookmark", "Mini Thermal Printer",
      "Cat Pencil Pouch", "Panda Highlighter Set", "Cute Desk Organizer", "Cartoon Erasers",
      "Character Planner", "Anime Study Kit", "Kawaii Gift Box"
    ]
  },
  {
    category: "Reading Accessories",
    icon: "Bookmark",
    image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=600",
    subcategories: ["Book Lights", "Book Stands", "Book Sleeves", "Reading Journals", "Literary Tote Bags", "Magnetic Bookmarks"],
    brands: ["Circadian Light", "SafeReads", "GreenBamboo", "Tuscany Crafts", "MidasTouch", "Voyager", "ClayCraft"],
    imageBank: [
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600"
    ],
    items: [
      "Book Light", "Magnetic Bookmark", "Literary Tote Bag", "Reading Journal",
      "Book Sleeve", "Wooden Book Stand", "Adjustable Book Holder", "Reading Glasses Case",
      "Page Markers", "Kindle Cover", "Cozy Reading Blanket", "Book Lover Mug",
      "Reading Lamp", "Bookmark Gift Set", "Travel Reading Kit"
    ]
  },
  {
    category: "Student Essentials",
    icon: "GraduationCap",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
    subcategories: ["Study Planners", "Flash Cards", "Laptop Sleeves", "Backpacks", "Desk Mats", "Water Bottles", "Study Lamps"],
    brands: ["Aesthetic Agenda", "FocusFlow", "MemoryJogger", "Campus Gear", "Smarty Math", "ProtecTech", "LogiCozy"],
    imageBank: [
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1531346878377-a5ec20888e57?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=600"
    ],
    items: [
      "Study Planner", "Flash Cards", "Laptop Sleeve", "Backpack",
      "Desk Mat", "Water Bottle", "Study Timer", "Note Organizer",
      "Tablet Stand", "Exam Preparation Kit", "Productivity Journal", "Sticky Note Pack",
      "Study Lamp", "Wireless Mouse", "Study Bundle Box"
    ]
  },
  {
    category: "Gifts & Subscription Boxes",
    icon: "Gift",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600",
    subcategories: ["Mystery Book Boxes", "Monthly Stationery Boxes", "Teacher Gifts", "Graduation Hampers", "Festival Gift Sets"],
    brands: ["Pastel Box", "Scribe Box", "LuxeClass", "SereneBox", "SparkleFest", "Creator Box", "Signature Box"],
    imageBank: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1513201099305-a972c67b0998?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=1200"
    ],
    items: [
      "Mystery Book Box", "Monthly Stationery Box", "Graduation Gift Hamper", "Teacher Appreciation Gift",
      "Birthday Book Gift Set", "Exam Success Gift Box", "Art Lover Gift Kit", "Reader's Deluxe Box",
      "Personalized Notebook Gift", "Custom Journal Set", "Holiday Gift Hamper", "Kawaii Surprise Box",
      "Self-Care Reading Box", "Student Starter Pack", "Festive Celebration Box"
    ]
  },
  {
    category: "Kids Corner",
    icon: "Baby",
    image: "https://images.unsplash.com/photo-1515488042361-404e92539b20?auto=format&fit=crop&q=80&w=600",
    subcategories: ["Activity Kits", "Alphabet Books", "Flash Cards", "Learning Charts", "Building Blocks", "Storytelling Toys", "Educational Games"],
    brands: ["Playful Learn", "MathPlay", "Woodland Crafts", "LiquidScience", "Puzzlo", "BrightRewards", "TechKids"],
    imageBank: [
      "https://images.unsplash.com/photo-1515488042361-404e92539b20?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600"
    ],
    items: [
      "Alphabet Flash Cards", "Number Learning Kit", "Building Blocks Set", "STEM Learning Kit",
      "Educational Puzzle Set", "Activity Workbook", "Story Book Collection", "Drawing Kit For Kids",
      "Magnetic Board", "Shape Sorting Toy", "Educational Laptop Toy", "Science Experiment Kit",
      "Reward Sticker Pack", "Learning Chart Bundle", "Storytelling Puppet Set"
    ]
  },
  {
    category: "Kids Toys & Games",
    icon: "Gamepad2",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=600",
    subcategories: ["Building Blocks", "Educational Games", "Activity Kits", "Storytelling Toys", "Creative Craft"],
    brands: ["Woody Builder", "BrainJoy", "EcoPlay", "Mastermind Chess", "Rubik Pro", "CodePlay", "SafariVibe"],
    imageBank: [
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1515488042361-404e92539b20?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600"
    ],
    items: [
      "Wooden Building Blocks", "Memory Matching Game", "Educational Board Game", "Junior Chess Set",
      "Rubik's Cube", "Word Building Game", "Science Discovery Kit", "Math Learning Game",
      "Puzzle Adventure Set", "Animal Figurine Set", "LEGO Style Construction Kit", "Kids Coding Game",
      "Interactive Globe", "Toy Train Learning Set", "Creative Craft Box"
    ]
  }
];

// Compile raw lists into 135 structured premium products
const generateProducts = (): Product[] => {
  const result: Product[] = [];
  
  const categoryPrefixes: Record<string, string> = {
    'Books': 'bk',
    'Stationery': 'st',
    'Art Supplies': 'art',
    'Kawaii Collection': 'kaw',
    'Reading Accessories': 'rd',
    'Student Essentials': 'std',
    'Gifts & Subscription Boxes': 'gft',
    'Kids Corner': 'kdc',
    'Kids Toys & Games': 'kdt'
  };

  categoryRawData.forEach((catData, catIdx) => {
    catData.items.forEach((itemName, itemIdx) => {
      const prefix = categoryPrefixes[catData.category] || catData.category.substring(0, 3).toLowerCase().replace(/[^a-z]/g, '');
      const id = `prod-${prefix}-${itemIdx + 1}`;
      
      // Determine subcategory rotated selection
      const subcategory = catData.subcategories[itemIdx % catData.subcategories.length];
      
      // Determine brand rotated selection
      const brand = catData.brands[itemIdx % catData.brands.length];

      // Mapped prices & original prices dynamically but stable
      const basePriceBase = 150 + (itemIdx * 55) + (catIdx * 120);
      const price = Math.round(basePriceBase / 10) * 10 - 1; // e.g. 549, 1250, etc.
      const originalPrice = Math.round((price * 1.35) / 10) * 10;
      
      // Rotated badges
      const isBestSeller = itemIdx % 4 === 0;
      const isNewArrival = itemIdx % 4 === 1;
      const isTrending = itemIdx % 4 === 2;
      const isLimitedEdition = itemIdx % 4 === 3;

      // Programmatic 6 high-quality image arrays per item rotated dynamically so they are gorgeous and unique
      const rotatedImages: string[] = [];
      for (let i = 0; i < 6; i++) {
        const imgIndex = (itemIdx + i) % catData.imageBank.length;
        rotatedImages.push(catData.imageBank[imgIndex]);
      }

      const rating = parseFloat((4.4 + ((itemIdx * 0.13) % 0.6)).toFixed(1));
      const reviewCount = 20 + ((itemIdx * 19) % 310);
      const stock = 8 + ((itemIdx * 7) % 45);

      const tagline = `Experience the pristine craftsmanship of our premium hand-selected ${itemName}. Perfect for creative workspaces.`;
      const description = `This cozy ${itemName} brings timeless elegance to your daily routine. Crafted with high contrast premium sustainable resources, this is a beautiful addition to any collection of high-end boutique supplies. Perfectly balanced, aesthetically tailored, and highly recommended.`;

      const details = [
        `Brand Line: ${brand} Premium edition`,
        `Product Class: Durable Professional Grade`,
        `Safety Standard: Certified Non-toxic & Kid-friendly`,
        `Packaging: Signature Pastel Box gift packaging`,
        `Designed in: Tokyo, Japan`
      ];

      const features = [
        "100% Acid-free eco-conscious elements and materials",
        "Pristine velvet soft touch sensory surface lining",
        "Includes a certificate of authenticity card with gold stamp",
        "10-Day return window with free local pickup courier"
      ];

      result.push({
        id,
        name: itemName,
        tagline,
        price,
        originalPrice,
        rating,
        reviewCount,
        stock,
        images: rotatedImages,
        category: catData.category,
        subcategory,
        description,
        details,
        features,
        isBestSeller,
        isTrending,
        isNewArrival,
        isLimitedEdition,
        brand
      });
    });
  });

  return result;
};

export const productsData: Product[] = generateProducts();

export const productCategories = categoryRawData.map(c => ({
  name: c.category,
  icon: c.icon,
  subcategories: c.subcategories,
  image: c.image
}));
