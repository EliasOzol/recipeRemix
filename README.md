# RecipeRemix / Scalable Cooking

RecipeRemix is a React-based web application designed to make cooking more flexible. The app solves the classic kitchen problem: *"I found a great recipe, but I only have 300g of chicken instead of 500g – how much of everything else do I need to use?"*

## Key Features

* **Smart Import:** Fetch recipes directly using a URL. The app utilizes proxy services and advanced DOM parsing to extract structured data (`schema.org/Recipe` JSON-LD) from popular food blogs and recipe websites.
* **Raw Text Fallback:** If a website has strict bot-protection and blocks automated imports, users can simply paste the recipe as raw text. The built-in regex engine will automatically identify and format the ingredients and instructions.
* **Intelligent Scaling:** Recalculate measurements for the entire recipe based on either the desired number of servings *or* the available amount of one specific ingredient.
* **Robust Ingredient Parser:** Automatically parses and separates numbers, units (including fractions and various metric/imperial units), and the ingredient names themselves.
* **Personal Library:** Edit cooking steps, add personal notes, and save ("fork") your customized recipe directly to the browser's local storage for later use.

## Tech Stack
* **Frontend:** React (built with Vite)
* **Styling:** Vanilla CSS 
* **Data Extraction:** Built-in Regex and DOMParser logic
