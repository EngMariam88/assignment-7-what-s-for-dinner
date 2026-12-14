//variables of main-left(image-up)
var meal_image = document.getElementById("mealImage");
var meal_rating = document.getElementById("mealRating");
var meal_review = document.getElementById("mealReview");

//variables of main-left(image-down)
var prep_time = document.getElementById("prepTime");
var cook_time = document.getElementById("cookTime");
var serving = document.getElementById("servings");

//variables of main-right(up- badges)
var meal_difficulty = document.getElementById("mealDifficulty");
var meal_cuisine = document.getElementById("mealCuisine");

//variables of main-right(up-name,desc,alert)
var meal_name = document.getElementById("mealName");
var meal_description = document.getElementById("mealDescription");
var meal_alert = document.getElementById("long-prep-alert");

//variables of main-right(tab-ul-ingredient)
var ingredients_list = document.getElementById("ingredientsList");

//variables of main-right(tab-ul-instructions)
var instructions_list = document.getElementById("instructionsList");

//variables of main-right(tab-strong-nutrition)
var calories = document.getElementById("nutritionCalories");
var protein = document.getElementById("nutritionProtein");
var carbs = document.getElementById("nutritionCarbs");
var fats = document.getElementById("nutritionFats");
var fiber = document.getElementById("nutritionFiber");
var sodium = document.getElementById("nutritionSodium");

//variables of main-right(tab-chef-tips)
var tips_list = document.getElementById("tipsList");

//variables of random button
var random_btn = document.getElementById("random-btn");

var allmeals = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    difficulty: "Easy",
    cuisine: "Italian",
    image: "images/SpaghettiCarbonara.avif",
    rating: 4.8,
    reviews: 234,
    preptime: 15,
    cooktime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],
    nutrition: {
      calories: 520,
      protein: 28,
      carbs: 62,
      fat: 18,
      fiber: 3,
      sodium: 680,
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Never add cream - authentic carbonara is made with eggs only",
    ],
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    difficulty: "Intermediate",
    cuisine: "Italian",
    image: "images/MargheritaPizza.avif",
    rating: 4.9,
    reviews: 512,
    preptime: 90,
    cooktime: 12,
    servings: 2,
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    nutrition: {
      calories: 580,
      protein: 24,
      carbs: 68,
      fat: 22,
      fiber: 4,
      sodium: 920,
    },
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
  },
  {
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    difficulty: "Easy",
    cuisine: "American",
    image: "images/BBQPulledPork.avif",
    rating: 4.7,
    reviews: 412,
    preptime: 15,
    cooktime: 240,
    servings: 4,
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving",
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top.",
    ],
    nutrition: {
      calories: 620,
      protein: 48,
      carbs: 52,
      fat: 22,
      fiber: 3,
      sodium: 1180,
    },
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months",
    ],
  },
  {
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    difficulty: "Easy",
    cuisine: "American",
    image: "images/beefTacos.avif",
    rating: 4.6,
    reviews: 278,
    preptime: 15,
    cooktime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    nutrition: {
      calories: 420,
      protein: 26,
      carbs: 32,
      fat: 20,
      fiber: 4,
      sodium: 780,
    },
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },
  {
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    difficulty: "Easy",
    cuisine: "Italian",
    image: "images/CapreseSandwich.avif",
    rating: 4,
    reviews: 189,
    preptime: 10,
    cooktime: 5,
    servings: 2,
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    nutrition: {
      calories: 480,
      protein: 22,
      carbs: 48,
      fat: 22,
      fiber: 3,
      sodium: 680,
    },
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    difficulty: "Easy",
    cuisine: "Asian",
    image: "images/ChickenStir-Fry.avif",
    rating: 4.5,
    reviews: 324,
    preptime: 15,
    cooktime: 15,
    servings: 4,
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles.",
    ],
    nutrition: {
      calories: 320,
      protein: 34,
      carbs: 18,
      fat: 12,
      fiber: 5,
      sodium: 840,
    },
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    description: "Quick and healthy stir-fry with colorful vegetables",
    difficulty: "Intermediate",
    cuisine: "Asian",
    image: "images/ChickenTikkaMasala.avif",
    rating: 4.7,
    reviews: 389,
    preptime: 20,
    cooktime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice",
    ],
    nutrition: {
      calories: 450,
      protein: 38,
      carbs: 24,
      fat: 22,
      fiber: 4,
      sodium: 760,
    },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },
  {
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    image: "images/GreekMoussaka.avif",
    rating: 4.8,
    reviews: 234,
    preptime: 30,
    cooktime: 60,
    servings: 4,
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    nutrition: {
      calories: 580,
      protein: 36,
      carbs: 32,
      fat: 32,
      fiber: 8,
      sodium: 820,
    },
    tips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving",
    ],
  },
  {
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    difficulty: "Easy",
    cuisine: "Seafood",
    image: "images/HoneyGarlicSalmon.avif",
    rating: 4.9,
    reviews: 187,
    preptime: 10,
    cooktime: 15,
    servings: 2,
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced",
    ],
    instructions: [
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.",
    ],
    nutrition: {
      calories: 380,
      protein: 35,
      carbs: 28,
      fat: 14,
      fiber: 0,
      sodium: 720,
    },
    tips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal",
    ],
  },
  {
    name: "Pad Thai",
    description: "Pan-seared salmon with a sweet and savory glaze",
    difficulty: "Intermediate",
    cuisine: "Asian",
    image: "images/PadThai.avif",
    rating: 4.8,
    reviews: 445,
    preptime: 20,
    cooktime: 15,
    servings: 2,
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    nutrition: {
      calories: 540,
      protein: 32,
      carbs: 62,
      fat: 16,
      fiber: 4,
      sodium: 1120,
    },
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    image: "images/MediterraneanQuinoaBowl.avif",
    rating: 4.5,
    reviews: 156,
    preptime: 20,
    cooktime: 35,
    servings: 2,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
    ],
    nutrition: {
      calories: 480,
      protein: 18,
      carbs: 58,
      fat: 20,
      fiber: 10,
      sodium: 540,
    },
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },
];

function displayMeal(meal) {
  meal_name.textContent = meal.name;
  meal_description.textContent = meal.description;
  meal_cuisine.textContent = meal.cuisine;
  meal_difficulty.textContent = meal.difficulty;
  meal_image.src = meal.image;
  meal_rating.textContent = meal.rating;
  meal_review.textContent = meal.reviews;
  prep_time.textContent = meal.preptime;
  cook_time.textContent = meal.cooktime;
  serving.textContent = meal.servings;
  calories.textContent = meal.nutrition.calories;
  protein.textContent = meal.nutrition.protein;
  carbs.textContent = meal.nutrition.carbs;
  fats.textContent = meal.nutrition.fat;
  fiber.textContent = meal.nutrition.fiber;
  ingredients_list.innerHTML = "";
  meal.ingredients.forEach(function (item, index) {
    ingredients_list.innerHTML += `<li class="d-flex align-items-start gap-3 mb-3">
                      <span
                        class="d-flex align-items-center justify-content-center py-1 px-2 rounded-circle bg-warning text-white fw-bold"
                        >${index + 1}</span
                      >
                      <span>${item}</span>
                    </li>`;
  });
  instructions_list.innerHTML = "";
  meal.instructions.forEach(function (step, index) {
    instructions_list.innerHTML += `<li class="d-flex align-items-start gap-3 mb-3">
                      <span
                        class="d-flex align-items-center justify-content-center px-3 py-2 rounded-2 bg-warning text-white fw-bold"
                        >${index + 1}</span
                      >
                      <span
                        >${step}</span
                      >
                    </li>`;
  });
  tips_list.innerHTML = "";
  meal.tips.forEach(function (tip) {
    tips_list.innerHTML += `<div
                      class="d-flex align-items-center gap-3 rounded-3 bg-warning-subtle border-start border-4 border-warning py-3"
                    >
                      <i
                        class="fa-solid fa-circle-check text-warning-emphasis fs-5"
                      ></i>
                      <span
                        >${tip}</span
                      >
                    </div>`;
  });

  var totalTime = meal.preptime + meal.cooktime;
  if (totalTime > 45) {
    meal_alert.classList.remove("d-none");
  } else {
    meal_alert.classList.add("d-none");
  }
}

var oldValue;
function showRandomMeal() {
  var newValue = Math.floor(Math.random() * allmeals.length);
  while (newValue === oldValue) {
    newValue = Math.floor(Math.random() * allmeals.length);
  }
  oldValue = newValue;
  displayMeal(allmeals[newValue]);
}

showRandomMeal();
