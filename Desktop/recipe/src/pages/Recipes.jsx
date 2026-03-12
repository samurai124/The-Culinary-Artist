import React, { useEffect } from 'react';
import FilterSidebar from '../components/recipes/FilterSidebar';
import RecipeContent from '../components/recipes/RecipeContent';
import ScrollReveal from '../components/ui/ScrollReveal';
import SEO from '../components/SEO';

const Recipes = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pb-20">
      <SEO 
        title="Recipes" 
        description="Explore our collection of delicious recipes: healthy dishes, refined desserts and culinary inspirations for every taste."
        keywords="cooking recipes, healthy recipes, easy cooking, gastronomy, desserts"
        url="/recipes"
      />
      <ScrollReveal className="text-center mb-24 lg:mb-32 mt-12 bg-vert-sauge/5 py-24 rounded-4xl">
        <h1 className="text-5xl md:text-7xl font-serif text-vert-profond mb-6">The Recipe Collection</h1>
        <p className="text-lg md:text-xl font-light text-vert-profond/70 max-w-2xl mx-auto leading-relaxed px-4">
          A precious collection of our culinary inspirations, crafted to elevate your moments of sharing.
        </p>
      </ScrollReveal>
      
      <ScrollReveal className="flex flex-col md:flex-row gap-12 lg:gap-24 relative" delay={0.2}>
        <FilterSidebar />
        <RecipeContent />
      </ScrollReveal>
    </div>
  );
};

export default Recipes;
