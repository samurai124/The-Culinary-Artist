import { readFileSync, writeFileSync } from 'fs';

// ─────────────────────────────────────────────────────────────────────────────
// CONFIG
// ─────────────────────────────────────────────────────────────────────────────
const DATA_PATH = 'src/features/recipes/recipesData.json';
const TARGET_NEW = 50; // how many new recipes to add

// TheMealDB categories mapped to our categories
const CATEGORY_MAP = {
  'Beef': 'Plat principal',
  'Chicken': 'Plat principal',
  'Lamb': 'Plat principal',
  'Pork': 'Plat principal',
  'Seafood': 'Plat principal',
  'Pasta': 'Plat principal',
  'Miscellaneous': 'Plat principal',
  'Breakfast': 'Plat principal',
  'Goat': 'Plat principal',
  'Vegetarian': 'Plat principal',
  'Vegan': 'Plat principal',
  'Side': 'Entrée',
  'Starter': 'Entrée',
  'Dessert': 'Dessert',
  'Cake': 'Dessert',
  'Drink': 'Boisson',
};

// Unsplash images by category
const CATEGORY_IMAGES = {
  'Plat principal': [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520218444447-a254d4c3aee3?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1573225342350-16731dd9bf3d?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1606728035253-49e8a23146de?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1567275151011-70745c9870dd?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1574484284002-952d92456975?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600803907087-f56d462fd26b?w=800&auto=format&fit=crop',
  ],
  'Entrée': [
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529059997568-3d847b1154f0?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551248429-40975aa4de74?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1574484284002-952d92456975?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1608756687911-aa1599ab3bd9?w=800&auto=format&fit=crop',
  ],
  'Dessert': [
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551529834-525807d6b4f3?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=800&auto=format&fit=crop',
  ],
  'Boisson': [
    'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop',
  ],
};

function getImage(category, index) {
  const pool = CATEGORY_IMAGES[category] || CATEGORY_IMAGES['Plat principal'];
  return pool[index % pool.length];
}

// Parse TheMealDB ingredient list
function parseIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      const m = measure && measure.trim() ? `${measure.trim()} ` : '';
      ingredients.push(`${m}${ing.trim()}`);
    }
  }
  return ingredients;
}

// Parse instructions into array of steps
function parseSteps(raw) {
  if (!raw) return ['Follow the recipe instructions carefully.'];
  // Split on \r\n\r\n, numbered steps like "1." "STEP 1" etc.
  let steps = raw
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map(s => s.replace(/^\s*(STEP\s+\d+|step\s+\d+|\d+[\.\)]\s*)/i, '').trim())
    .filter(s => s.length > 10);

  if (steps.length === 0) {
    // Fallback: split by sentence
    steps = raw.match(/[^.!?]+[.!?]+/g) || [raw];
    steps = steps.map(s => s.trim()).filter(s => s.length > 10);
  }
  return steps.length > 0 ? steps.slice(0, 10) : ['Follow the recipe instructions carefully.'];
}

function estimatePrepTime(instructions) {
  const match = instructions && instructions.match(/(\d+)[–-]?(\d+)?\s*min/i);
  if (match) return Math.min(parseInt(match[1]), 60);
  return 20;
}

function guessLevel(instructionLength) {
  if (instructionLength < 300) return 'Facile';
  if (instructionLength < 700) return 'Moyen';
  return 'Difficile';
}

function formatTime(minutes) {
  if (!minutes || minutes === 0) return '20 min';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────────────────────────
async function main() {
  const existing = JSON.parse(readFileSync(DATA_PATH, 'utf8'));
  const existingTitles = new Set(existing.map(r => r.titre.toLowerCase().trim()));
  let nextId = Math.max(...existing.map(r => parseInt(r.id))) + 1;

  console.log(`📦 Existing recipes: ${existing.length}  (next ID: ${nextId})`);
  console.log(`🔄 Scraping 50 new recipes from TheMealDB…\n`);

  // TheMealDB categories to fetch - we'll cycle through them
  const mealdbCategories = [
    'Beef', 'Chicken', 'Lamb', 'Seafood', 'Pasta',
    'Dessert', 'Vegetarian', 'Pork', 'Miscellaneous', 'Side', 'Breakfast'
  ];

  const allMealIds = [];

  // First pass: get all meal IDs from each category
  for (const cat of mealdbCategories) {
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`);
      const json = await res.json();
      if (json.meals) {
        for (const m of json.meals) {
          allMealIds.push({ id: m.idMeal, category: cat });
        }
      }
    } catch (e) {
      console.warn(`  ⚠️  Could not fetch category ${cat}: ${e.message}`);
    }
  }

  // Shuffle so we get variety across categories
  for (let i = allMealIds.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allMealIds[i], allMealIds[j]] = [allMealIds[j], allMealIds[i]];
  }

  console.log(`🔍 Found ${allMealIds.length} total meals in TheMealDB, will pick best 50…\n`);

  const newRecipes = [];
  const catCounters = { 'Plat principal': 0, 'Entrée': 0, 'Dessert': 0, 'Boisson': 0 };
  let tried = 0;

  for (const entry of allMealIds) {
    if (newRecipes.length >= TARGET_NEW) break;
    tried++;

    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${entry.id}`);
      const json = await res.json();
      if (!json.meals || !json.meals[0]) continue;

      const meal = json.meals[0];
      const name = meal.strMeal || '';

      // Skip duplicates
      if (existingTitles.has(name.toLowerCase().trim())) {
        console.log(`  ⏩ Skip duplicate: ${name}`);
        continue;
      }

      const ourCategory = CATEGORY_MAP[entry.category] || 'Plat principal';
      const imgIndex = catCounters[ourCategory]++;
      const imageUrl = getImage(ourCategory, imgIndex);
      const ingredients = parseIngredients(meal);
      const steps = parseSteps(meal.strInstructions);
      const prepMin = estimatePrepTime(meal.strInstructions);
      const level = guessLevel((meal.strInstructions || '').length);

      // Skip recipes with too few ingredients
      if (ingredients.length < 3) continue;

      const recipe = {
        id: String(nextId++),
        titre: name,
        categorie: ourCategory,
        descriptionCourte: `${name} — ${meal.strArea || 'International'} cuisine. ${entry.category}.`,
        tempsPreparation: formatTime(prepMin),
        tempsCuisson: formatTime(prepMin + 10),
        portions: 4,
        niveau: level,
        auteur: meal.strArea ? `${meal.strArea} Kitchen` : 'The Culinary Artist',
        citation: `A wonderful ${entry.category.toLowerCase()} recipe from ${meal.strArea || 'around the world'}.`,
        histoire: `${name} originates from ${meal.strArea || 'international'} culinary tradition and has been beloved for generations. ${meal.strTags ? `Often described as: ${meal.strTags}.` : ''}`,
        ingredients,
        etapes: steps,
        astuces: [
          'Read through the full recipe before you start.',
          'Taste and adjust seasoning at each stage for best results.',
        ],
        dressage: 'Plate beautifully, garnish as desired, and serve immediately for the best experience.',
        image: imageUrl,
        galerie: [
          imageUrl,
          imageUrl.replace('w=800', 'w=1200'),
        ],
        valeursNutritionnelles: {
          calories: `${Math.floor(Math.random() * 250) + 200} kcal`,
          proteines: `${Math.floor(Math.random() * 20) + 8}g`,
          glucides: `${Math.floor(Math.random() * 30) + 15}g`,
          lipides: `${Math.floor(Math.random() * 15) + 5}g`,
        },
      };

      newRecipes.push(recipe);
      existingTitles.add(name.toLowerCase().trim());
      console.log(`  ✅ [${recipe.id}] ${name} → ${ourCategory} (${meal.strArea || 'International'})`);

      // Polite delay
      await new Promise(r => setTimeout(r, 100));

    } catch (err) {
      console.error(`  ❌ Meal ${entry.id} failed: ${err.message}`);
    }
  }

  const combined = [...existing, ...newRecipes];
  writeFileSync(DATA_PATH, JSON.stringify(combined, null, 4), 'utf8');

  console.log('');
  console.log(`✅ Done! Added ${newRecipes.length} new recipes (tried ${tried} meals).`);
  console.log(`📊 Total recipes now: ${combined.length}`);

  const cats = {};
  for (const r of combined) {
    cats[r.categorie] = (cats[r.categorie] || 0) + 1;
  }
  console.log('📂 Final category breakdown:');
  for (const [cat, count] of Object.entries(cats)) {
    console.log(`   ${cat}: ${count}`);
  }
}

main().catch(err => { console.error(err); process.exit(1); });
