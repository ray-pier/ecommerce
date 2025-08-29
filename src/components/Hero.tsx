import React from 'react';
import { ShoppingBag, Smartphone, Laptop, Headphones } from 'lucide-react';

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Tecnologia que
            <span className="block text-blue-200">transforma vidas</span>
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Descubra os melhores produtos tecnológicos com qualidade premium e preços imbatíveis.
          </p>
          
          <div className="flex justify-center space-x-8 mb-12">
            <div className="flex flex-col items-center">
              <div className="bg-white bg-opacity-20 p-4 rounded-full mb-3">
                <Smartphone className="h-8 w-8" />
              </div>
              <span className="text-sm">Smartphones</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white bg-opacity-20 p-4 rounded-full mb-3">
                <Laptop className="h-8 w-8" />
              </div>
              <span className="text-sm">Notebooks</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white bg-opacity-20 p-4 rounded-full mb-3">
                <Headphones className="h-8 w-8" />
              </div>
              <span className="text-sm">Áudio</span>
            </div>
          </div>

          <button className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-xl hover:bg-blue-50 transition-colors inline-flex items-center space-x-2 text-lg">
            <ShoppingBag className="h-6 w-6" />
            <span>Explorar Produtos</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;