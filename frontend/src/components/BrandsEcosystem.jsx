import React from 'react';
import { brandInfo } from '../mockData';

const BrandsEcosystem = () => {
  const brands = [
    {
      ...brandInfo.canoBond,
      color: '#E07B39',
      gradient: 'from-[#FFF5EB] via-white to-[#FFF5EB]',
      accentColor: '#E07B39',
      logo: 'https://customer-assets.emergentagent.com/job_crystal-brands-1/artifacts/cwqu8ri7_Screenshot%202026-03-10%20at%206.05.54%E2%80%AFPM.png',
      image: 'https://images.unsplash.com/photo-1703868669362-562283170216?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      ...brandInfo.blackberry,
      color: '#8E44AD',
      gradient: 'from-[#F4ECF7] via-white to-[#F4ECF7]',
      accentColor: '#8E44AD',
      logo: 'https://customer-assets.emergentagent.com/job_crystal-brands-1/artifacts/ivdpxzwa_Screenshot%202026-03-17%20at%205.35.40%E2%80%AFPM.png',
      image: 'https://images.unsplash.com/photo-1598056036946-3cfa8493bfdf?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      ...brandInfo.qurotuff,
      color: '#2C5F2D',
      gradient: 'from-[#E8F5E9] via-white to-[#E8F5E9]',
      accentColor: '#2C5F2D',
      logo: '/qurotuff-logo.png',
      image: 'https://images.unsplash.com/photo-1626958390085-c9e945a7f0c4?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      name: 'CanoBond Plywood',
      tagline: 'Premium Quality Plywood',
      description: 'Advanced plywood solutions with Virokill technology, lifetime warranty, and superior craftsmanship across Gold, Platinum, Silver, and Diamond Club ranges',
      color: '#1E5A8E',
      gradient: 'from-[#EBF4FB] via-white to-[#EBF4FB]',
      accentColor: '#1E5A8E',
      logo: 'https://customer-assets-lqy194kg.emergentagent.net/job_crystal-brands-1/artifacts/r07zu3oz_WhatsApp%20Image%202026-09-20%20at%2017.02.02.jpeg',
      image: 'https://customer-assets-lqy194kg.emergentagent.net/job_crystal-brands-1/artifacts/pwy3avlr_4e353fb7-6476-4e95-a730-17bb3a5e37d8.png'
    }
  ];

  return (
    <section id="brands" className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-[#FDFBF7] via-white to-[#FDFBF7]">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Massive & Bold */}
        <div className="mb-20 sm:mb-28">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-gray-900 mb-8 tracking-tighter leading-none">
            ONE CRYSTAL.<br />
            <span style={{ color: '#E07B39' }}>FOUR POWERFUL</span><br />
            <span style={{ color: '#8E44AD' }}>BRANDS.</span>
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl font-light leading-relaxed">
            United by innovation, specialized for excellence across construction chemicals, adhesives, and premium plywood solutions
          </p>
        </div>

        {/* Brand Cards - Sharper, More Spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className="group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className={`relative h-full bg-gradient-to-br ${brand.gradient} rounded-sm p-10 sm:p-12 shadow-xl hover:shadow-2xl transition-shadow duration-200 hover:-translate-y-1 overflow-hidden border border-gray-200`} style={{ transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s ease' }}>
                {/* Decorative corner element */}
                <div 
                  className="absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl transition-transform duration-500 group-hover:scale-150"
                  style={{ backgroundColor: brand.color }}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Logo Badge - Properly contained */}
                  <div 
                    className="w-32 h-32 rounded-2xl flex items-center justify-center mb-6 shadow-lg transition-transform duration-200 group-hover:scale-105 bg-white p-4"
                    style={{ 
                      border: `2px solid ${brand.color}30`
                    }}
                  >
                    <img loading="lazy" decoding="async" 
                      src={brand.logo} 
                      alt={`${brand.name} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Brand Name */}
                  <h3 
                    className="text-3xl sm:text-4xl font-bold mb-3 transition-colors duration-300"
                    style={{ color: brand.color }}
                  >
                    {brand.name}
                  </h3>
                  
                  {/* Tagline */}
                  <p className="text-lg sm:text-xl font-semibold text-gray-700 mb-4">
                    {brand.tagline}
                  </p>
                  
                  {/* Accent line */}
                  <div 
                    className="w-16 h-1 rounded-full mb-6 transition-all duration-200 group-hover:w-20"
                    style={{ backgroundColor: brand.color }}
                  />
                  
                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed text-base sm:text-lg font-light flex-grow">
                    {brand.description}
                  </p>

                  {/* Subtle bottom accent */}
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="font-medium">Premium Quality</span>
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: brand.color }} />
                        <div className="w-2 h-2 rounded-full bg-gray-300" />
                        <div className="w-2 h-2 rounded-full bg-gray-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="text-center mt-20">
          <p className="text-gray-500 text-lg font-light italic">
            Each brand, a testament to quality. Together, an unbeatable portfolio.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrandsEcosystem;