// Home.jsx - Complete Homepage Component (Fully Centered Hero, No Navbar/Footer)
import React, { useEffect, useState } from 'react';
import {
  Trees,
  Droplets,
  Sun,
  Users,
  MapPin,
  BookOpen,
  ArrowRight,
  Heart,
  Leaf,
  Shield,
  Droplet,
  Wind,
  Sprout,
  ChevronRight,
  Target,
  Award,
  Globe,
  Star,
  CheckCircle
} from 'lucide-react';

const Home = () => {
  const stats = [
    { icon: Trees, label: "Trees Planted", value: "12,500+", color: "bg-[#013220]", iconColor: "text-[#E2844A]", bgIcon: "bg-[#E2844A]/20" },
    { icon: Sprout, label: "Land Restored", value: "3,200+ ha", color: "bg-[#8B5A2B]", iconColor: "text-white", bgIcon: "bg-white/20" },
    { icon: Droplet, label: "Communities Reached", value: "48", color: "bg-[#2C7A7A]", iconColor: "text-white", bgIcon: "bg-white/20" },
    { icon: Shield, label: "Est. Year", value: "2015", color: "bg-[#D2B48C]", iconColor: "text-[#013220]", bgIcon: "bg-[#013220]/20" }
  ];

  const focusAreas = [
    { icon: Trees, title: "Reforestation", description: "Planting indigenous trees to restore degraded land and combat desertification across Northern Kenya.", color: "text-[#013220]", bgIcon: "bg-[#013220]/10" },
    { icon: Droplets, title: "Water Conservation", description: "Building water harvesting systems and protecting vital water sources for communities and livestock.", color: "text-[#2C7A7A]", bgIcon: "bg-[#2C7A7A]/10" },
    { icon: Sun, title: "Climate Adaptation", description: "Equipping communities with tools and knowledge to adapt to changing climate patterns.", color: "text-[#E2844A]", bgIcon: "bg-[#E2844A]/10" },
    { icon: Wind, title: "Sustainable Grazing", description: "Implementing rotational grazing to prevent land degradation and maintain ecosystem health.", color: "text-[#8B5A2B]", bgIcon: "bg-[#8B5A2B]/10" },
    { icon: Shield, title: "Drought Resilience", description: "Developing early warning systems and drought-resistant agricultural practices.", color: "text-[#8B5A2B]", bgIcon: "bg-[#D2B48C]/50" },
    { icon: BookOpen, title: "Community Education", description: "Training local leaders and youth in climate action and environmental stewardship.", color: "text-[#013220]", bgIcon: "bg-[#013220]/10" }
  ];

  const projects = [
    {
      title: "Garissa Reforestation Initiative",
      description: "Planting 50,000 indigenous trees across degraded rangelands to restore biodiversity and prevent desertification.",
      location: "Garissa",
      metric: "12,500 trees",
      tag: "Tree Planting",
      color: "from-[#013220] to-[#013220]/80",
      icon: Trees,
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop",
      imageAlt: "Tree planting in Garissa"
    },
    {
      title: "Wajir Water Harvesting",
      description: "Constructing 15 sand dams and 8 water pans to secure water access for 12 pastoral communities.",
      location: "Wajir",
      metric: "15 dams",
      tag: "Water Conservation",
      color: "from-[#2C7A7A] to-[#2C7A7A]/80",
      icon: Droplets,
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&h=600&fit=crop",
      imageAlt: "Water conservation in Wajir"
    },
    {
      title: "Pastoralist Climate Education",
      description: "Training 500 pastoralists in climate-smart livestock management and early warning systems.",
      location: "Isiolo",
      metric: "500 trained",
      tag: "Community Education",
      color: "from-[#E2844A] to-[#E2844A]/80",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&h=600&fit=crop",
      imageAlt: "Community education in Isiolo"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F7F2] font-['Inter',sans-serif]">
      
      {/* Hero Section - FULLY CENTERED */}
      <section className="relative bg-gradient-to-br from-[#013220] via-[#013220] to-[#0a4a32] overflow-hidden min-h-screen flex items-center justify-center">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, #F9F7F2 2px, transparent 2px)`,
            backgroundSize: '40px 40px'
          }}>
        </div>
        
        {/* Gradient Orbs for Depth */}
        <div className="absolute top-0 -right-40 w-96 h-96 bg-[#E2844A]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] bg-[#2C7A7A]/20 rounded-full blur-3xl"></div>
        
        {/* Floating Leaf Decor */}
        <div className="absolute top-20 right-20 opacity-10 hidden lg:block">
          <Leaf className="w-32 h-32 text-[#E2844A]" strokeWidth={0.5} />
        </div>
        <div className="absolute bottom-20 left-20 opacity-10 hidden lg:block">
          <Trees className="w-32 h-32 text-white" strokeWidth={0.5} />
        </div>
        
        {/* Content - Centered with mx-auto and text-center */}
        <div className="relative container mx-auto px-6 py-20 md:py-28 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Year Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 border border-white/20">
              <span className="w-2 h-2 bg-[#E2844A] rounded-full"></span>
              <span className="text-white/80 text-sm font-medium">Since 2015 • Climate Action in Kenya</span>
            </div>
            
            {/* Main Heading - Centered */}
            <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Restoring Land,<br />
              <span className="text-[#E2844A]">Empowering Communities</span>
            </h1>
            
            {/* Description - Centered */}
            <p className="text-base md:text-lg text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
              Climate Nexus Africa drives transformative climate action across Kenya's arid and semi-arid regions — from Garissa to Wajir — building resilient ecosystems and communities that thrive despite the climate crisis.
            </p>
            
            {/* CTA Buttons - Centered */}
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="group bg-[#E2844A] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#c96e3a] transition-all duration-300 text-base flex items-center gap-2 shadow-lg hover:shadow-xl">
                Explore Our Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-[#013220] transition-all duration-300 text-base">
                Support the Mission
              </button>
            </div>
            
            {/* Trust Indicators - Centered */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#E2844A]" />
                <span className="text-white/70 text-xs md:text-sm">UNEP Accredited</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#E2844A]" />
                <span className="text-white/70 text-xs md:text-sm">Global Impact</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-[#E2844A]" />
                <span className="text-white/70 text-xs md:text-sm">4.9/5 Rating</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-16 text-[#F9F7F2]" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="currentColor">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.11,148.26,115.22,215,93.42,281.74,71.62,321.39,56.44,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Cards - Overlapping Hero */}
      <div className="container mx-auto px-6 -mt-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className={`${stat.color} p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group`}>
              <div className={`${stat.bgIcon} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
              <div className="font-['Playfair_Display'] text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/70 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Focus Areas - Six Pillars */}
      <section className="py-24 bg-gradient-to-b from-[#D2B48C]/5 to-transparent">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#E2844A] text-sm font-semibold uppercase tracking-wider">Our Approach</span>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#013220] mb-4 mt-2">Six Pillars of Climate Action</h2>
            <div className="w-20 h-1 bg-[#E2844A] mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Interconnected strategies designed to create lasting change in Kenya's most vulnerable ecosystems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {focusAreas.map((area, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className={`${area.bgIcon} w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <area.icon className={`w-7 h-7 ${area.color}`} />
                </div>
                <h3 className={`font-['Playfair_Display'] text-2xl font-bold ${area.color} mb-3`}>{area.title}</h3>
                <p className="text-gray-600 leading-relaxed">{area.description}</p>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a href="#" className={`${area.color} text-sm font-medium inline-flex items-center gap-1`}>
                    Learn more <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <span className="text-[#E2844A] text-sm font-semibold uppercase tracking-wider">Our Impact</span>
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#013220] mb-3 mt-2">Featured Projects</h2>
              <p className="text-lg text-gray-600">Making a difference across Northern Kenya</p>
            </div>
            <button className="group text-[#013220] font-semibold flex items-center gap-2 hover:gap-3 transition-all duration-300 border-b-2 border-transparent hover:border-[#E2844A] pb-1">
              View All Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-40`}></div>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-[#013220] text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm z-10">
                    {project.tag}
                  </span>
                  <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
                    <project.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#013220] mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex items-center justify-between text-gray-500 text-sm pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" />
                      <span>{project.metric}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Numbers Section */}
      <section className="py-20 bg-[#013220] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, #F9F7F2 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-white mb-3">Measurable Impact</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">Together with partners and communities, we're creating lasting change.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "12,500+", label: "Trees Planted", icon: Trees },
              { value: "3,200+", label: "Hectares Restored", icon: Leaf },
              { value: "48", label: "Communities", icon: Users },
              { value: "15", label: "Sand Dams Built", icon: Droplet }
            ].map((item, idx) => (
              <div key={idx} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 mb-4 group-hover:bg-[#E2844A] transition-colors duration-300">
                  <item.icon className="w-6 h-6 text-[#E2844A] group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-white mb-1">{item.value}</div>
                <div className="text-gray-300 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved CTA */}
      <section className="py-24 bg-[#F9F7F2]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Volunteer Card */}
            <div className="group bg-white p-8 md:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-[#E2844A]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-7 h-7 text-[#E2844A]" />
              </div>
              <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-[#013220] mb-3">Volunteer With Us</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Join our network of passionate climate advocates. Whether you're a scientist, educator, or community organizer — there's a role for you.
              </p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E2844A]"></div>
                  Field research opportunities
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E2844A]"></div>
                  Community training programs
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E2844A]"></div>
                  Remote advocacy roles
                </li>
              </ul>
              <button className="group w-full bg-[#013220] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#012018] transition-all duration-300 text-base inline-flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                Register as Volunteer <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Donate Card */}
            <div className="group bg-[#013220] p-8 md:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7 text-[#E2844A]" />
              </div>
              <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-white mb-3">Fund Climate Action</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Your donation directly funds tree planting, water conservation, and community education programs in Kenya's most climate-vulnerable regions.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-white/10 rounded-full text-white text-sm cursor-pointer hover:bg-[#E2844A] transition-colors">$25</span>
                <span className="px-3 py-1 bg-white/10 rounded-full text-white text-sm cursor-pointer hover:bg-[#E2844A] transition-colors">$50</span>
                <span className="px-3 py-1 bg-[#E2844A] rounded-full text-white text-sm cursor-pointer">$100</span>
                <span className="px-3 py-1 bg-white/10 rounded-full text-white text-sm cursor-pointer hover:bg-[#E2844A] transition-colors">$250</span>
              </div>
              <button className="group w-full bg-white text-[#013220] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 text-base inline-flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                Donate Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;