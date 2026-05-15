import AnimatedSection from './AnimatedSection';

export default function Masterclass() {
  return (
    <section className="py-32 px-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-16">
        <div className="lg:w-1/3">
          <AnimatedSection direction="left" className="sticky top-32">
            <h2 className="font-baskervville font-medium text-[40px] tracking-tight mb-6">
              Academia<br />Adilson Souza
            </h2>
            <p className="text-sm text-gray-500 mb-8 leading-relaxed">
              Des formats de formation immersifs pour maîtriser les dernières avancées esthétiques, perfectionner vos gestes et développer l'attractivité de votre centre.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-[#1A1A1A] pb-1 border-b border-[#1A1A1A] hover:text-[#BBA88E] hover:border-[#BBA88E] transition-colors">
              Toutes les dates
            </a>
          </AnimatedSection>
        </div>

        <div className="lg:w-2/3 space-y-8">
          <AnimatedSection delay={0.1}>
            <a href="#" className="group flex flex-col md:flex-row gap-8 bg-white p-8 border border-[#EBE9E4] hover:shadow-lg hover:shadow-gray-100 transition-all duration-500">
              <div className="md:w-2/5 aspect-[4/3] bg-[#EBE9E4] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1556760544-74068565f05c?q=80&w=800&auto=format&fit=crop" alt="Formation" className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="md:w-3/5 flex flex-col justify-center">
                <div className="text-xs text-[#8F9A90] uppercase tracking-widest mb-3">Pour les Esthéticiennes</div>
                <h3 className="text-2xl tracking-tight mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Masterclass Beauty Expert</h3>
                <p className="text-sm text-gray-500 mb-6">Deux jours en immersion pour devenir la référence anti-âge de votre région. Théorie cellulaire, pratique intensive et protocoles combinés.</p>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="flex items-center gap-2 border border-[#EBE9E4] px-3 py-1.5 rounded-full"><iconify-icon icon="solar:calendar-linear"></iconify-icon> Paris, 12 Oct</span>
                  <span className="flex items-center gap-2 border border-[#EBE9E4] px-3 py-1.5 rounded-full"><iconify-icon icon="solar:users-group-rounded-linear"></iconify-icon> 8 places restantes</span>
                </div>
              </div>
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <a href="#" className="group flex flex-col md:flex-row gap-8 bg-white p-8 border border-[#EBE9E4] hover:shadow-lg hover:shadow-gray-100 transition-all duration-500">
              <div className="md:w-2/5 aspect-[4/3] bg-[#EBE9E4] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop" alt="Formation Médicale" className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="md:w-3/5 flex flex-col justify-center">
                <div className="text-xs text-[#8F9A90] uppercase tracking-widest mb-3">Pour les IDE & Praticiens</div>
                <h3 className="text-2xl tracking-tight mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Masterclass Clinique</h3>
                <p className="text-sm text-gray-500 mb-6">Approfondissement des techniques lasers et radiofréquence médicale. Gestion des complications et optimisation des paramètres.</p>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="flex items-center gap-2 border border-[#EBE9E4] px-3 py-1.5 rounded-full"><iconify-icon icon="solar:calendar-linear"></iconify-icon> Lyon, 24 Nov</span>
                  <span className="flex items-center gap-2 border border-[#EBE9E4] px-3 py-1.5 rounded-full"><iconify-icon icon="solar:users-group-rounded-linear"></iconify-icon> Liste d'attente</span>
                </div>
              </div>
            </a>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
