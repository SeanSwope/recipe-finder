import { useState, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import recipeList from './data.json';
import type { Recipe } from './types/recipe';
import './App.css';
import HomePage from './pages/home';
import AboutPage from './pages/about';
import RecipesPage from './pages/recipes';
import RecipeDetails from './pages/recipe-details';
import Footer from './components/footer';
import NavBar from './components/navbar';

function App() {
	const [recipes, setRecipes] = useState<Recipe[]>(recipeList as Recipe[]);
	const [loaded, setLoaded] = useState(false);
  const [selectedRecipeId, setSelectedRecipeId] = useState<number>(-1);
  const location = useLocation();
  const mainContentRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		async function loadRecipes() {
			try {
				setRecipes(recipeList);
			} catch (error) {
				console.error('Could not load recipes:', error);
			} finally {
				setLoaded(true);
			}
		}

		loadRecipes();
	}, []);

  useEffect(() => {
    mainContentRef.current?.scrollTo(0, 0);   

    if (!loaded) {
      return;
    }
    const skipToContent = mainContentRef.current?.querySelector<HTMLAnchorElement>('#skip-to-main-content');
    if (skipToContent) {
      skipToContent.setAttribute('tabindex', '-1');
      skipToContent.focus({ preventScroll: true });
    }
  }, [location.pathname, loaded]);

	return (
		<div className='h-dvh flex flex-col bg-neutral-100'>
			<header className='container'>
				<NavBar />
			</header>
			<main id="main-content" ref={mainContentRef} className='min-h-0 flex-1 overflow-y-auto'>
				{loaded && (
					<Routes>
						<Route path='/' element={<HomePage />} />
						<Route path='/about' element={<AboutPage />} />
						<Route path='/recipes' element={<RecipesPage items={recipes} setSelectedRecipeId={setSelectedRecipeId} />} />
						<Route 
              path='/recipe/:id' 
              element={<RecipeDetails currentRecipeId={selectedRecipeId} setCurrentRecipeId={setSelectedRecipeId} items={recipes} />}
            />
					</Routes>
				)}
			</main>
			<footer>
				<Footer></Footer>
			</footer>
		</div>
	);
}

export default App;
