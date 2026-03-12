import React, { useEffect } from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import SEO from '../components/SEO';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="animate-fade-in pb-32">
      <SEO 
        title="About" 
        description="Discover the story and philosophy of The Culinary Artist: our passion for gastronomy, craftsmanship and sharing."
        url="/about"
      />
      <ScrollReveal yOffset={0} duration={1} className="relative min-h-[70vh] flex items-center justify-center text-center mt-12 mb-32 bg-vert-profond rounded-4xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
           <img src="/images/soup.jpg" alt="Atmosphere" className="w-full h-full object-cover blur-sm" />
        </div>
        <div className="relative z-10 px-4 max-w-[1400px] mx-auto text-blanc-casse">
          <span className="uppercase tracking-[0.3em] text-vert-sauge font-medium text-sm mb-6 block">Our Manifesto</span>
          <h1 className="text-6xl md:text-8xl font-serif mb-8 text-balance leading-tight">The Culinary<br/>Artist</h1>
          <p className="text-xl md:text-2xl font-light text-gris-clair/90 leading-relaxed mb-0 text-balance mx-auto">
             A perpetual quest for true taste, simple elegance and sincere sharing.
          </p>
        </div>
      </ScrollReveal>

      <div className="max-w-[1400px] mx-auto px-4 md:px-0">
        <ScrollReveal className="flex gap-16 md:gap-32 flex-col md:flex-row mb-32 items-center">
            <div className="w-full md:w-1/2">
                <span className="uppercase tracking-[0.3em] text-vert-sauge font-medium text-sm mb-4 block">At The Origins</span>
                <h2 className="text-4xl md:text-5xl font-serif text-vert-profond mb-8">The Roots of the Project</h2>
                <div className="text-lg md:text-xl font-light text-vert-profond/80 space-y-6 leading-relaxed">
                   <p>
                     The Culinary Artist was born from an unwavering passion for democratized haute cuisine. We deeply believe that every meal can be a work of art, elevating the finest ingredients from our land.
                   </p>
                   <p>
                     Refusing the rush of the modern world, we advocate a return to basics, where time spent in the kitchen is not a constraint but a creative meditation. From farm to plate, every step is a celebration.
                   </p>
                </div>
            </div>
            <div className="w-full md:w-1/2 aspect-square clip-organic-2 bg-gris-clair overflow-hidden shadow-soft">
                <img src="/images/poulet.jpg" alt="Kitchen preparation" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
        </ScrollReveal>
        
        
        <ScrollReveal className="grid grid-cols-1 md:grid-cols-3 gap-12 mg:gap-16 mb-32 pt-16 border-t border-vert-sauge/20">
            <div>
              <span className="text-5xl font-serif text-vert-sauge/30 mb-6 block">01</span>
              <h3 className="text-2xl font-serif text-vert-profond mb-4">Craftsmanship</h3>
              <p className="font-light text-vert-profond/70 leading-relaxed">
                Handcraft is at the heart of our approach. We value precise gestures, passed down from generation to generation, to honor the raw ingredient.
              </p>
            </div>
            <div>
              <span className="text-5xl font-serif text-vert-sauge/30 mb-6 block">02</span>
              <h3 className="text-2xl font-serif text-vert-profond mb-4">Sourcing</h3>
              <p className="font-light text-vert-profond/70 leading-relaxed">
                We work hand in hand with small producers committed to agroecology. Living, seasonal products at the peak of their flavor.
              </p>
            </div>
            <div>
              <span className="text-5xl font-serif text-vert-sauge/30 mb-6 block">03</span>
              <h3 className="text-2xl font-serif text-vert-profond mb-4">Sharing</h3>
              <p className="font-light text-vert-profond/70 leading-relaxed">
                Sharing our know-how is a given. The Culinary Artist is an open book, inviting everyone to experiment, fail, and succeed with passion.
              </p>
            </div>
        </ScrollReveal>

        
        <ScrollReveal className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-vert-profond">The Art of Living</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-auto md:h-[70vh]">
            <div className="w-full h-96 md:h-full rounded-[3rem] overflow-hidden group">
              <img src="/images/desert.jpg" alt="Elegant dessert" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            <div className="w-full h-96 md:h-full rounded-[3rem] clip-organic overflow-hidden group">
              <img src="/images/drink.jpg" alt="Organic cocktail" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="bg-vert-sauge/10 p-16 md:p-32 rounded-[4rem] text-center max-w-[1400px] relative overflow-hidden mb-16">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full text-9xl text-vert-sauge/5 font-serif flex items-center justify-center pointer-events-none -rotate-12">Passion</div>
            <span className="text-vert-sauge text-6xl mb-8 block font-serif">"</span>
            <h3 className="text-3xl md:text-5xl font-serif text-vert-profond mb-12 leading-tight max-w-4xl mx-auto">
               Our mission is to re-enchant your everyday life through food, to stir your senses and awaken the chef within you.
            </h3>
            <span className="block text-sm uppercase tracking-widest text-vert-profond/60 font-medium">The Founding Team</span>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default About;
