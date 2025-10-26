import React from 'react';
import Link from 'next/link';
import { ArrowRight, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    
      <section className="py-20 bg-gradient-to-br from-emerald-900 to-emerald-800 text-cream relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1617057119499-aea7d3eaef02?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1176)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Connect With Us</h2>
            <p className="text-xl text-emerald-200">Follow our journey on social media</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <a href="#" className="group bg-cream/10 backdrop-blur-sm hover:bg-cream/20 p-6 rounded-xl transition-all transform hover:scale-105">
              <Facebook className="w-12 h-12 text-cream group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="group bg-cream/10 backdrop-blur-sm hover:bg-cream/20 p-6 rounded-xl transition-all transform hover:scale-105">
              <Instagram className="w-12 h-12 text-cream group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="group bg-cream/10 backdrop-blur-sm hover:bg-cream/20 p-6 rounded-xl transition-all transform hover:scale-105">
              <Twitter className="w-12 h-12 text-cream group-hover:scale-110 transition-transform" />
            </a>
          </div>

          <div className="text-center">
            <Link
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 bg-cream text-emerald-900 font-bold text-lg rounded-lg hover:bg-emerald-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Visit Our Social Media
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
  )
}

export default Footer
