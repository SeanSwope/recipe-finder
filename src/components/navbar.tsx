import { useState } from 'react';
import { Link } from 'react-router';
import logo from '../assets/images/logo.svg';
import menuIcon from '../assets/images/icon-hamburger-menu.svg';

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return ( 
    <>
      <div className="box-border flex h-18 w-full items-center justify-between border-b border-neutral-300 p-4 lg:py-3 lg:px-10">
        <Link
          to="/"
          className="h-fit w-fit transition-opacity duration-200 hover:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:opacity-60" >
          <img
            src={logo}
            alt="Healthy Recipe Finder"
            className="h-8 shrink-0"
          />
        </Link>

        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-neutral-300 transition-colors duration-200 hover:bg-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-600 lg:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}>
          <img className="w-4.5 h-4" src={menuIcon} alt="" aria-hidden="true" />
        </button>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            <li>
              <Link 
                className="block py-1 px-2 rounded-md hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                to="/">
                Home
              </Link>
              </li>
            <li>
              <Link 
                className="block py-1 px-2 rounded-md hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                to="/about">
                About
              </Link>
            </li>
            <li>
              <Link 
                className="block py-1 px-2 rounded-md hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                to="/recipes">
                Recipes
                </Link>
            </li>
          </ul>
        </nav>

      <Link
        to="/recipes"
        className="hidden lg:block w-38 h-12 rounded-lg bg-neutral-900 text-white py-3 px-4 text-center transition-colors duration-200 hover:bg-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-950" >
        Browse Recipes
      </Link>
      </div>

      {isMenuOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 cursor-default bg-black/30"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          />

          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="fixed right-4 left-4 top-18 z-50 rounded-lg bg-white px-6 py-6 shadow-xl lg:hidden" >
            <ul className="flex flex-col gap-2">
              <li><Link className="block py-1 px-2 hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2" to="/" onClick={closeMenu}>Home</Link></li>
              <li><Link className="block py-1 px-2 hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2" to="/about" onClick={closeMenu}>About</Link></li>
              <li><Link className="block py-1 px-2 hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2" to="/recipes" onClick={closeMenu}>Recipes</Link></li>
            </ul>
            <Link
              to="/recipes"
              onClick={closeMenu}
              className="block mt-4 w-full rounded-lg bg-black text-white px-10 py-2 text-center transition-colors duration-200 hover:bg-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-950" >
              Browse Recipes
            </Link>
          </nav>
        </>
      )}

      <a id="skip-to-main-content" href="#main-content" className="sr-only focus:not-sr-only">
        Skip to main content
      </a>
    </>
  );
}

export default NavBar;
