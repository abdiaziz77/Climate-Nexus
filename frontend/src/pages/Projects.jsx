// Projects.jsx
import React, { useState } from 'react';
import {
  Trees,
  Droplets,
  BookOpen,
  MapPin,
  Calendar,
  Users,
  Leaf,
  Shield,
  Wind,
  PawPrint,
  TrendingUp,
  CheckCircle,
  Clock,
  PlayCircle,
  ArrowRight,
  Search,
  Filter,
  ChevronDown
} from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const projects = [
    {
      id: 1,
      title: "Garissa Reforestation Initiative",
      category: "Tree Planting",
      status: "active",
      statusColor: "bg-green-500",
      statusText: "Active",
      location: "Garissa",
      year: "2022",
      description: "Planting 50,000 indigenous trees across degraded rangelands to restore biodiversity and prevent desertification in Garissa County.",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop",
      metrics: {
        trees: "12,500",
        land: "450 ha",
        communities: "8"
      },
      icon: Trees,
      color: "from-[#013220] to-[#013220]/80",
      bgColor: "bg-[#013220]"
    },
    {
      id: 2,
      title: "Wajir Water Harvesting",
      category: "Water Conservation",
      status: "active",
      statusColor: "bg-green-500",
      statusText: "Active",
      location: "Wajir",
      year: "2023",
      description: "Constructing 15 sand dams and 8 water pans to secure water access for 12 pastoral communities in Wajir County.",
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&h=500&fit=crop",
      metrics: {
        dams: "15",
        waterPans: "8",
        communities: "12"
      },
      icon: Droplets,
      color: "from-[#2C7A7A] to-[#2C7A7A]/80",
      bgColor: "bg-[#2C7A7A]"
    },
    {
      id: 3,
      title: "Pastoralist Climate Education",
      category: "Community Education",
      status: "active",
      statusColor: "bg-green-500",
      statusText: "Active",
      location: "Isiolo",
      year: "2023",
      description: "Training 500 pastoralists in climate-smart livestock management, early warning systems, and drought preparedness strategies.",
      image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&h=500&fit=crop",
      metrics: {
        trained: "500",
        communities: "15",
        workshops: "24"
      },
      icon: BookOpen,
      color: "from-[#E2844A] to-[#E2844A]/80",
      bgColor: "bg-[#E2844A]"
    },
    {
      id: 4,
      title: "Marsabit Sustainable Grazing",
      category: "Sustainable Grazing",
      status: "active",
      statusColor: "bg-green-500",
      statusText: "Active",
      location: "Marsabit",
      year: "2024",
      description: "Implementing rotational grazing systems and establishing community conservancies to prevent overgrazing and land degradation.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop",
      metrics: {
        trees: "2,000",
        land: "1,200 ha",
        communities: "10"
      },
      icon: Wind,
      color: "from-[#8B5A2B] to-[#8B5A2B]/80",
      bgColor: "bg-[#8B5A2B]"
    },
    {
      id: 5,
      title: "Turkana Biodiversity Conservation",
      category: "Biodiversity",
      status: "planning",
      statusColor: "bg-yellow-500",
      statusText: "Planning",
      location: "Turkana",
      year: "2025",
      description: "Protecting critical wildlife corridors and restoring native vegetation in Turkana County to maintain ecosystem balance and support local livelihoods.",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&h=500&fit=crop",
      metrics: {
        trees: "5,000",
        land: "2,500 ha",
        communities: "12"
      },
      icon: Shield,
      color: "from-[#D2B48C] to-[#D2B48C]/80",
      bgColor: "bg-[#D2B48C]"
    },
    {
      id: 6,
      title: "Northern Kenya Climate Adaptation",
      category: "Climate Adaptation",
      status: "completed",
      statusColor: "bg-blue-500",
      statusText: "Completed",
      location: "Northern Kenya",
      year: "2023",
      description: "Comprehensive climate adaptation program that equipped 20 communities with drought-resistant crops, early warning systems, and water management techniques.",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=500&fit=crop",
      metrics: {
        trees: "5,000",
        land: "800 ha",
        communities: "20"
      },
      icon: TrendingUp,
      color: "from-[#013220] to-[#013220]/80",
      bgColor: "bg-[#013220]"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects', icon: Leaf },
    { id: 'Tree Planting', name: 'Tree Planting', icon: Trees },
    { id: 'Water Conservation', name: 'Water Conservation', icon: Droplets },
    { id: 'Community Education', name: 'Community Education', icon: BookOpen },
    { id: 'Sustainable Grazing', name: 'Sustainable Grazing', icon: Wind },
    { id: 'Biodiversity', name: 'Biodiversity', icon: Shield },
    { id: 'Climate Adaptation', name: 'Climate Adaptation', icon: TrendingUp }
  ];

  const statuses = [
    { id: 'all', name: 'All Status', icon: PlayCircle },
    { id: 'active', name: 'Active', icon: PlayCircle },
    { id: 'planning', name: 'Planning', icon: Clock },
    { id: 'completed', name: 'Completed', icon: CheckCircle }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesCategory = activeFilter === 'all' || project.category === activeFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return <PlayCircle className="w-4 h-4" />;
      case 'planning': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      default: return <PlayCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] font-['Inter',sans-serif]">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#013220] via-[#013220] to-[#0a4a32] py-20 md:py-28">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, #F9F7F2 2px, transparent 2px)`,
            backgroundSize: '40px 40px'
          }}>
        </div>
        <div className="relative container mx-auto px-6 text-center">
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our Projects
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            Driving transformative climate action across Kenya's arid and semi-arid regions
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-12 text-[#F9F7F2]" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="currentColor">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.11,148.26,115.22,215,93.42,281.74,71.62,321.39,56.44,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-0 z-20 shadow-sm">
        <div className="container mx-auto px-6">
          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects by title, location or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#E2844A] focus:outline-none focus:ring-2 focus:ring-[#E2844A]/20 transition-all"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat.id
                    ? 'bg-[#013220] text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16">
              <Leaf className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No projects found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                >
                  {/* Image Section */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-40`}></div>
                    <div className="absolute inset-0 bg-black/20"></div>
                    
                    {/* Status Badge */}
                    <div className={`absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-semibold shadow-lg ${project.bgColor}`}>
                      {getStatusIcon(project.status)}
                      <span>{project.statusText}</span>
                    </div>
                    
                    {/* Category Badge */}
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5">
                      <span className="text-[#013220] text-xs font-semibold">{project.category}</span>
                    </div>
                    
                    {/* Icon */}
                    <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
                      <project.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  
                  {/* Content Section */}
                  <div className="p-5">
                    {/* Title */}
                    <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#013220] mb-2 line-clamp-2">
                      {project.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                    
                    {/* Metrics - Like reference image */}
                    <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-gray-50 rounded-xl">
                      {Object.entries(project.metrics).map(([key, value], idx) => (
                        <div key={idx} className="text-center">
                          <div className="font-bold text-[#013220] text-sm md:text-base">{value}</div>
                          <div className="text-gray-500 text-xs capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Location and Year */}
                    <div className="flex items-center justify-between text-gray-500 text-xs pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{project.year}</span>
                      </div>
                    </div>
                    
                    {/* Learn More Link */}
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-[#E2844A] text-sm font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
                        Learn more <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#013220] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, #F9F7F2 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}>
        </div>
        <div className="relative container mx-auto px-6 text-center">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-white mb-4">
            Want to Make a Difference?
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Join us in restoring land, conserving water, and empowering communities across Kenya.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-[#E2844A] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#c96e3a] transition-all">
              Support a Project
            </button>
            <button className="border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-[#013220] transition-all">
              Partner With Us
            </button>
          </div>
        </div>
      </section>

      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Projects;