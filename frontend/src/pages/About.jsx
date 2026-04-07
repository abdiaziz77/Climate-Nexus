import React from 'react';
import { Target, Eye, Shield, Users, Leaf, Beaker, Heart, Calendar, MapPin, TrendingUp, Droplets, TreePine, Globe, ArrowRight, Award, Database, HandHeart } from 'lucide-react';

const About = () => {
  const timelineEvents = [
    {
      year: "2015",
      title: "Climate Nexus Africa founded in Garissa by local conservationists",
      description: "A group of Kenyan conservationists, pastoralists, and climate scientists united to address climate challenges."
    },
    {
      year: "2017",
      title: "Launched first tree planting initiative — 5,000 indigenous trees",
      description: "Began reforestation efforts with local communities, planting native species adapted to arid conditions."
    },
    {
      year: "2019",
      title: "Expanded to Wajir and Isiolo counties; 20 community partnerships",
      description: "Grew our reach across Northern Kenya, establishing strong relationships with pastoralist communities."
    },
    {
      year: "2021",
      title: "Established GIS climate monitoring platform for Northern Kenya",
      description: "Launched innovative technology solution for real-time climate data collection and analysis."
    }
  ];

  const values = [
    {
      icon: <Leaf className="w-10 h-10 text-emerald-700" />,
      title: "Environmental Stewardship",
      description: "Protecting and restoring natural ecosystems as the foundation of human wellbeing."
    },
    {
      icon: <Users className="w-10 h-10 text-emerald-700" />,
      title: "Community-Led Change",
      description: "Local communities at the heart of every solution we design and implement."
    },
    {
      icon: <Beaker className="w-10 h-10 text-emerald-700" />,
      title: "Scientific Integrity",
      description: "Interventions grounded in evidence-based research and climate science."
    },
    {
      icon: <Heart className="w-10 h-10 text-emerald-700" />,
      title: "Equity & Inclusion",
      description: "Prioritizing women, youth, and pastoralist communities in all initiatives."
    }
  ];

  const team = [
    {
      name: "Joseph Kamanu",
      role: "Executive Director & Founder",
      description: "Visionary leader driving transformative climate action across Kenya's arid and semi-arid regions with a focus on community-led solutions and ecosystem restoration.",
      gradient: "from-emerald-50 to-white"
    },
    {
      name: "Owen Muriuki",
      role: "Head of Field Operations",
      description: "Experienced field operations manager ensuring effective implementation of climate initiatives across Northern Kenya's counties and communities.",
      gradient: "from-emerald-50 to-white"
    },
    {
      name: "Joseph Kiio",
      role: "Director of Programs",
      description: "Strategic program director overseeing the design and delivery of climate adaptation and sustainability initiatives.",
      gradient: "from-emerald-50 to-white"
    },
    {
      name: "Florence Kaloki",
      role: "GIS Data Analyst",
      description: "Expert in geospatial analysis and climate data visualization, mapping resilience and environmental indicators across the region.",
      gradient: "from-emerald-50 to-white"
    },
    {
      name: "Najma Ibrahim",
      role: "Gender Advocate",
      description: "Champion of inclusive climate action ensuring women and marginalized communities are at the center of all initiatives.",
      gradient: "from-emerald-50 to-white"
    }
  ];

  const partners = [
    { name: "UNEP", icon: "🌍" },
    { name: "USAID", icon: "🤝" },
    { name: "GIZ", icon: "🇩🇪" },
    { name: "WWF Kenya", icon: "🐼" },
    { name: "World Bank", icon: "🏦" },
    { name: "Kenya Red Cross", icon: "⛑️" }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Hero Section with Gradient */}
      <div className="relative bg-gradient-to-b from-[#4a5d4d] to-[#FDFBF7] pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-4">
              <span className="text-orange-500 text-sm font-semibold tracking-wider uppercase">About Us</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6">
              Our Story & Mission
            </h1>
            <p className="text-lg text-slate-700 leading-relaxed">
              Born from the land we protect, Climate Nexus Africa has been driving environmental transformation in Kenya's most climate-vulnerable regions since 2015.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision Cards - Overlapping Hero */}
      <div className="relative -mt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="mb-4">
                <Target className="w-12 h-12 text-emerald-700" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-black mb-4">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To restore degraded ecosystems, build climate-resilient communities, and advance sustainable land management practices in Kenya's arid and semi-arid regions through science-based interventions, community partnerships, and innovative technology.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-[#064e3b] rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="mb-4">
                <Eye className="w-12 h-12 text-white" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-gray-200 leading-relaxed">
                A Kenya where arid and semi-arid communities thrive in harmony with restored ecosystems — where every pastoralist has access to reliable water, healthy grazing land, and the knowledge to adapt to a changing climate.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Journey - Timeline Section */}
      <div className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-wider uppercase">Our History</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-black mt-2 mb-4">Our Journey</h2>
            <div className="w-20 h-1 bg-emerald-700 mx-auto"></div>
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {timelineEvents.map((event, index) => (
              <div key={index} className="flex gap-6 group">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-emerald-900 text-white flex items-center justify-center text-xl font-bold shadow-lg">
                    {event.year.slice(-2)}
                  </div>
                </div>
                <div className="flex-grow pt-2">
                  <h3 className="font-serif text-xl font-bold text-black mb-2">{event.title}</h3>
                  <p className="text-slate-600">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Values - 4 Column Grid */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-wider uppercase">What Drives Us</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-black mt-2 mb-4">Our Core Values</h2>
            <div className="w-20 h-1 bg-emerald-700 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="font-serif text-xl font-bold text-black mb-3">{value.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-wider uppercase">Our Leaders</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-black mt-2 mb-4">Leadership Team</h2>
            <div className="w-20 h-1 bg-emerald-700 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <div className={`bg-gradient-to-b ${member.gradient} h-32`}></div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-black mb-1">{member.name}</h3>
                  <p className="text-orange-500 text-sm font-semibold mb-3">{member.role}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Collaborators Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-orange-500 text-sm font-semibold tracking-wider uppercase">Our Network</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-black mt-2 mb-4">Collaborators</h2>
            <div className="w-20 h-1 bg-emerald-700 mx-auto"></div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 items-center">
            {partners.map((partner, index) => (
              <div key={index} className="bg-white px-6 py-3 rounded-full border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
                <span className="text-lg mr-2">{partner.icon}</span>
                <span className="text-slate-700 font-medium">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#064e3b] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">Join Our Mission</h2>
          <p className="text-gray-200 text-lg mb-8 max-w-2xl mx-auto">
            Whether you want to volunteer, donate, or partner with us — there are many ways to support climate action in Northern Kenya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-emerald-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl">
              Become a Volunteer
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-emerald-900 transition-all duration-300 flex items-center justify-center gap-2 group">
              Partner With Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;