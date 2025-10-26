'use client';
import Image from 'next/image'
import Link from 'next/link';
import { Calendar, ArrowRight} from 'lucide-react';
import Footer from './Footer';

export default function HomeSections() {
  const newsItems = [
    {
      id: 1,
      title: "Excellence in WAEC Results 2025",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=600&fit=crop",
      date: "October 15, 2025"
    },
    {
      id: 2,
      title: "Inter-House Sports Competition Success",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
      date: "September 28, 2025"
    },
    {
      id: 3,
      title: "Science Fair Winners Announced",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop",
      date: "September 10, 2025"
    }
  ];

  const events = [
    { date: "Nov 2", title: "Parent-Teacher Conference", time: "9:00 AM" },
    { date: "Nov 8", title: "Mid-Term Break Begins", time: "All Day" },
    { date: "Nov 15", title: "School Resumes", time: "8:00 AM" },
    { date: "Nov 22", title: "Career Day", time: "10:00 AM" },
    { date: "Dec 5", title: "End of Term Exams Begin", time: "8:00 AM" }
  ];

  return (
    <div className="bg-gray-50">
      
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold">
                About Kings Kids
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-emerald-900 leading-tight">
                Welcome to Excellence
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-emerald-600 to-emerald-400"></div>
              <p className="text-xl font-semibold text-emerald-700">
                WE ARE EXCELLENT, DISCIPLINED & SECURED
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Kings Kids Comprehensive Secondary School is a distinguished institution in Upper Meniru, Enugu 
                renowned for its dedication to academic excellence and holistic human development through its 
                rigorous curriculum, innovative teaching methods, and a strong focus on extracurricular activities.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Guided by our core values of excellence, discipline, integrity, and respect, we raise a vibrant 
                community of well-rounded, responsible, and globally-minded leaders.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-700 text-cream font-bold text-lg rounded-lg hover:bg-emerald-600 transition-all transform hover:scale-105 shadow-lg"
              >
                Learn More About Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=1000&fit=crop"
                    alt="Students learning"
                    fill    // fills the parent container
                    className="object-cover"
                    priority  // optional: improves LCP for above-the-fold images
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-cream p-8 rounded-xl shadow-xl">
                <p className="text-4xl font-bold text-emerald-800">15+</p>
                <p className="text-sm text-gray-600 font-semibold">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-emerald-900 mb-4">
              Our Academic Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover excellence across all levels of secondary education
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1503676382389-4809596d5290?w=600&h=400&fit=crop"
                    alt="Junior Secondary"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="100vw"
                    priority   // optional: helps improve LCP if above the fold
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-2xl font-bold text-cream">JSS 1-3</h3>
                  <p className="text-emerald-200">Junior Secondary</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Building strong foundations in core subjects with engaging, interactive learning approaches.
                </p>
              </div>
            </div>

            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <Image
                    src="https://ik.imagekit.io/4bvbtnlkl/front-view-covid19-concept-school.jpg?w=600&h=400&fit=crop"
                    alt="Senior Secondary"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="100vw"
                    priority   // optional: improves LCP for top-section images
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-2xl font-bold text-cream">SS 1-3</h3>
                  <p className="text-emerald-200">Senior Secondary</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Preparing students for WAEC, NECO, and university entrance with comprehensive curriculum.
                </p>
              </div>
            </div>

            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop"
                    alt="Extra-Curricular"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="100vw"
                    priority    // optional; improves LCP if image is above-the-fold
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-2xl font-bold text-cream">Activities</h3>
                  <p className="text-emerald-200">Extra-Curricular</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Sports, arts, music, debate, and leadership programs to develop well-rounded students.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-emerald-900 mb-4">
              News & Events
            </h2>
            <p className="text-xl text-gray-600">Stay updated with the latest from our school community</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              {newsItems.map((item) => (
                <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="md:flex">
                    <div className="md:w-1/3 relative overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        priority={item.priority || false}  // optional: preload important images
                    />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="text-emerald-600 text-sm font-semibold mb-2">{item.date}</div>
                      <h3 className="text-2xl font-bold text-emerald-900 mb-4 group-hover:text-emerald-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Celebrating excellence and achievement in our school community. Read more about this exciting update.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-emerald-800 to-emerald-900 rounded-2xl p-6 text-cream shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="w-6 h-6" />
                  <h3 className="text-2xl font-bold">Upcoming Events</h3>
                </div>
                <div className="space-y-4">
                  {events.map((event, index) => (
                    <div key={index} className="bg-emerald-700/50 backdrop-blur-sm p-4 rounded-lg hover:bg-emerald-700 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="bg-cream text-emerald-900 px-3 py-2 rounded-lg text-center font-bold text-sm whitespace-nowrap">
                          {event.date}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{event.title}</h4>
                          <p className="text-emerald-200 text-sm">{event.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="#"
                  className="mt-6 w-full bg-cream text-emerald-900 py-3 rounded-lg font-bold text-center hover:bg-emerald-100 transition-all inline-block"
                >
                  View Full Calendar
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
}