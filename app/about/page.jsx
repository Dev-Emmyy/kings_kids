'use client';
import Image from 'next/image'
import { useState } from 'react';
import { Target, Compass, Heart, Users, Award, BookOpen, ChevronDown } from 'lucide-react';
import Footer from '../components/Footer';

export default function AboutPage() {
  const [activeSidebar, setActiveSidebar] = useState('vision');

  const sidebarItems = [
    { id: 'vision', label: 'Vision and Mission', icon: Target },
    { id: 'values', label: 'Core Values', icon: Heart },
    { id: 'team', label: 'Meet the Team', icon: Users },
    { id: 'head', label: 'From the Principal', icon: BookOpen },
    { id: 'accreditation', label: 'Accreditations', icon: Award }
  ];

  const coreValues = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for the highest standards in everything we do, from academics to character development.',
      color: 'emerald'
    },
    {
      icon: Heart,
      title: 'Discipline',
      description: 'We instill self-control, responsibility, and respect for rules that shape successful individuals.',
      color: 'emerald'
    },
    {
      icon: Users,
      title: 'Integrity',
      description: 'We uphold honesty, transparency, and moral principles in all our interactions and decisions.',
      color: 'emerald'
    },
    {
      icon: Compass,
      title: 'Respect',
      description: 'We value diversity, treat everyone with dignity, and foster a culture of mutual appreciation.',
      color: 'emerald'
    }
  ];

  const teamMembers = [
  {
    name: 'Mr. Emmanuel Okafor',
    role: 'Principal',
    image: 'https://api.dicebear.com/7.x/notionists/png?seed=EmmanuelOkafor',
    bio: 'Leading with 20+ years of educational excellence'
  },
  {
    name: 'Mrs. Chiamaka Nwosu',
    role: 'Vice Principal (Academics)',
    image: 'https://api.dicebear.com/7.x/notionists/png?seed=ChiamakaNwosu',
    bio: 'Dedicated to academic excellence and innovation'
  },
  {
    name: 'Mr. Chukwuma Eze',
    role: 'Vice Principal (Administration)',
    image: 'https://api.dicebear.com/7.x/notionists/png?seed=ChukwumaEze',
    bio: 'Ensuring smooth school operations daily'
  },
  {
    name: 'Mrs. Ngozi Okeke',
    role: 'Head of Pastoral Care',
    image: 'https://api.dicebear.com/7.x/notionists/png?seed=NgoziOkeke',
    bio: 'Nurturing student wellbeing and development'
  }
];


  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 text-cream py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-emerald-200">Discover the heart of Kings Kids Comprehensive Secondary School</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          
          <aside className="lg:col-span-1 mb-8 lg:mb-0">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-emerald-900 mb-6">About Us</h2>
              <nav className="space-y-2">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSidebar(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left ${
                        activeSidebar === item.id
                          ? 'bg-emerald-700 text-cream shadow-lg'
                          : 'text-gray-700 hover:bg-emerald-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          <main className="lg:col-span-3">
            
            {activeSidebar === 'vision' && (
              <div className="space-y-12">
                <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Target className="w-8 h-8 text-emerald-700" />
                    </div>
                    <h2 className="text-4xl font-bold text-emerald-900">Our Vision</h2>
                  </div>
                  <div className="h-1 w-24 bg-gradient-to-r from-emerald-600 to-emerald-400 mb-8"></div>
                  <p className="text-2xl text-gray-700 leading-relaxed font-light">
                    To provide a globally sound educational experience that inspires all children to achieve their 
                    potential in an increasingly innovative world.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl shadow-lg p-8 lg:p-12">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Compass className="w-8 h-8 text-emerald-700" />
                    </div>
                    <h2 className="text-4xl font-bold text-emerald-900">Our Mission</h2>
                  </div>
                  <div className="h-1 w-24 bg-gradient-to-r from-emerald-600 to-emerald-400 mb-8"></div>
                  <p className="text-2xl text-gray-700 leading-relaxed font-light mb-6">
                    At Kings Kids Comprehensive Secondary School, we are committed to providing a positively 
                    stimulating educational experience, through our strong curriculum delivery and a hygienic, 
                    enabling environment.
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-light">
                    A culture of excellence is at the helm of all we do. With God as our foundation, we aim to 
                    raise holistic, well-rounded children equipped to thrive in an ever-changing world.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600">
                    <h3 className="text-xl font-bold text-emerald-900 mb-3">Our Commitment</h3>
                    <p className="text-gray-700">
                      Excellence in academics, character development, and preparing students for global success.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600">
                    <h3 className="text-xl font-bold text-emerald-900 mb-3">Our Foundation</h3>
                    <p className="text-gray-700">
                      Built on strong moral values, discipline, and respect for all members of our community.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeSidebar === 'values' && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
                  <h2 className="text-4xl font-bold text-emerald-900 mb-4">Core Values</h2>
                  <div className="h-1 w-24 bg-gradient-to-r from-emerald-600 to-emerald-400 mb-6"></div>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Our core values guide everything we do at Kings Kids. They shape our culture, 
                    influence our decisions, and inspire our students to become responsible global citizens.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {coreValues.map((value, index) => {
                    const Icon = value.icon;
                    return (
                      <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
                        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                          <Icon className="w-8 h-8 text-emerald-700" />
                        </div>
                        <h3 className="text-2xl font-bold text-emerald-900 mb-4">{value.title}</h3>
                        <p className="text-gray-700 leading-relaxed">{value.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeSidebar === 'team' && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
                  <h2 className="text-4xl font-bold text-emerald-900 mb-4">Meet the Team</h2>
                  <div className="h-1 w-24 bg-gradient-to-r from-emerald-600 to-emerald-400 mb-6"></div>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Our dedicated leadership team brings decades of experience and passion to ensure 
                    every student receives the best education possible.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {teamMembers.map((member, index) => (
                    <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                      <div className="relative h-64">
                        <Image
                            src={member.image}
                            alt={member.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            priority={member.priority || false}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent"></div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-2xl font-bold text-emerald-900 mb-2">{member.name}</h3>
                        <p className="text-emerald-700 font-semibold mb-3">{member.role}</p>
                        <p className="text-gray-600">{member.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSidebar === 'head' && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
                  <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-1">
                      <Image
                        src="https://api.dicebear.com/7.x/notionists/png?seed=EmmanuelOkafor"
                        alt="Principal"
                        width={400}
                        height={500}
                        className="w-full rounded-2xl shadow-xl"
                        />
                    </div>
                    <div className="lg:col-span-2 space-y-6">
                      <div>
                        <h2 className="text-4xl font-bold text-emerald-900 mb-2">From the Principal</h2>
                        <p className="text-xl text-emerald-700 font-semibold">Mr. Emmanuel Okafor</p>
                        <div className="h-1 w-24 bg-gradient-to-r from-emerald-600 to-emerald-400 mt-4"></div>
                      </div>
                      
                      <p className="text-lg text-gray-700 leading-relaxed">
                        Welcome to Kings Kids Comprehensive Secondary School. It is my privilege to lead an 
                        institution dedicated to nurturing young minds and shaping future leaders.
                      </p>
                      
                      <p className="text-lg text-gray-700 leading-relaxed">
                        At Kings Kids, we believe that education extends beyond textbooks. We are committed 
                        to developing well-rounded individuals who are academically excellent, morally upright, 
                        and equipped to make positive contributions to society.
                      </p>
                      
                      <p className="text-lg text-gray-700 leading-relaxed">
                        Our dedicated staff, modern facilities, and comprehensive curriculum ensure that every 
                        student receives the support they need to reach their full potential. We invite you to 
                        join our vibrant community where excellence is not just expected, but celebrated.
                      </p>

                      <div className="pt-6">
                        <p className="text-lg font-semibold text-emerald-900">Together, we build tomorrow&#39;s leaders.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSidebar === 'accreditation' && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
                  <h2 className="text-4xl font-bold text-emerald-900 mb-4">Accreditations & Affiliations</h2>
                  <div className="h-1 w-24 bg-gradient-to-r from-emerald-600 to-emerald-400 mb-6"></div>
                  <p className="text-xl text-gray-700 leading-relaxed mb-8">
                    Kings Kids Comprehensive Secondary School is proud to be recognized and affiliated with 
                    leading educational bodies that ensure quality standards.
                  </p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-xl shadow-lg border-2 border-emerald-200">
                      <Award className="w-12 h-12 text-emerald-700 mb-4" />
                      <h3 className="text-xl font-bold text-emerald-900 mb-3">Federal Ministry of Education</h3>
                      <p className="text-gray-700">
                        Fully registered and approved by the Federal Ministry of Education, Nigeria.
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-xl shadow-lg border-2 border-emerald-200">
                      <Award className="w-12 h-12 text-emerald-700 mb-4" />
                      <h3 className="text-xl font-bold text-emerald-900 mb-3">WAEC Examination Center</h3>
                      <p className="text-gray-700">
                        Recognized examination center for West African Examinations Council (WAEC).
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-xl shadow-lg border-2 border-emerald-200">
                      <Award className="w-12 h-12 text-emerald-700 mb-4" />
                      <h3 className="text-xl font-bold text-emerald-900 mb-3">NECO Approved</h3>
                      <p className="text-gray-700">
                        Approved center for National Examinations Council (NECO) examinations.
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-xl shadow-lg border-2 border-emerald-200">
                      <Award className="w-12 h-12 text-emerald-700 mb-4" />
                      <h3 className="text-xl font-bold text-emerald-900 mb-3">Quality Assurance</h3>
                      <p className="text-gray-700">
                        Committed to maintaining the highest standards of educational excellence.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>

      <Footer/>
    </div>
  );
}