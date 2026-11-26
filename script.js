// Recipe Mock Database
const recipesDb = [
    {
        id: 1,
        title: "Tuscan Garlic Chicken Pasta",
        category: "lunch",
        prepTime: "25 Mins",
        servings: 2,
        desc: "Rich, creamy penne pasta tossed with tender seared garlic chicken breast, sun-dried tomatoes, and fresh baby spinach.",
        ingredients: [
            "200g Penne Pasta",
            "2 Chicken Breasts (sliced)",
            "3 Garlic Cloves (minced)",
            "50g Sun-dried Tomatoes",
            "2 cups Fresh Spinach",
            "100ml Heavy Cream",
            "30g Grated Parmesan"
        ],
        steps: [
            "Boil pasta in salted water according to instructions until al dente.",
            "Season chicken breast strips with salt and pepper, then sear in olive oil until golden brown.",
            "Add minced garlic and chopped sun-dried tomatoes to the skillet, sauté for 2 minutes.",
            "Stir in heavy cream and grated parmesan, simmer gently to reduce.",
            "Toss in cooked penne pasta and fresh spinach. Mix until spinach is wilted."
        ],
        icon: "fa-plate-wheat"
    },
    {
        id: 2,
        title: "Avocado Poached Egg Toast",
        category: "breakfast",
        prepTime: "12 Mins",
        servings: 1,
        desc: "Thick sourdough toast topped with creamy smashed Haas avocado, a perfectly poached organic egg, red chili flakes, and sesame seeds.",
        ingredients: [
            "1 slice Sourdough Bread",
            "1 Ripe Haas Avocado",
            "1 Fresh Organic Egg",
            "1/2 tsp Lemon Juice",
            "Pinch Chili Flakes",
            "Coarse Salt & Pepper"
        ],
        steps: [
            "Toast the sourdough bread slice until crispy and warm.",
            "Mash avocado in a bowl with lemon juice, salt, and black pepper.",
            "Bring water with a splash of vinegar to a simmer. Swirl the water and drop egg to poach for 3 minutes.",
            "Spread avocado paste evenly over the toasted bread.",
            "Place the poached egg gently on top. Season with chili flakes and sesame seeds."
        ],
        icon: "fa-bread-slice"
    },
    {
        id: 3,
        title: "Seared Salmon & Asparagus",
        category: "dinner",
        prepTime: "20 Mins",
        servings: 2,
        desc: "Pan-seared Atlantic salmon fillet with crispy herb skin, served with roasted garlic baby asparagus and a light lemon butter emulsion.",
        ingredients: [
            "2 Salmon Fillets (skin-on)",
            "1 bunch Baby Asparagus",
            "2 tbsp Salted Butter",
            "1 Lemon (juiced & sliced)",
            "1 tbsp Olive Oil",
            "Fresh Dill & Sea Salt"
        ],
        steps: [
            "Preheat skillet with olive oil. Pat salmon skin completely dry and season with salt.",
            "Place salmon skin-side down in the hot skillet, press down and sear for 5 minutes.",
            "Flip and cook for an additional 3 minutes. Remove salmon and let it rest.",
            "Toss asparagus into the same pan, sauté with minced garlic until tender-crisp.",
            "Whisk in butter, lemon juice, and chopped dill to create a warm pan emulsion."
        ],
        icon: "fa-fish"
    },
    {
        id: 4,
        title: "Molten Chocolate Lava Cake",
        category: "dessert",
        prepTime: "15 Mins",
        servings: 2,
        desc: "Rich dark chocolate soufflé cakes with a warm, flowing molten chocolate core. Best served hot with vanilla bean ice cream.",
        ingredients: [
            "100g Semi-sweet Chocolate",
            "50g Unsalted Butter",
            "2 Large Eggs",
            "30g Powdered Sugar",
            "20g All-purpose Flour",
            "1 tsp Cocoa Powder"
        ],
        steps: [
            "Preheat oven to 200°C. Grease two ramekin dishes and dust inside with cocoa powder.",
            "Melt dark chocolate and butter together in a heatproof bowl over simmering water.",
            "Whisk eggs, vanilla, and powdered sugar until pale, thick, and fluffy.",
            "Gently fold melted chocolate mixture and flour into the whipped egg base.",
            "Pour into prepared ramekins. Bake for 9-11 minutes until edges are firm but center is soft."
        ],
        icon: "fa-cookie"
    },
    {
        id: 5,
        title: "Greek Quinoa Salad Bowl",
        category: "lunch",
        prepTime: "18 Mins",
        servings: 2,
        desc: "Healthy high-protein quinoa salad tossed with fresh Persian cucumbers, Kalamata olives, sweet cherry tomatoes, and crumbled feta cheese.",
        ingredients: [
            "1 cup Organic Quinoa",
            "1 cup Cherry Tomatoes",
            "1 Persian Cucumber (diced)",
            "50g Kalamata Olives",
            "60g Feta Cheese",
            "2 tbsp Olive Oil & Oregano"
        ],
        steps: [
            "Rinse and boil quinoa in 2 cups of water. Cover and simmer for 15 minutes.",
            "Chop cucumbers, cherry tomatoes, Kalamata olives, and red onion.",
            "Let cooked quinoa cool down completely in a large mixing bowl.",
            "Toss chopped fresh vegetables and crumbled feta cheese into the cooled quinoa.",
            "Drizzle with cold-pressed olive oil, fresh lemon juice, and dry Greek oregano."
        ],
        icon: "fa-leaf"
    },
    {
        id: 6,
        title: "Banana Oatmeal Pancakes",
        category: "breakfast",
        prepTime: "15 Mins",
        servings: 2,
        desc: "Fluffy, completely flourless pancakes made with mashed sweet banana, rolled oats, eggs, and a touch of warm ground cinnamon.",
        ingredients: [
            "1 Ripe Banana",
            "1 cup Rolled Oats",
            "2 Large Eggs",
            "50ml Almond Milk",
            "1/2 tsp Ground Cinnamon",
            "Pure Maple Syrup"
        ],
        steps: [
            "Blend rolled oats in a processor until they reach a fine flour consistency.",
            "Add sweet banana, eggs, almond milk, baking powder, and cinnamon. Blend smooth.",
            "Heat a non-stick skillet over medium-low heat, grease lightly with butter.",
            "Pour batter circles and cook until small bubbles form, flip and cook for 2 minutes.",
            "Stack pancakes and serve warm drizzled with pure maple syrup and banana slices."
        ],
        icon: "fa-wheat-awn"
    }
];

// Application state variables
let shoppingList = [];
let activeRecipeChoice = null;
let weeklyPlanner = {
    "Monday": null,
    "Tuesday": null,
    "Wednesday": null,
    "Thursday": null,
    "Friday": null,
    "Saturday": null,
    "Sunday": null
};

// DOM references
const recipesGridContainer = document.getElementById('recipesGridContainer');
const recipeSearchInput = document.getElementById('recipeSearchInput');
const activeRecipeText = document.getElementById('activeRecipeText');
const activeRecipeCategory = document.getElementById('activeRecipeCategory');
const weeklyPlannerList = document.getElementById('weeklyPlannerList');
const groceryListItems = document.getElementById('groceryListItems');
const cartCountBadge = document.getElementById('cartCountBadge');
const groceryTotalCount = document.getElementById('groceryTotalCount');
const customGroceriesInput = document.getElementById('customGroceriesInput');

// Init application
document.addEventListener("DOMContentLoaded", () => {
    loadState();
    renderRecipes(recipesDb);
    renderWeeklyPlanner();
    renderGroceryList();
    setupEventHandlers();
});

function setupEventHandlers() {
    // Search listener
    recipeSearchInput.addEventListener('input', () => {
        const query = recipeSearchInput.value.toLowerCase().trim();
        const filtered = recipesDb.filter(r => 
            r.title.toLowerCase().includes(query) || 
            r.desc.toLowerCase().includes(query)
        );
        renderRecipes(filtered);
    });

    // Custom grocery list adder
    document.getElementById('btnAddGrocery').addEventListener('click', addCustomGrocery);
    customGroceriesInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') addCustomGrocery();
    });

    // Clear grocery list (2-click inline confirm)
    const btnClearGrocery = document.getElementById('btnClearGroceryList');
    let clearArmed = false;
    btnClearGrocery.addEventListener('click', () => {
        if (!clearArmed) {
            clearArmed = true;
            btnClearGrocery.dataset.orig = btnClearGrocery.innerHTML;
            btnClearGrocery.innerHTML = 'Confirm Clear?';
            setTimeout(() => {
                clearArmed = false;
                if (btnClearGrocery.dataset.orig) btnClearGrocery.innerHTML = btnClearGrocery.dataset.orig;
            }, 3000);
            return;
        }
        clearArmed = false;
        if (btnClearGrocery.dataset.orig) btnClearGrocery.innerHTML = btnClearGrocery.dataset.orig;
        shoppingList = [];
        saveState();
        renderGroceryList();
    });
}

// Local Storage Sync pipelines
function saveState() {
    localStorage.setItem('trail_shopping', JSON.stringify(shoppingList));
    localStorage.setItem('trail_planner', JSON.stringify(weeklyPlanner));
    if (activeRecipeChoice) {
        localStorage.setItem('trail_active_recipe', JSON.stringify(activeRecipeChoice));
    } else {
        localStorage.removeItem('trail_active_recipe');
    }
}

function loadState() {
    const savedShopping = localStorage.getItem('trail_shopping');
    const savedPlanner = localStorage.getItem('trail_planner');
    const savedActive = localStorage.getItem('trail_active_recipe');

    if (savedShopping) shoppingList = JSON.parse(savedShopping);
    if (savedPlanner) weeklyPlanner = JSON.parse(savedPlanner);
    if (savedActive) {
        activeRecipeChoice = JSON.parse(savedActive);
        updateActiveRecipeUI();
    }
}

// Render Recipes Grid
function renderRecipes(recipes) {
    recipesGridContainer.innerHTML = '';
    
    if(recipes.length === 0) {
        recipesGridContainer.innerHTML = `
            <div class="col-12 text-center my-5">
                <i class="fa-solid fa-cookie-bite fs-1 text-muted-trail mb-3"></i>
                <p class="text-muted-trail">No delicious recipes match your query.</p>
            </div>
        `;
        return;
    }

    recipes.forEach(r => {
        const cardCol = document.createElement('div');
        cardCol.className = 'col-md-6';
        cardCol.innerHTML = `
            <div class="recipe-card-trail">
                <div class="recipe-img-box">
                    <span class="recipe-category-badge">${r.category}</span>
                    <i class="fa-solid ${r.icon} recipe-img-placeholder"></i>
                </div>
                <div class="recipe-card-body">
                    <div>
                        <h4 class="recipe-title-trail">${r.title}</h4>
                        <p class="recipe-summary">${r.desc.substring(0, 85)}...</p>
                        <div class="recipe-meta-row">
                            <span><i class="fa-regular fa-clock me-1 text-accent-trail"></i>${r.prepTime}</span>
                            <span><i class="fa-solid fa-user-group me-1 text-accent-trail"></i>${r.servings} Servings</span>
                        </div>
                    </div>
                    <div class="row g-2">
                        <div class="col-6">
                            <button class="recipe-action-btn w-100" onclick="viewRecipeDetail(${r.id})">Recipe Steps</button>
                        </div>
                        <div class="col-6">
                            <button class="recipe-action-btn w-100" onclick="setActiveRecipe(${r.id})"><i class="fa-solid fa-calendar-plus me-1"></i> Select</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        recipesGridContainer.appendChild(cardCol);
    });
}

// Category tabs filtering
function filterRecipes(cat) {
    const tabs = document.querySelectorAll('.tab-btn-trail');
    tabs.forEach(t => t.classList.remove('active'));
    const evtTarget = typeof window.event !== 'undefined' && window.event?.target
        ? window.event.target.closest('.tab-btn-trail')
        : null;
    if (evtTarget) evtTarget.classList.add('active');

    if (cat === 'all') {
        renderRecipes(recipesDb);
    } else {
        const filtered = recipesDb.filter(r => r.category === cat);
        renderRecipes(filtered);
    }
}

// Set Active Choice Recipe
function setActiveRecipe(id) {
    const r = recipesDb.find(item => item.id === id);
    if(r) {
        activeRecipeChoice = r;
        saveState();
        updateActiveRecipeUI();
        
        // Auto scroll to planner dashboard
        document.getElementById('weeklyPlannerList').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function updateActiveRecipeUI() {
    if(activeRecipeChoice) {
        activeRecipeText.innerText = activeRecipeChoice.title;
        activeRecipeCategory.innerText = activeRecipeChoice.category;
        activeRecipeCategory.className = 'badge bg-warning text-dark px-2 text-uppercase';
    }
}

// Render Meal Prep planner grid
function renderWeeklyPlanner() {
    weeklyPlannerList.innerHTML = '';
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    
    days.forEach(day => {
        const row = document.createElement('div');
        row.className = 'weekly-day-slot';
        
        const assignedRecipe = weeklyPlanner[day];
        
        row.innerHTML = `
            <span class="weekly-day-name">${day}</span>
            <span class="weekly-meal-assigned ${assignedRecipe ? '' : 'text-muted-trail'}">
                ${assignedRecipe ? `<i class="fa-solid fa-circle-check text-accent-trail me-1"></i> ${assignedRecipe}` : 'Open Slot'}
            </span>
            ${assignedRecipe ? 
                `<button class="btn-clear-slot" onclick="clearMealSlot('${day}')"><i class="fa-solid fa-xmark"></i></button>` : 
                `<button class="btn-assign-slot" onclick="assignMealSlot('${day}')"><i class="fa-solid fa-plus"></i></button>`
            }
        `;
        weeklyPlannerList.appendChild(row);
    });
}

function assignMealSlot(day) {
    if(!activeRecipeChoice) {
        activeRecipeText.innerText = "Select any recipe card first (click 'Select')";
        activeRecipeText.classList.add('text-warning');
        setTimeout(() => activeRecipeText.classList.remove('text-warning'), 2500);
        return;
    }
    
    weeklyPlanner[day] = activeRecipeChoice.title;
    saveState();
    renderWeeklyPlanner();
}

function clearMealSlot(day) {
    weeklyPlanner[day] = null;
    saveState();
    renderWeeklyPlanner();
}

// View Recipe Detail Modal
function viewRecipeDetail(id) {
    const r = recipesDb.find(item => item.id === id);
    if(!r) return;

    // Fill Modal Information
    document.getElementById('modalRecipeTitle').innerText = r.title;
    document.getElementById('modalRecipeCategory').innerText = r.category;
    document.getElementById('modalRecipeTime').innerHTML = `<i class="fa-regular fa-clock me-1"></i> ${r.prepTime} • ${r.servings} Servings`;
    document.getElementById('modalRecipeDesc').innerText = r.desc;

    // Ingredients
    const ingList = document.getElementById('modalIngredientsList');
    ingList.innerHTML = '';
    r.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fa-solid fa-circle"></i> ${ing}`;
        ingList.appendChild(li);
    });

    // Cooking Steps
    const stepsList = document.getElementById('modalStepsList');
    stepsList.innerHTML = '';
    r.steps.forEach((step, idx) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'cooking-step-item';
        stepDiv.innerHTML = `
            <span class="step-number-pill">Step ${idx + 1}</span>
            <p class="step-desc-text">${step}</p>
        `;
        stepsList.appendChild(stepDiv);
    });

    // Add Ingredients Trigger
    const addAllBtn = document.getElementById('btnModalAddAllIngredients');
    addAllBtn.onclick = () => {
        r.ingredients.forEach(ing => {
            addGroceryItem(ing);
        });
        bootstrap.Modal.getInstance(document.getElementById('recipeDetailModal')).hide();
        // Open the Grocery side panel automatically to show added items
        new bootstrap.Offcanvas(document.getElementById('shoppingListPanel')).show();
    };

    // Show Modal
    const modal = new bootstrap.Modal(document.getElementById('recipeDetailModal'));
    modal.show();
}

// Grocery Shopping List Logic
function renderGroceryList() {
    groceryListItems.innerHTML = '';
    let totalCount = 0;

    shoppingList.forEach((item, index) => {
        totalCount++;
        const itemDiv = document.createElement('div');
        itemDiv.className = `grocery-item-trail ${item.completed ? 'completed' : ''}`;
        itemDiv.innerHTML = `
            <div onclick="toggleGroceryCompleted(${index})" style="flex-grow: 1; cursor: pointer;">
                <i class="fa-solid ${item.completed ? 'fa-circle-check text-accent-trail' : 'fa-regular fa-circle text-muted-trail'} me-3"></i>
                <span>${item.name}</span>
            </div>
            <button class="btn-clear-slot" onclick="deleteGroceryItem(${index})"><i class="fa-solid fa-trash-can text-muted-trail fs-6"></i></button>
        `;
        groceryListItems.appendChild(itemDiv);
    });

    cartCountBadge.innerText = totalCount;
    groceryTotalCount.innerText = totalCount;
}

function addGroceryItem(name) {
    // Check if ingredient already in list
    const exists = shoppingList.some(item => item.name.toLowerCase() === name.toLowerCase());
    if (exists) return;

    shoppingList.push({
        name: name,
        completed: false
    });
    saveState();
    renderGroceryList();
}

function addCustomGrocery() {
    const value = customGroceriesInput.value.trim();
    if(value === '') return;

    addGroceryItem(value);
    customGroceriesInput.value = '';
}

function toggleGroceryCompleted(idx) {
    shoppingList[idx].completed = !shoppingList[idx].completed;
    saveState();
    renderGroceryList();
}

function deleteGroceryItem(idx) {
    shoppingList.splice(idx, 1);
    saveState();
    renderGroceryList();
}

const btnExportGroceryList = document.getElementById('btnExportGroceryList');
if (btnExportGroceryList) {
    btnExportGroceryList.addEventListener('click', () => {
        const mealLines = Object.entries(weeklyPlanner).map(([day, title]) => `- ${day}: ${title || 'Unassigned'}`);
        const lines = [
            'TastyTrail Grocery & Meal Plan Export',
            '====================================',
            `Exported: ${new Date().toLocaleString()}`,
            '',
            'Grocery Shopping List:',
            ...(shoppingList.length ? shoppingList.map(i => `- [${i.completed ? 'x' : ' '}] ${i.name}`) : ['(Empty)']),
            '',
            'Weekly Meal Plan:',
            ...mealLines,
        ];
        const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'tastytrail-grocery-plan.txt';
        a.click();
    });
}
