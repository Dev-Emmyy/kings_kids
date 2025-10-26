'use client';
import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Search } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleSearch = () => setIsSearchOpen(!isSearchOpen);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search:', searchQuery);
  };

  return (
    <header className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-cream shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-14 h-14 bg-cream rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform overflow-hidden">
              <Image
                src="https://ik.imagekit.io/4bvbtnlkl/505726532_743451938261049_6045567952369926050_n-removebg-preview.png"
                alt="Kings Kids Logo"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>

            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-cream leading-tight">Kings Kids</h1>
              <p className="text-xs text-emerald-200">Comprehensive Secondary School</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            <Link href="/" className="px-6 py-2 text-cream hover:bg-emerald-700 rounded-lg transition-all font-medium">
              Home
            </Link>
            <Link href="/about" className="px-6 py-2 text-cream hover:bg-emerald-700 rounded-lg transition-all font-medium">
              About
            </Link>
            <Link href="/admission" className="px-6 py-2 text-cream hover:bg-emerald-700 rounded-lg transition-all font-medium">
              Admission
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleSearch}
              className="hidden md:flex p-2 text-cream hover:bg-emerald-700 rounded-lg transition-all"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-cream hover:bg-emerald-700 rounded-lg transition-all"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isSearchOpen && (
          <div className="py-4 border-t border-emerald-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="flex-1 px-4 py-2 bg-white text-emerald-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-cream"
              />
              <button
                onClick={handleSearch}
                className="px-6 py-2 bg-cream text-emerald-900 rounded-lg font-semibold hover:bg-emerald-100 transition-all"
              >
                Search
              </button>
            </div>
          </div>
        )}
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-emerald-900 border-t border-emerald-700">
          <nav className="px-4 py-4 space-y-2">
            <Link
              href="/"
              onClick={toggleMobileMenu}
              className="block px-4 py-3 text-cream hover:bg-emerald-700 rounded-lg transition-all font-medium"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={toggleMobileMenu}
              className="block px-4 py-3 text-cream hover:bg-emerald-700 rounded-lg transition-all font-medium"
            >
              About
            </Link>
            <Link
              href="/admission"
              onClick={toggleMobileMenu}
              className="block px-4 py-3 text-cream hover:bg-emerald-700 rounded-lg transition-all font-medium"
            >
              Admission
            </Link>
            
            <div className="pt-4 border-t border-emerald-700">
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="px-4 py-2 bg-white text-emerald-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-cream"
                />
                <button
                  onClick={handleSearch}
                  className="px-4 py-2 bg-cream text-emerald-900 rounded-lg font-semibold hover:bg-emerald-100 transition-all"
                >
                  Search
                </button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )};