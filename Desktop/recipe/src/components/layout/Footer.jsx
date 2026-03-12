import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-vert-profond text-blanc-casse py-20 mt-30 rounded-t-4xl">
      <div className="max-w-[1600px] mx-auto px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        <div className="max-w-xs">
          <h2 className="font-serif text-3xl mb-4">The Culinary Artist</h2>
          <p className="text-gris-clair font-light text-sm leading-relaxed">
            A poetic and flavorful exploration of gastronomy, where every recipe tells a story of passion and sharing.
          </p>
        </div>
        
        <div className="flex gap-16">
          <div className="flex flex-col gap-3">
            <h3 className="font-medium text-vert-sauge mb-2 tracking-wide text-sm uppercase">Navigation</h3>
            <Link to="/" className="text-gris-clair hover:text-white transition-colors text-sm">Home</Link>
            <Link to="/recipes" className="text-gris-clair hover:text-white transition-colors text-sm">Recipes</Link>
            <Link to="/about" className="text-gris-clair hover:text-white transition-colors text-sm">Our Story</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-medium text-vert-sauge mb-2 tracking-wide text-sm uppercase">Social</h3>
            <a href="https://www.instagram.com/the_culinary_artist1?igsh=MW51OWk3amw2d2p5NA==&utm_source=ig_contact_invite" target="_blank" rel="noopener noreferrer" className="text-gris-clair hover:text-white transition-colors text-sm">Instagram</a>
            <a href="https://tiktok.com/@the_culinary_artist0" target="_blank" rel="noopener noreferrer" className="text-gris-clair hover:text-white transition-colors text-sm">TikTok</a>
            <a href="https://www.facebook.com/profile.php?id=61583765353692" target="_blank" rel="noopener noreferrer" className="text-gris-clair hover:text-white transition-colors text-sm">Facebook</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-[1600px] mx-auto px-8 mt-16 pt-8 border-t border-vert-sauge/30 flex justify-between items-center text-xs text-vert-sauge/70">
        <p>© {new Date().getFullYear()} The Culinary Artist. All rights reserved.</p>
        <p>Editorial &amp; Modern Design</p>
      </div>
    </footer>
  );
};

export default Footer;
