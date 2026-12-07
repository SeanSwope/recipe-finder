import tiktokIcon from '../assets/images/icon-tiktok.svg';
import instagramIcon from '../assets/images/icon-instagram.svg';
import blueskyIcon from '../assets/images/icon-bluesky.svg';

function Footer() {
  return (
    <div className="flex flex-col justify-center md:flex-row md:justify-between w-full mx-auto py-4">
      <div className="flex justify-center w-full gap-2 mb-2">
        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
          <img src={tiktokIcon} alt="TikTok" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <img src={instagramIcon} alt="Instagram" />
        </a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
          <img src={blueskyIcon} alt="Bluesky" />
        </a>
      </div>
      <div className="flex justify-center w-full gap-2">
        <p className="text-preset-9">Made with <span aria-label="love">❤️</span> and <span aria-label="avocado">🥑</span></p>
      </div>
    </div>
  )
}

export default Footer;