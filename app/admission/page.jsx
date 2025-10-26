'use client';
import React from 'react';
import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, ChevronDown, CheckCircle, FileText, Users, Award, CreditCard, Rocket } from 'lucide-react';
import Footer from '../components/Footer';


export default function AdmissionPage() {
  const [openStep, setOpenStep] = useState(1);

  const steps = [
    {
      id: 1,
      icon: Mail,
      title: 'STEP 1: ENQUIRY STAGE',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            For enquiries, contact our Admissions Officer over the phone at <strong>08179103984</strong> or 
            over email at <a href="mailto:admissions@kingskidsschool.com" className="text-emerald-700 font-semibold hover:text-emerald-600">admissions@kingskidsschool.com</a>.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our admissions team is on hand to attend to your questions at each step throughout the admissions process.
          </p>
        </div>
      )
    },
    {
      id: 2,
      icon: FileText,
      title: 'STEP 2: REGISTRATION & DOCUMENTATION STAGE',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Once you have decided that our school is the right choice for your child, please notify our 
            Admissions Office via email and proceed with the payment of the enrollment fees. Upon confirmation 
            of payment, our Admissions Office will promptly send you the enrollment forms for completion.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The documents requested help ensure that we give your child premium quality response from day one 
            and ensure we maintain the standard that is our trademark!
          </p>
          <div className="bg-emerald-50 p-4 rounded-lg border-l-4 border-emerald-600">
            <p className="text-gray-700 font-semibold">
              <strong>Note:</strong> Please complete this stage to move to the next.
            </p>
          </div>
          <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-600">
            <p className="text-gray-700">
              <strong>Waiting List:</strong> If the class your child is seeking entry into is full, you may be 
              placed on the Waiting List. Completing the documentation stage successfully ensures your child&apos;s 
              name is placed on the list and will be contacted when space becomes available.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 3,
      icon: Users,
      title: 'STEP 3: ENTRY ASSESSMENTS / INTERVIEWS',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            After completion of the registration and documentation stage, we will invite your family to meet 
            with the Parent Liaison, Admissions Officer, and the Principal. This is the perfect opportunity 
            for us to get to know your child better and for you to get to know us better.
          </p>
          <p className="text-gray-700 leading-relaxed">
            We will also conduct an entry assessment for children entering JSS 1 and above. This is to provide 
            a benchmark of your child&apos;s current attainment level in order to prepare for their arrival in the 
            class and tailor the curriculum to their current needs.
          </p>
        </div>
      )
    },
    {
      id: 4,
      icon: Award,
      title: 'STEP 4: OFFER',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            An offer letter will be sent to you if there is a space available and we believe we are the right 
            fit for your child. You will need to let us know via email (
            <a href="mailto:admissions@kingskidsschool.com" className="text-emerald-700 font-semibold hover:text-emerald-600">
              admissions@kingskidsschool.com
            </a>) if you wish to accept or decline our offer.
          </p>
        </div>
      )
    },
    {
      id: 5,
      icon: CreditCard,
      title: 'STEP 5: PAYMENT',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Upon completing steps 1 to 4, you will get clearance to proceed with making payment. The accounts 
            department will issue an invoice with account details stated.
          </p>
          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-600">
            <p className="text-gray-700 font-semibold">
              <strong>Important:</strong> A payment is not required if a space is not immediately available. 
              Please DO NOT make payment if you have not been given clearance to do so. It is only after 
              payment has been made that spaces are confirmed.
            </p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
            <p className="text-gray-700">
              <strong>Waiting List Option:</strong> You may choose to secure your child&apos;s spot on the waiting 
              list by making payment ahead, if given clearance to do so.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 6,
      icon: Rocket,
      title: 'STEP 6: ENROLLING - GO!',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            You will be contacted with information about a start date for your child. On day one, come into 
            the Parent Liaison and Admissions Office at the agreed time, and we will accompany your child to 
            their class.
          </p>
          <div className="bg-emerald-50 p-4 rounded-lg border-l-4 border-emerald-600">
            <p className="text-gray-700 font-semibold">
              Welcome to the Kings Kids family! 🎉
            </p>
          </div>
        </div>
      )
    }
  ];

  const toggleStep = (stepId) => {
    setOpenStep(openStep === stepId ? null : stepId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 text-cream py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">Admissions</h1>
          <p className="text-lg sm:text-xl text-emerald-200">Join the Kings Kids family today</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-12">
        <div className="flex flex-col lg:grid lg:grid-cols-3 lg:gap-12">
          
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 lg:p-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-6">Admissions Process</h2>
              <div className="h-1 w-24 bg-gradient-to-r from-emerald-600 to-emerald-400 mb-6 sm:mb-8"></div>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 sm:mb-8">
                We understand that choosing where to send your child for his/her education is a huge decision, 
                and one not to be taken lightly. Every parent has a shopping list of requirements when looking 
                for a school and we know this is unique to each family. That&apos;s why we take our time to understand 
                your expectations, needs and priorities.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Our admissions team is on hand to attend to your questions at each step throughout the admissions process.
              </p>
            </div>

            <div className="space-y-4">
              {steps.map((step) => {
                const Icon = step.icon;
                const isOpen = openStep === step.id;
                
                return (
                  <div key={step.id} className="bg-white rounded-xl shadow-lg overflow-hidden transition-all">
                    <button
                      onClick={() => toggleStep(step.id)}
                      className="w-full flex items-center justify-between p-4 sm:p-6 hover:bg-emerald-50 transition-colors"
                    >
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-colors ${
                          isOpen ? 'bg-emerald-700' : 'bg-emerald-100'
                        }`}>
                          <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isOpen ? 'text-cream' : 'text-emerald-700'}`} />
                        </div>
                        <h3 className={`text-lg sm:text-xl font-bold text-left transition-colors ${
                          isOpen ? 'text-emerald-900' : 'text-gray-800'
                        }`}>
                          {step.title}
                        </h3>
                      </div>
                      <ChevronDown className={`w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 transition-transform ${
                        isOpen ? 'transform rotate-180' : ''
                      }`} />
                    </button>
                    
                    {isOpen && (
                      <div className="px-4 sm:px-6 pb-6 pt-2 animate-fade-in">
                        <div className="pl-12 sm:pl-16">
                          {step.content}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="bg-gradient-to-br from-emerald-900 to-emerald-800 rounded-2xl p-6 sm:p-8 text-cream shadow-2xl">
              <div className="relative h-48 sm:h-64 rounded-xl overflow-hidden mb-4 sm:mb-6">
                <Image
                    src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&h=400&fit=crop"
                    alt="School environment"
                    fill
                    className="object-cover rounded-2xl"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent"></div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Ready to Begin Your Journey?</h3>
              <p className="text-base sm:text-lg text-emerald-100 mb-4 sm:mb-6">
                Start your child&apos;s educational journey with Kings Kids Comprehensive Secondary School today. 
                Our dedicated team is ready to guide you through every step.
              </p>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-cream text-emerald-900 font-bold rounded-lg hover:bg-emerald-100 transition-all transform hover:scale-105"
              >
                Contact Admissions
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-1 space-y-6 mt-6 lg:mt-0">
            <div className="bg-gradient-to-br from-emerald-800 to-emerald-900 rounded-2xl p-6 sm:p-8 text-cream shadow-xl sticky top-20 sm:top-24">
              <div className="text-center mb-4 sm:mb-6">
                <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-cream shadow-lg">
                 <Image
                    src="https://api.dicebear.com/7.x/adventurer/png?seed=AdmissionsOfficer&backgroundColor=b6e3f4"
                    alt="Admissions Officer"
                    width={400}
                    height={400}
                    unoptimized
                    className="w-full h-full object-cover rounded-full shadow-xl"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2">MS. ADAEZE ORJIAKO</h3>
                <p className="text-base sm:text-lg text-emerald-200 font-semibold mb-4 sm:mb-6">Admissions Officer</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-emerald-700/50 p-3 sm:p-4 rounded-lg backdrop-blur-sm">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">09127576719</p>
                    <p className="text-sm text-emerald-200">08179103984</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-emerald-700/50 p-3 sm:p-4 rounded-lg backdrop-blur-sm">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <div>
                    <p className="text-sm break-all">admissions@kingskidsschool.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-emerald-700/50 p-3 sm:p-4 rounded-lg backdrop-blur-sm">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <div>
                    <p className="text-sm">Upper Meniru, Enugu State, Nigeria</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-emerald-700">
                <Link
                  href="#visit"
                  className="block w-full text-center px-4 sm:px-6 py-3 sm:py-4 bg-cream text-emerald-900 font-bold rounded-lg hover:bg-emerald-100 transition-all transform hover:scale-105"
                >
                  Arrange a Visit
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold text-emerald-900 mb-4">Quick Links</h3>
              <div className="space-y-3">
                <Link href="/about" className="flex items-center gap-2 text-gray-700 hover:text-emerald-700 transition-colors">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                  <span>About Our School</span>
                </Link>
                <Link href="#" className="flex items-center gap-2 text-gray-700 hover:text-emerald-700 transition-colors">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                  <span>Fee Structure</span>
                </Link>
                <Link href="#" className="flex items-center gap-2 text-gray-700 hover:text-emerald-700 transition-colors">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                  <span>Virtual Tour</span>
                </Link>
                <Link href="#" className="flex items-center gap-2 text-gray-700 hover:text-emerald-700 transition-colors">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                  <span>FAQs</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        /* Mobile-specific styles */
        @media (max-width: 640px) {
          /* Adjust header padding and font sizes */
          .bg-gradient-to-r {
            padding-top: 3rem;
            padding-bottom: 3rem;
          }
          h1 {
            font-size: 2.5rem;
          }
          .text-emerald-200 {
            font-size: 1rem;
          }

          /* Main content adjustments */
          .max-w-7xl {
            padding-left: 1rem;
            padding-right: 1rem;
            padding-top: 2rem;
            padding-bottom: 2rem;
          }

          /* Admissions process section */
          .bg-white.rounded-2xl {
            padding: 1.5rem;
          }
          .text-4xl {
            font-size: 1.875rem;
          }
          .h-1.w-24 {
            width: 5rem;
          }
          .text-lg {
            font-size: 1rem;
          }

          /* Steps accordion */
          .space-y-4 > div {
            margin-bottom: 1rem;
          }
          .p-6 {
            padding: 1rem;
          }
          .w-12.h-12 {
            width: 2.5rem;
            height: 2.5rem;
          }
          .text-xl {
            font-size: 1.125rem;
          }
          .w-6.h-6 {
            width: 1.25rem;
            height: 1.25rem;
          }
          .pl-16 {
            padding-left: 3rem;
          }
          .text-gray-700 {
            font-size: 0.875rem;
          }

          /* Call to action section */
          .bg-gradient-to-br.rounded-2xl {
            padding: 1.5rem;
          }
          .h-64 {
            height: 12rem;
          }
          .text-2xl {
            font-size: 1.25rem;
          }
          .text-emerald-100 {
            font-size: 0.875rem;
          }
          .px-8.py-4 {
            padding-left: 1.5rem;
            padding-right: 1.5rem;
            padding-top: 0.75rem;
            padding-bottom: 0.75rem;
          }
          .w-5.h-5 {
            width: 1rem;
            height: 1rem;
          }

          /* Sidebar adjustments */
          .sticky {
            position: static;
          }
          .p-8 {
            padding: 1.5rem;
          }
          .w-32.h-32 {
            width: 6rem;
            height: 6rem;
          }
          .text-2xl {
            font-size: 1.25rem;
          }
          .text-emerald-200.font-semibold {
            font-size: 0.875rem;
          }
          .p-4 {
            padding: 0.75rem;
          }
          .w-5.h-5 {
            width: 1rem;
            height: 1rem;
          }
          .text-sm {
            font-size: 0.75rem;
          }
          .mt-8.pt-6 {
            margin-top: 1.5rem;
            padding-top: 1.5rem;
          }
          .px-6.py-4 {
            padding-left: 1.5rem;
            padding-right: 1.5rem;
            padding-top: 0.75rem;
            padding-bottom: 0.75rem;
          }

          /* Quick links section */
          .bg-white.rounded-2xl.p-6 {
            padding: 1.5rem;
          }
          .text-xl {
            font-size: 1.125rem;
          }
        }

        /* Ensure images are responsive */
        @media (max-width: 768px) {
          .relative.h-64 {
            height: 12rem;
          }
          .relative.h-48 {
            height: 10rem;
          }
        }

        /* Improve text wrapping and overflow */
        .break-all {
          word-break: break-all;
        }

        /* Ensure layout stacks properly on mobile */
        @media (max-width: 1024px) {
          .lg\\:grid {
            display: flex;
            flex-direction: column;
          }
          .lg\\:col-span-2 {
            width: 100%;
          }
          .lg\\:col-span-1 {
            width: 100%;
          }
        }

        /* Adjust font sizes for very small screens */
        @media (max-width: 480px) {
          h1 {
            font-size: 2rem;
          }
          .text-lg {
            font-size: 0.875rem;
          }
          .text-xl {
            font-size: 1rem;
          }
          .text-2xl {
            font-size: 1.125rem;
          }
          .text-3xl {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <Footer />
    </div>
  );
}