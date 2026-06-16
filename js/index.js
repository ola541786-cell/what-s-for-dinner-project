var recipes = [
  {
    img: "./images/meal-1.jfif",
    rate: "4.7(412 reviews)",
    PrepTime: "15 min",
    CookTime: "240 min",
    Servings: "4 people",
    difficultyLevel: "Easy",
    cuisine: "American",
    title: "BBQ Pulled Pork",
    description: "Slow cooked tender pork in smoky barbecue sauce",
    isExtended: true,
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving"
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top."
    ],
    nutrition: {
      Calories: "620 kcal",
      Carbohydrates: "52g",
      Fiber: "3g",
      Protein: "48g",
      fat: "22g",
      soduim: "1180mg"
    },
    ChefTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months"
    ]
  },
  {
    img: "./images/meal-2.jfif",
    rate: "4.8(285 reviews)",
    PrepTime: "20 min",
    CookTime: "30 min",
    Servings: "4 people",
    difficultyLevel: "Easy",
    cuisine: "Indian",
    title: "Vegetable Curry",
    description: "A rich and aromatic coconut-based curry loaded with fresh seasonal vegetables",
    isExtended: true, 
    ingredients: [
      "1 large sweet potato, cubed",
      "1 head of broccoli, cut into florets",
      "1 can coconut milk",
      "2 tablespoons yellow curry paste",
      "1 onion, diced",
      "2 cloves garlic, minced",
      "1 tablespoon ginger, grated",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Sauté onion, garlic, and ginger in a large pot until soft and fragrant.",
      "Add curry paste and stir constantly for 1 minute to release flavors.",
      "Add sweet potato, broccoli, and pour in the coconut milk.",
      "Bring to a simmer, cover, and cook for 20 minutes until veggies are tender.",
      "Season with salt and garnish with fresh cilantro before serving over rice."
    ],
    nutrition: {
      Calories: "310 kcal",
      Carbohydrates: "38g",
      Fiber: "7g",
      Protein: "6g",
      fat: "16g",
      soduim: "450mg"
    },
    ChefTips: [
      "Add a squeeze of fresh lime juice at the end to brighten the flavors",
      "You can swap vegetables based on what you have in your fridge",
      "Full-fat coconut milk gives the creamiest texture"
    ]
  },
  {
    img: "./images/meal-3.jfif",
    rate: "4.9(340 reviews)",
    PrepTime: "10 min",
    CookTime: "15 min",
    Servings: "2 people",
    difficultyLevel: "Easy",
    cuisine: "Mediterranean",
    title: "Garlic Butter Grilled Salmon",
    description: "Perfectly seared salmon fillets glazed with a rich garlic herb butter sauce",
    isExtended: false,
    ingredients: [
      "2 salmon fillets (200g each)",
      "3 tablespoons butter, melted",
      "3 cloves garlic, minced",
      "1 tablespoon lemon juice",
      "1 teaspoon fresh dill, chopped",
      "Salt and black pepper to taste"
    ],
    instructions: [
      "Preheat grill or non-stick skillet over medium-high heat.",
      "Season salmon fillets generously with salt and pepper on both sides.",
      "In a small bowl, mix melted butter, minced garlic, lemon juice, and dill.",
      "Grill salmon skin-side down for 5-6 minutes, then flip over.",
      "Brush the garlic butter mixture generously over the salmon and cook for another 4 minutes."
    ],
    nutrition: {
      Calories: "450 kcal",
      Carbohydrates: "2g",
      Fiber: "0g",
      Protein: "39g",
      fat: "31g",
      soduim: "380mg"
    },
    ChefTips: [
      "Don't move the salmon too early on the grill to get perfect sear marks",
      "Salmon is cooked when it flakes easily with a fork",
      "Leave the skin on while cooking to keep the fish juicy"
    ]
  },
  {
    img: "./images/meal-4.jfif",
    rate: "4.6(520 reviews)",
    PrepTime: "15 min",
    CookTime: "20 min",
    Servings: "4 people",
    difficultyLevel: "Medium",
    cuisine: "Italian",
    title: "Creamy Chicken Alfredo",
    description: "Rich and creamy fettuccine pasta tossed with grilled chicken and parmesan cheese",
    isExtended: false, 
    ingredients: [
      "300g fettuccine pasta",
      "2 chicken breasts, sliced",
      "1 cup heavy cream",
      "1/2 cup parmesan cheese, grated",
      "4 tablespoons butter",
      "2 cloves garlic, crushed",
      "Fresh parsley, chopped"
    ],
    instructions: [
      "Cook fettuccine in boiling salted water according to package instructions.",
      "In a skillet, melt 2 tablespoons of butter and cook chicken until golden and done; set aside.",
      "In the same skillet, add remaining butter and garlic, sauté for 1 minute.",
      "Pour in heavy cream and bring to a low simmer, then stir in parmesan cheese until smooth.",
      "Toss the drained pasta and cooked chicken into the sauce. Garnish with parsley."
    ],
    nutrition: {
      Calories: "780 kcal",
      Carbohydrates: "65g",
      Fiber: "2g",
      Protein: "42g",
      fat: "38g",
      soduim: "890mg"
    },
    ChefTips: [
      "Save a cup of pasta water to thin out the sauce if it gets too thick",
      "Grate your own parmesan cheese from a block for a smoother melt",
      "Add mushrooms or spinach for an extra boost of flavor"
    ]
  },
  {
    img: "./images/meal-5.jfif",
    rate: "4.8(490 reviews)",
    PrepTime: "10 min",
    CookTime: "15 min",
    Servings: "3 people",
    difficultyLevel: "Easy",
    cuisine: "Mexican",
    title: "Classic Beef Tacos",
    description: "Seasoned ground beef served in crunchy taco shells with your favorite toppings",
    isExtended: false, 
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning",
      "6-8 taco shells",
      "1 cup shredded lettuce",
      "1 cup cheddar cheese, shredded",
      "1 diced tomato",
      "Sour cream for serving"
    ],
    instructions: [
      "Brown the ground beef in a skillet over medium heat; drain excess fat.",
      "Add taco seasoning and 1/4 cup of water, simmer for 5 minutes until liquid reduces.",
      "Warm the taco shells in the oven at 180°C for 5 minutes.",
      "Assemble tacos by layering beef, lettuce, tomato, cheese, and a dollop of sour cream."
    ],
    nutrition: {
      Calories: "410 kcal",
      Carbohydrates: "24g",
      Fiber: "4g",
      Protein: "28g",
      fat: "22g",
      soduim: "760mg"
    },
    ChefTips: [
      "Toast the taco shells slightly to prevent them from getting soggy from the meat juice",
      "Add a splash of lime juice to the ground beef for extra zest",
      "Set up a taco bar so everyone can customize their toppings"
    ]
  },
  {
    img: "./images/meal-6.jfif",
    rate: "4.5(195 reviews)",
    PrepTime: "15 min",
    CookTime: "35 min",
    Servings: "6 people",
    difficultyLevel: "Easy",
    cuisine: "Middle Eastern",
    title: "Hearty Lentil Soup",
    description: "A comforting and nutritious soup made with red lentils, carrots, and cumin",
    isExtended: true, 
    ingredients: [
      "2 cups red lentils, rinsed",
      "1 large onion, chopped",
      "2 carrots, diced",
      "2 stalks celery, chopped",
      "1 teaspoon ground cumin",
      "6 cups vegetable broth",
      "Olive oil and lemon wedges"
    ],
    instructions: [
      "Heat olive oil in a large pot and sauté onion, carrots, and celery until soft.",
      "Add cumin and stir for 30 seconds to roast the spice.",
      "Add the rinsed lentils and vegetable broth; bring to a boil.",
      "Reduce heat to low, cover, and simmer for 30 minutes until lentils are fully broken down.",
      "Blend with an immersion blender if you prefer a smoother texture, serve with lemon."
    ],
    nutrition: {
      Calories: "240 kcal",
      Carbohydrates: "35g",
      Fiber: "12g",
      Protein: "14g",
      fat: "3g",
      soduim: "520mg"
    },
    ChefTips: [
      "Cumin is key to this recipe; it aids digestion and gives an authentic taste",
      "Serve with crispy toasted pita bread on the side",
      "Stays great in the fridge for up to 5 days"
    ]
  },
  {
    img: "./images/meal-7.jfif",
    rate: "4.7(260 reviews)",
    PrepTime: "15 min",
    CookTime: "10 min",
    Servings: "3 people",
    difficultyLevel: "Medium",
    cuisine: "Asian",
    title: "Garlic Ginger Shrimp Stir-Fry",
    description: "Zesty shrimp and crisp bell peppers tossed in a savory soy-ginger sauce",
    isExtended: false, 
    ingredients: [
      "400g large shrimp, peeled and deveined",
      "1 bell pepper, sliced",
      "1 cup snap peas",
      "3 tablespoons soy sauce",
      "1 tablespoon honey",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "1 tablespoon fresh ginger, minced"
    ],
    instructions: [
      "Whisk together soy sauce, honey, ginger, and garlic in a small bowl.",
      "Heat sesame oil in a wok or large skillet over high heat.",
      "Add shrimp and cook for 2 minutes until they start turning pink, then remove from pan.",
      "Add bell pepper and snap peas to the same pan, stir-fry for 3 minutes.",
      "Return shrimp to the pan, pour in the sauce, and toss everything together for 1-2 minutes."
    ],
    nutrition: {
      Calories: "290 kcal",
      Carbohydrates: "14g",
      Fiber: "2g",
      Protein: "26g",
      fat: "9g",
      soduim: "940mg"
    },
    ChefTips: [
      "Prep all your ingredients beforehand because stir-frying happens very quickly",
      "Do not overcook the shrimp or they will become rubbery",
      "Serve immediately over jasmine rice or noodles"
    ]
  },
  {
    img: "./images/meal-8.jfif",
    rate: "4.9(150 reviews)",
    PrepTime: "10 min",
    CookTime: "0 min",
    Servings: "2 people",
    difficultyLevel: "Easy",
    cuisine: "Italian",
    title: "Classic Caprese Salad",
    description: "Simple yet elegant salad with fresh tomatoes, mozzarella, basil, and balsamic glaze",
    isExtended: false, 
    ingredients: [
      "3 large ripe tomatoes, sliced",
      "200g fresh mozzarella cheese, sliced",
      "1 bunch of fresh basil leaves",
      "2 tablespoons extra virgin olive oil",
      "2 tablespoons balsamic glaze",
      "Flaky sea salt and cracked black pepper"
    ],
    instructions: [
      "On a serving platter, alternate slices of tomatoes and mozzarella cheese.",
      "Tuck fresh basil leaves between the tomato and cheese slices.",
      "Drizzle extra virgin olive oil evenly over the top.",
      "Just before serving, drizzle with balsamic glaze and season with salt and pepper."
    ],
    nutrition: {
      Calories: "210 kcal",
      Carbohydrates: "6g",
      Fiber: "1g",
      Protein: "12g",
      fat: "15g",
      soduim: "310mg"
    },
    ChefTips: [
      "Use high-quality olive oil since it provides a lot of the actual flavor",
      "Room temperature tomatoes taste much better than cold ones out of the fridge",
      "Add balsamic glaze right at the end so it doesn't discolor the cheese"
    ]
  },
  {
    img: "./images/meal-9.jfif",
    rate: "4.6(380 reviews)",
    PrepTime: "15 min",
    CookTime: "25 min",
    Servings: "4 people",
    difficultyLevel: "Medium",
    cuisine: "Russian",
    title: "Classic Beef Stroganoff",
    description: "Tender strips of beef and mushrooms in a rich sour cream gravy served over egg noodles",
    isExtended: false, 
    ingredients: [
      "600g beef sirloin, cut into thin strips",
      "200g mushrooms, sliced",
      "1 onion, chopped",
      "1 cup beef broth",
      "3/4 cup sour cream",
      "1 tablespoon Dijon mustard",
      "2 tablespoons butter",
      "Package of egg noodles"
    ],
    instructions: [
      "Cook egg noodles according to package instructions.",
      "Melt butter in a large skillet, sear beef strips quickly over high heat until browned; remove from skillet.",
      "In the same skillet, sauté onions and mushrooms until golden.",
      "Pour in beef broth and Dijon mustard, scraping up any browned bits from the bottom.",
      "Reduce heat, stir in sour cream and beef, simmer gently for 5 minutes (do not boil)."
    ],
    nutrition: {
      Calories: "690 kcal",
      Carbohydrates: "48g",
      Fiber: "3g",
      Protein: "44g",
      fat: "32g",
      soduim: "810mg"
    },
    ChefTips: [
      "Do not boil the sauce after adding sour cream or it might curdle",
      "Sear the beef in batches so it browns instead of steaming",
      "Flank steak or ribeye work well if sirloin is unavailable"
    ]
  },
  {
    img: "./images/meal-10.jfif",
    rate: "4.7(210 reviews)",
    PrepTime: "25 min",
    CookTime: "15 min",
    Servings: "4 people",
    difficultyLevel: "Medium",
    cuisine: "Middle Eastern",
    title: "Crispy Falafel Wrap",
    description: "Homemade crispy falafel balls wrapped in flatbread with tahini sauce and pickles",
    isExtended: false, 
    ingredients: [
      "2 cups dried chickpeas, soaked overnight",
      "1/2 cup fresh parsley",
      "1/2 cup fresh cilantro",
      "4 cloves garlic",
      "1 teaspoon ground coriander",
      "1 teaspoon cumin",
      "Pita bread wraps",
      "Tahini sauce for drizzling"
    ],
    instructions: [
      "Drain chickpeas and process in a food processor with parsley, cilantro, garlic, and spices until finely ground.",
      "Form the mixture into small balls or patties.",
      "Heat oil in a deep fryer or pan and fry falafel until deep golden brown and crispy (about 4-5 minutes).",
      "Spread tahini sauce on pita bread, add falafel balls, and top with tomatoes, cucumbers, and pickles.",
      "Roll tightly and serve warm."
    ],
    nutrition: {
      Calories: "480 kcal",
      Carbohydrates: "58g",
      Fiber: "9g",
      Protein: "15g",
      fat: "18g",
      soduim: "640mg"
    },
    ChefTips: [
      "Never use canned chickpeas for falafel; they make the mixture too wet and mushy",
      "If the mixture falls apart in the oil, chill it in the fridge for 30 minutes before frying",
      "Baked falafel is a healthier alternative, though less crunchy"
    ]
  },
  {
    img: "./images/meal-11.jfif",
    rate: "4.8(430 reviews)",
    PrepTime: "15 min",
    CookTime: "15 min",
    Servings: "4 people",
    difficultyLevel: "Easy",
    cuisine: "Tex-Mex",
    title: "Sizzling Chicken Fajitas",
    description: "Juicy marinated chicken breasts grilled with sliced bell peppers and sweet onions",
    isExtended: false, 
    ingredients: [
      "500g chicken breasts, sliced into strips",
      "3 bell peppers (mixed colors), sliced",
      "1 large onion, sliced",
      "2 tablespoons olive oil",
      "1 tablespoon chili powder",
      "1 teaspoon cumin",
      "1 tablespoon lime juice",
      "Flour tortillas"
    ],
    instructions: [
      "Toss chicken strips with olive oil, lime juice, chili powder, cumin, salt, and pepper.",
      "Heat a large heavy skillet over high heat until smoking hot.",
      "Add chicken and cook for 5-6 minutes until completely cooked through; remove from pan.",
      "Add peppers and onions to the same skillet and cook for 4-5 minutes until slightly charred but crisp.",
      "Mix chicken back in and serve family-style with warm flour tortillas."
    ],
    nutrition: {
      Calories: "390 kcal",
      Carbohydrates: "28g",
      Fiber: "4g",
      Protein: "32g",
      fat: "14g",
      soduim: "710mg"
    },
    ChefTips: [
      "Cast iron skillets work best to get that authentic restaurant sizzle and char",
      "Cut chicken and veggies into uniform sizes so they cook evenly",
      "Serve with guacamole and pico de gallo"
    ]
  },
  {
    img: "./images/meal-12.jfif",
    rate: "4.9(310 reviews)",
    PrepTime: "20 min",
    CookTime: "40 min",
    Servings: "6 people",
    difficultyLevel: "Easy",
    cuisine: "British",
    title: "Warm Apple Crumble",
    description: "Baked sweet spiced apples topped with a crispy, golden brown buttery oat topping",
    isExtended: true, 
    ingredients: [
      "6 large apples, peeled and sliced",
      "1 cup rolled oats",
      "1/2 cup all-purpose flour",
      "1/2 cup brown sugar",
      "1 teaspoon ground cinnamon",
      "1/2 cup cold butter, cubed"
    ],
    instructions: [
      "Preheat your oven to 180°C and grease a baking dish.",
      "Toss sliced apples with cinnamon and a tablespoon of brown sugar, then place them in the dish.",
      "In a bowl, combine oats, flour, remaining brown sugar, and cold butter cubes.",
      "Rub the butter into the dry ingredients with your fingers until it resembles coarse breadcrumbs.",
      "Scatter the crumble mixture evenly over the apples and bake for 40 minutes until golden."
    ],
    nutrition: {
      Calories: "340 kcal",
      Carbohydrates: "55g",
      Fiber: "5g",
      Protein: "4g",
      fat: "12g",
      soduim: "140mg"
    },
    ChefTips: [
      "Use Granny Smith or tart apples to balance the sweetness of the sugar",
      "Make sure the butter is very cold to get a perfectly crunchy topping",
      "Serve warm with a scoop of vanilla ice cream"
    ]
  }
];
// ***************************************************
var recipeImg = document.getElementById("meal-img");
var recipeTitle = document.getElementById("meal-title");
var recipeRate = document.getElementById("rate");
var prepTime = document.getElementById("prep");
var cookTime = document.getElementById("cook");
var Servings = document.getElementById("servings");
var difficultyLevel = document.getElementById("meal-level");
var cuisine = document.getElementById("meal-cuisine");
var description = document.getElementById("meal-desc");
var extended = document.getElementById("extended");
var ingredients = document.getElementById("ingredients");
var instructions = document.getElementById("instructions");
var calories = document.getElementById("calories");
var carbohydrates = document.getElementById("carbo");
var fiber = document.getElementById("fiber");
var protein = document.getElementById("protein");
var fat = document.getElementById("fat");
var soduim = document.getElementById("soduim");
var tips = document.getElementById("tips");

// ********************************************************
function randomRecipe(){
   
    var randomIndex = Math.floor(Math.random()*recipes.length);
    var randomRecipe = recipes[randomIndex];

    recipeImg.src = recipes[randomIndex].img;
    recipeRate.innerHTML=recipes[randomIndex].rate;
    recipeTitle.innerHTML=recipes[randomIndex].title;
    prepTime.innerHTML=recipes[randomIndex].PrepTime;
    cookTime.innerHTML=recipes[randomIndex].CookTime;
    Servings.innerHTML=recipes[randomIndex].Servings;
    difficultyLevel.innerHTML=recipes[randomIndex].difficultyLevel;
    cuisine.innerHTML=recipes[randomIndex].cuisine;
    description.innerHTML=recipes[randomIndex].description;
    calories.innerHTML=recipes[randomIndex].nutrition.Calories;
    carbohydrates.innerHTML=recipes[randomIndex].nutrition.Carbohydrates;
    fiber.innerHTML=recipes[randomIndex].nutrition.Fiber;
    protein.innerHTML=recipes[randomIndex].nutrition.Protein;
    fat.innerHTML=recipes[randomIndex].nutrition.fat;
    soduim.innerHTML=recipes[randomIndex].nutrition.soduim;

    if (randomRecipe.isExtended === true) {
    extended.innerHTML = `
        <div class=" d-flex align-items-center gap-3 text-danger  w-100 prepared-time p-2 rounded-3 mb-4"  >
                <i class="fa-solid fa-triangle-exclamation fs-5"></i>
                <div>
                <span class="fw-bold">Extended Preparation Time</span>
                <p class="small">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
                </div>
              </div>`;
    } 
    else {
    extended.innerHTML = "";
    }

    var cartonaIngredients = " ";
    for (var i=0 ; i<randomRecipe.ingredients.length ; i++){
        cartonaIngredients += `
         <li class="d-flex  gap-3 mb-3">
                <span class="box-circle">${i+1}</span>
                <span>${randomRecipe.ingredients[i]}</span>
            </li>`;
    ingredients.innerHTML = cartonaIngredients;
    }

    cartonaInstructions = " ";
    for (var i=0 ; i<randomRecipe.instructions.length ; i++){
        cartonaInstructions += `
         <li class="d-flex align-items-center gap-3 mb-3">
            <span class="box-square">${i+1}</span>
            <span>${randomRecipe.instructions[i]} </span>
        </li>`
    instructions.innerHTML = cartonaInstructions;
    }

    var cartonaTips = " ";
    for (var i=0 ; i<randomRecipe.ChefTips.length ; i++){
        cartonaTips += `
        <div class="box-tips p-3 rounded-3 mt-3">
                    <span><i class="fa-solid fa-circle-check me-2"></i></span>
                    <span>${randomRecipe.ChefTips[i]}</span>
                </div>`
    tips.innerHTML = cartonaTips;
    }
}        