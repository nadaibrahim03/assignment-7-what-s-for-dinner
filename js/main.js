const food = [
  {
    name: "Koshari",
    descriptions: "Egypt's national dish of rice, lentils, pasta and chickpeas with spicy tomato sauce",
    image: "images/koshari.jpg",
    cuisine: "Egyptian",
    difficulty: "Medium",
    rate: 4.9,
    review: 412,
    prepartionTime: 25,
    cookingTime: 40,
    serve: 5,
    ingredients: [
      "1 cup rice", "1 cup brown lentils", "1 cup short pasta", "1/2 cup chickpeas",
      "3 onions, thinly sliced", "400g tomato sauce", "2 tbsp vinegar", "4 cloves garlic", "1 tsp cumin"
    ],
    instructions: [
      "Boil the lentils until tender, then drain.",
      "Cook the rice and the pasta separately.",
      "Fry the sliced onions until deep golden and crispy.",
      "Simmer the tomato sauce with garlic, cumin and a splash of vinegar.",
      "Layer rice, lentils, pasta and chickpeas, then top with sauce and crispy onions."
    ],
    nutrition: { calories: 480, protein: 16, carbs: 82, fat: 10, fiber: 11, sodium: 590 },
    tips: ["Use the onion frying oil to flavor the rice.", "Serve with extra garlic-vinegar sauce and hot sauce."]
  },
  {
    name: "Molokhia with Chicken",
    descriptions: "Silky green molokhia soup with garlic and coriander, served over rice",
    image: "images/molokhiawithchicken.jpg",
    cuisine: "Egyptian",
    difficulty: "Medium",
    rate: 4.8,
    review: 356,
    prepartionTime: 20,
    cookingTime: 60,
    serve: 4,
    ingredients: [
      "500g molokhia leaves, fresh or frozen", "4 chicken thighs", "6 cloves garlic, crushed",
      "1 tbsp ground coriander", "2 tbsp ghee", "1.5 liters chicken stock", "1 bay leaf", "2 cups cooked rice"
    ],
    instructions: [
      "Boil the chicken with bay leaf and salt to make a stock, then remove the chicken.",
      "Bring the stock back to a gentle simmer and add the molokhia. Do not let it boil hard.",
      "Fry the garlic and coriander in ghee until golden.",
      "Pour the garlic mixture into the molokhia and stir.",
      "Grill or fry the chicken until golden and serve with rice."
    ],
    nutrition: { calories: 410, protein: 34, carbs: 38, fat: 14, fiber: 6, sodium: 640 },
    tips: ["Never boil molokhia hard or it turns stringy.", "Serve with lemon and warm bread."]
  },
  {
    name: "Fattah with Lamb",
    descriptions: "Layers of crispy bread, rice and tender lamb with garlic tomato sauce",
    image: "images/fattahlamb.jpg",
    cuisine: "Egyptian",
    difficulty: "Hard",
    rate: 4.7,
    review: 289,
    prepartionTime: 30,
    cookingTime: 90,
    serve: 6,
    ingredients: [
      "1kg lamb on the bone", "2 cups rice", "4 pita loaves", "4 cloves garlic, minced",
      "3 tbsp vinegar", "2 cups tomato sauce", "3 tbsp ghee", "Cardamom and bay leaf"
    ],
    instructions: [
      "Boil the lamb with cardamom, bay leaf and salt for about 75 minutes until very tender.",
      "Cook the rice in some of the lamb broth.",
      "Toast the pita pieces in the oven until crispy.",
      "Fry the garlic in ghee, add vinegar, then the tomato sauce, and simmer 10 minutes.",
      "Layer bread, rice and lamb, then pour over the sauce and some broth."
    ],
    nutrition: { calories: 720, protein: 42, carbs: 70, fat: 30, fiber: 4, sodium: 820 },
    tips: ["Pour the broth right before serving so the bread stays slightly crunchy.", "Serve it for family gatherings and holidays."]
  },
  {
    name: "Ful Medames",
    descriptions: "Slow-cooked fava beans with olive oil, lemon and cumin, the classic Egyptian breakfast",
    image: "images/foul.jpg",
    cuisine: "Egyptian",
    difficulty: "Easy",
    rate: 4.6,
    review: 540,
    prepartionTime: 10,
    cookingTime: 20,
    serve: 2,
    ingredients: ["2 cups cooked fava beans", "3 tbsp olive oil", "2 cloves garlic", "1 lemon, juiced", "1 tsp cumin", "1 tomato, diced", "Fresh parsley"],
    instructions: [
      "Warm the fava beans with a little water in a pot.",
      "Mash them roughly with a fork.",
      "Stir in garlic, cumin, lemon juice and salt.",
      "Top with olive oil, tomato and parsley."
    ],
    nutrition: { calories: 350, protein: 20, carbs: 45, fat: 12, fiber: 14, sodium: 480 },
    tips: ["Add a boiled egg on top for extra protein.", "Eat it with baladi bread and pickles."]
  },
  {
    name: "Ta'ameya",
    descriptions: "Crispy Egyptian falafel made with fava beans, herbs and sesame",
    image: "images/taaemya.jpg",
    cuisine: "Egyptian",
    difficulty: "Medium",
    rate: 4.8,
    review: 310,
    prepartionTime: 30,
    cookingTime: 15,
    serve: 4,
    ingredients: ["2 cups dried split fava beans, soaked overnight", "1 bunch parsley", "1 bunch coriander", "1 onion", "4 cloves garlic", "1 tsp cumin", "Sesame seeds", "Oil for frying"],
    instructions: [
      "Blend the soaked beans with the herbs, onion, garlic and spices into a thick paste.",
      "Rest the mix for 15 minutes and add a pinch of baking soda.",
      "Shape into small patties and sprinkle with sesame seeds.",
      "Deep-fry in hot oil until deep golden and crispy."
    ],
    nutrition: { calories: 330, protein: 15, carbs: 34, fat: 16, fiber: 9, sodium: 420 },
    tips: ["Use dried beans, not canned, so the patties hold together.", "Serve in bread with tahini and salad."]
  },
  {
    name: "Mahshi",
    descriptions: "Vegetables stuffed with herbed rice and cooked in a light tomato broth",
    image: "images/m7shi.jpg",
    cuisine: "Egyptian",
    difficulty: "Hard",
    rate: 4.7,
    review: 268,
    prepartionTime: 60,
    cookingTime: 50,
    serve: 6,
    ingredients: [
      "6 zucchini", "2 bell peppers", "2 cups short-grain rice", "1 bunch parsley",
      "1 bunch dill", "3 tomatoes", "1 onion", "3 tbsp tomato paste", "Cumin and salt"
    ],
    instructions: [
      "Hollow out the zucchini and peppers.",
      "Mix the rice with chopped herbs, tomatoes, onion, tomato paste and spices.",
      "Fill each vegetable about 3/4 full so the rice has room to expand.",
      "Arrange them tightly in a pot, add tomato broth and cook on low heat for 50 minutes."
    ],
    nutrition: { calories: 380, protein: 9, carbs: 70, fat: 8, fiber: 8, sodium: 540 },
    tips: ["Do not overfill, since the rice swells as it cooks.", "Cook a plate on top to keep the vegetables from floating."]
  },
  {
    name: "Hawawshi",
    descriptions: "Baladi bread stuffed with spiced minced meat and baked until crispy",
    image: "images/hawashi.jpg",
    cuisine: "Egyptian",
    difficulty: "Medium",
    rate: 4.8,
    review: 220,
    prepartionTime: 20,
    cookingTime: 25,
    serve: 4,
    ingredients: ["500g minced beef", "1 onion, grated", "1 green pepper, chopped", "1 tomato, chopped", "Parsley", "Salt, pepper and allspice", "4 small loaves of baladi bread"],
    instructions: [
      "Mix the minced meat with the onion, pepper, tomato, parsley and spices.",
      "Cut a pocket in each loaf and stuff it with the meat mixture.",
      "Brush the outside with oil.",
      "Bake at 200°C (400°F) for 25 minutes until crispy."
    ],
    nutrition: { calories: 560, protein: 32, carbs: 48, fat: 26, fiber: 4, sodium: 780 },
    tips: ["Press the loaf flat while baking for a crispier crust.", "Serve with a fresh salad and pickles."]
  },
  {
    name: "Sayadeya",
    descriptions: "Fisherman's rice with golden caramelized onions and spiced fish",
    image: "images/rozsyadaya.jpg",
    cuisine: "Egyptian",
    difficulty: "Medium",
    rate: 4.6,
    review: 140,
    prepartionTime: 25,
    cookingTime: 45,
    serve: 4,
    ingredients: ["600g white fish fillets", "2 cups rice", "4 onions, sliced", "4 cloves garlic", "1 tsp cumin", "1 tsp coriander", "Oil for frying", "Lemon"],
    instructions: [
      "Season the fish with cumin, coriander, salt and lemon, then fry until golden.",
      "Caramelize the onions slowly until deep brown.",
      "Add water and the garlic to the onions to make a brown broth.",
      "Cook the rice in the broth until fluffy and top with the fish."
    ],
    nutrition: { calories: 520, protein: 36, carbs: 62, fat: 14, fiber: 3, sodium: 560 },
    tips: ["The darker the onions, the richer the rice color.", "Serve with a tahini or tomato salad."]
  },
  {
    name: "Bamia",
    descriptions: "Okra stew simmered with tomatoes and garlic, served with rice",
    image: "images/bamia.jpg",
    cuisine: "Egyptian",
    difficulty: "Easy",
    rate: 4.5,
    review: 175,
    prepartionTime: 15,
    cookingTime: 40,
    serve: 4,
    ingredients: ["500g okra", "400g beef or lamb cubes", "1 onion, diced", "4 cloves garlic", "400g canned tomatoes", "1 tbsp tomato paste", "Coriander and salt", "Olive oil"],
    instructions: [
      "Brown the meat with the onion until golden.",
      "Fry the garlic with coriander in a separate pan.",
      "Add the okra, tomatoes, tomato paste and garlic mixture to the meat.",
      "Cover and simmer on low heat for 35 minutes. Serve over rice."
    ],
    nutrition: { calories: 390, protein: 28, carbs: 30, fat: 17, fiber: 7, sodium: 610 },
    tips: ["Add a splash of lemon to keep the okra from getting slimy.", "Use frozen okra if fresh is not available."]
  }
];

var index = -1;
function randomFood() {
  var i;
  do {
    i = Math.floor(Math.random() * food.length);
  } while (i == index && food.length > 1); // never the same food twice in a row
  index = i;
  return food[i];
}

function nutritionRow(label, value, icon, color) {
  return '<div class="col">' +
    '<div class="d-flex align-items-center gap-3 p-3 rounded-4 bg-light">' +
    '<span class="nutri-icon bg-' + color + '-subtle text-' + color + '">' +
    '<i class="fa-solid ' + icon + '"></i></span>' +
    '<span>' + label + '</span>' +
    '<span class="ms-auto fw-bold fs-5">' + value + '</span>' +
    '</div></div>';
}

function callFood(food) {
  document.getElementById("image").src = food.image;
  document.getElementById("image").alt = food.name;
  document.getElementById("rate").textContent = food.rate;
  document.getElementById("review").textContent = "(" + food.review + " reviews)";
  document.getElementById("prepartionTime").textContent = food.prepartionTime + " min";
  document.getElementById("cookingTime").textContent = food.cookingTime + " min";
  document.getElementById("serve").textContent = food.serve + " people";
  var diffClass = "bg-success-subtle text-success-emphasis";
  if (food.difficulty == "Medium") {
    diffClass = "bg-warning-subtle text-warning-emphasis";
  } else if (food.difficulty == "Hard") {
    diffClass = "bg-danger-subtle text-danger-emphasis";
  }
  document.getElementById("difficulty").textContent = food.difficulty;
  document.getElementById("difficulty").className = "badge rounded-pill " + diffClass;
  document.getElementById("cuisine").textContent = food.cuisine;
  document.getElementById("name").textContent = food.name;
  document.getElementById("descriptions").textContent = food.descriptions;


  var total = food.prepartionTime + food.cookingTime;
  if (total > 45) {
    document.getElementById("timeAlert").className = "alert alert-danger border-0 border-start border-4 border-danger";
  } else {
    document.getElementById("timeAlert").className = "d-none";
  }

  var ingredientsHTML = "";
  for (var i = 0; i < food.ingredients.length; i++) {
    ingredientsHTML += '<div class="d-flex align-items-center gap-3 mb-3">' +
      '<span class="step-num">' + (i + 1) + '</span>' +
      '<span>' + food.ingredients[i] + '</span>' +
      '</div>';
  }
  document.getElementById("ingredientsList").innerHTML = ingredientsHTML;
  var instructionsHTML = "";
  for (var j = 0; j < food.instructions.length; j++) {
    instructionsHTML += '<div class="d-flex align-items-center gap-3 mb-4">' +
      '<span class="step-num-lg">' + (j + 1) + '</span>' +
      '<span>' + food.instructions[j] + '</span>' +
      '</div>';
  }
  document.getElementById("instructionsList").innerHTML = instructionsHTML;

  document.getElementById("nutritionList").innerHTML =
    nutritionRow("Calories", food.nutrition.calories + " kcal", "fa-fire", "warning") +
    nutritionRow("Protein", food.nutrition.protein + "g", "fa-dumbbell", "primary") +
    nutritionRow("Carbohydrates", food.nutrition.carbs + "g", "fa-wheat-awn", "warning") +
    nutritionRow("Fat", food.nutrition.fat + "g", "fa-droplet", "danger") +
    nutritionRow("Fiber", food.nutrition.fiber + "g", "fa-seedling", "success") +
    nutritionRow("Sodium", food.nutrition.sodium + "mg", "fa-cube", "danger");

  var tipsHTML = "";
  for (var k = 0; k < food.tips.length; k++) {
    tipsHTML += '<p class="mb-2">• ' + food.tips[k] + '</p>';
  }
  document.getElementById("tipsList").innerHTML = tipsHTML;
}

callFood(randomFood());   
