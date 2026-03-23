import { useState, useEffect, useRef } from 'react'
import './App.css'
import { 
  Menu, X, ArrowRight, Mail, Instagram, Twitter, Linkedin, 
  Palette, Monitor,
  Sparkles, Send, ChevronDown, ExternalLink, Heart,
  FileImage, Box, Printer, Layout
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'

// Portfolio data with new categories
const portfolioItems = [
  // Posters & Flyers
  {
    id: 1,
    title: 'Summer Music Fest',
    category: 'Posters & Flyers',
    image: '/portfolio-1.jpg',
    description: 'Vibrant event poster for an outdoor summer music festival featuring bold typography and energetic colors.'
  },
  {
    id: 2,
    title: 'Grand Opening',
    category: 'Posters & Flyers',
    image: '/poster-flyer-1.jpg',
    description: 'Eye-catching grand opening flyer for a new boutique retail store with modern design elements.'
  },
  {
    id: 3,
    title: 'Art Exhibition',
    category: 'Posters & Flyers',
    image: '/poster-flyer-2.jpg',
    description: 'Elegant gallery poster for a contemporary art exhibition with minimalist aesthetics.'
  },
  // Brochures
  {
    id: 4,
    title: 'Travel Guide',
    category: 'Brochures',
    image: '/brochure-1.jpg',
    description: 'Tri-fold travel brochure showcasing exotic destinations with stunning photography and clean layouts.'
  },
  {
    id: 5,
    title: 'Corporate Profile',
    category: 'Brochures',
    image: '/brochure-2.jpg',
    description: 'Professional company brochure highlighting services, team, and company values.'
  },
  {
    id: 6,
    title: 'Product Catalog',
    category: 'Brochures',
    image: '/brochure-3.jpg',
    description: 'Comprehensive product catalog with organized layouts and detailed specifications.'
  },
  // 2D & 3D
  {
    id: 7,
    title: 'Product Visualization',
    category: '2D & 3D',
    image: '/3d-1.jpg',
    description: 'Photorealistic 3D product rendering for a premium headphone line with studio lighting.'
  },
  {
    id: 8,
    title: 'Character Design',
    category: '2D & 3D',
    image: '/3d-2.jpg',
    description: 'Original 2D character illustration for an animated series with vibrant color palette.'
  },
  {
    id: 9,
    title: 'Architectural Render',
    category: '2D & 3D',
    image: '/3d-3.jpg',
    description: '3D architectural visualization of a modern residential building with realistic materials.'
  },
  // Print Work - Banners
  {
    id: 10,
    title: 'Trade Show Banner',
    category: 'Banners',
    image: '/banner-1.jpg',
    description: 'Large format retractable banner for tech conference with bold graphics and clear messaging.'
  },
  {
    id: 11,
    title: 'Storefront Banner',
    category: 'Banners',
    image: '/banner-2.jpg',
    description: 'Vinyl banner design for retail store promotion with high-contrast visuals.'
  },
  // Print Work - Stickers
  {
    id: 12,
    title: 'Brand Sticker Pack',
    category: 'Stickers',
    image: '/sticker-1.jpg',
    description: 'Collection of die-cut stickers featuring brand mascots and logo variations.'
  },
  {
    id: 13,
    title: 'Laptop Stickers',
    category: 'Stickers',
    image: '/sticker-2.jpg',
    description: 'Trendy sticker designs for tech enthusiasts with motivational quotes and icons.'
  },
  // Print Work - Window Graphics
  {
    id: 14,
    title: 'Store Window Display',
    category: 'Window Graphics',
    image: '/window-1.jpg',
    description: 'Full window graphic installation for seasonal retail promotion with eye-catching visuals.'
  },
  {
    id: 15,
    title: 'Office Frosted Film',
    category: 'Window Graphics',
    image: '/window-2.jpg',
    description: 'Elegant frosted window film design with company logo and geometric patterns.'
  },
]

const categories = [
  'All',
  'Posters & Flyers',
  'Brochures',
  '2D & 3D',
  'Banners',
  'Stickers',
  'Window Graphics'
]

const services = [
  {
    icon: FileImage,
    title: 'Posters & Flyers',
    description: 'Eye-catching event posters and promotional flyers that grab attention and drive engagement.'
  },
  {
    icon: Layout,
    title: 'Brochures',
    description: 'Professional brochures and catalogs that effectively communicate your message and offerings.'
  },
  {
    icon: Box,
    title: '2D & 3D Design',
    description: 'Stunning 2D illustrations and photorealistic 3D visualizations for products and concepts.'
  },
  {
    icon: Printer,
    title: 'Print Work',
    description: 'Complete print solutions including banners, stickers, window graphics, and large format printing.'
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Complete brand systems including logos, color palettes, typography, and brand guidelines.'
  },
  {
    icon: Monitor,
    title: 'Web & Digital',
    description: 'Responsive websites and digital assets that combine beautiful aesthetics with functionality.'
  },
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [selectedProject, setSelectedProject] = useState<typeof portfolioItems[0] | null>(null)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const [activeCategory, setActiveCategory] = useState('All')
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id))
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  const isVisible = (id: string) => visibleSections.has(id)

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory)

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-background/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}>
        <div className="section-padding py-4 flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tight">
            ALEX<span className="text-purple-400">.</span>DESIGN
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Work', 'About', 'Services', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm text-white/70 hover:text-white transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-purple-400 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-white text-black hover:bg-purple-400 rounded-full px-6"
            >
              Let's Talk
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-white/5 animate-fade-in">
            <div className="section-padding py-6 flex flex-col gap-4">
              {['Work', 'About', 'Services', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-lg text-white/70 hover:text-white transition-colors text-left"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        id="hero" 
        className="relative min-h-screen flex items-center justify-center overflow-hidden grid-pattern"
      >
        {/* Background gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/15 rounded-full blur-[100px] animate-pulse-glow delay-500" />
        
        <div className="relative z-10 section-padding text-center max-w-5xl mx-auto pt-20">
          <div className={`transition-all duration-1000 ${isVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-sm text-white/70">Available for new projects</span>
            </div>
            
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium leading-tight mb-6">
              Print Design
              <br />
              <span className="gradient-text">Specialist</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
              I'm Alex, a graphic designer specializing in posters, brochures, 
              2D/3D graphics, and all things print. Let's bring your vision to life.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => scrollToSection('work')}
                className="btn-primary flex items-center gap-2"
              >
                View My Work
                <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="btn-outline"
              >
                Get in Touch
              </button>
            </div>
          </div>

          <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-500 ${isVisible('hero') ? 'opacity-100' : 'opacity-0'}`}>
            <ChevronDown size={24} className="text-white/30 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Work/Portfolio Section */}
      <section id="work" className="py-24 md:py-32 relative">
        <div className="section-padding">
          <div className={`max-w-3xl mb-12 transition-all duration-700 ${isVisible('work') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-purple-400 text-sm font-medium tracking-wider uppercase mb-4 block">Portfolio</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium mb-6">
              Selected Works
            </h2>
            <p className="text-white/60 text-lg">
              A curated collection of print design projects spanning posters, brochures, 
              2D/3D graphics, banners, stickers, and window graphics.
            </p>
          </div>

          {/* Category Filter */}
          <div className={`flex flex-wrap gap-3 mb-10 transition-all duration-700 delay-100 ${isVisible('work') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-white text-black'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`group cursor-pointer transition-all duration-500 ${
                  isVisible('work') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
                onClick={() => setSelectedProject(item)}
              >
                <div className="img-zoom rounded-2xl overflow-hidden bg-secondary aspect-[4/5] relative">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-purple-400 text-xs uppercase tracking-wider">{item.category}</span>
                    <h3 className="text-lg font-medium mt-1">{item.title}</h3>
                  </div>
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-900/10 to-transparent" />
        
        <div className="section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={`transition-all duration-700 ${isVisible('about') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                  <img 
                    src="/about-image.jpg" 
                    alt="Alex - Graphic Designer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-purple-600/30 rounded-full blur-[80px]" />
                <div className="absolute -top-6 -left-6 glass rounded-2xl p-6">
                  <div className="text-4xl font-bold gradient-text">8+</div>
                  <div className="text-white/60 text-sm">Years Experience</div>
                </div>
              </div>
            </div>

            <div className={`transition-all duration-700 delay-200 ${isVisible('about') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <span className="text-purple-400 text-sm font-medium tracking-wider uppercase mb-4 block">About Me</span>
              <h2 className="font-display text-4xl md:text-5xl font-medium mb-6">
                Designing with
                <span className="gradient-text"> Purpose</span>
              </h2>
              <div className="space-y-4 text-white/70 leading-relaxed">
                <p>
                  I'm Alex Morgan, a print-focused graphic designer based in New York City. 
                  With over 8 years of experience, I specialize in creating stunning print materials 
                  that make a lasting impression—from eye-catching posters and flyers to professional 
                  brochures, 3D visualizations, and large-format graphics.
                </p>
                <p>
                  My expertise spans the entire print design spectrum: posters, flyers, brochures, 
                  catalogs, 2D illustrations, 3D product renders, banners, stickers, and window graphics. 
                  I understand the technical requirements of print production and ensure every design 
                  translates perfectly from screen to paper.
                </p>
                <p>
                  Whether you need a single promotional piece or a complete print campaign, 
                  I bring creativity, precision, and attention to detail to every project.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-8 mt-10">
                <div>
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-white/50 text-sm">Print Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">120+</div>
                  <div className="text-white/50 text-sm">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">15</div>
                  <div className="text-white/50 text-sm">Awards Won</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 relative">
        <div className="section-padding">
          <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible('services') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-purple-400 text-sm font-medium tracking-wider uppercase mb-4 block">Services</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium mb-6">
              What I Do
            </h2>
            <p className="text-white/60 text-lg">
              From concept to print-ready files, I offer comprehensive design services 
              tailored to your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`group glass rounded-2xl p-8 hover-lift transition-all duration-700 ${
                  isVisible('services') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                  <service.icon size={28} className="text-purple-400" />
                </div>
                <h3 className="text-xl font-medium mb-3">{service.title}</h3>
                <p className="text-white/60 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-transparent" />
        
        <div className="section-padding relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className={`text-center mb-16 transition-all duration-700 ${isVisible('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <span className="text-purple-400 text-sm font-medium tracking-wider uppercase mb-4 block">Contact</span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium mb-6">
                Let's Create Together
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Have a print project in mind? I'd love to hear about it. 
                Let's discuss how we can bring your vision to life.
              </p>
            </div>

            <div className={`grid md:grid-cols-2 gap-12 transition-all duration-700 delay-200 ${isVisible('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Contact Info */}
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={22} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <a href="mailto:hello@alexdesign.com" className="text-white/60 hover:text-white transition-colors">
                      hello@alexdesign.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                    <Instagram size={22} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Instagram</h3>
                    <a href="#" className="text-white/60 hover:text-white transition-colors">
                      @alex.printdesign
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                    <Twitter size={22} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Twitter</h3>
                    <a href="#" className="text-white/60 hover:text-white transition-colors">
                      @alexdesign
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                    <Linkedin size={22} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">LinkedIn</h3>
                    <a href="#" className="text-white/60 hover:text-white transition-colors">
                      linkedin.com/in/alexdesign
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Name</label>
                  <input 
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-purple-400 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Email</label>
                  <input 
                    type="email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-purple-400 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Project Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400 transition-colors">
                    <option value="" className="bg-background">Select a service</option>
                    <option value="posters" className="bg-background">Posters & Flyers</option>
                    <option value="brochures" className="bg-background">Brochures</option>
                    <option value="2d3d" className="bg-background">2D & 3D Design</option>
                    <option value="print" className="bg-background">Print Work (Banners, Stickers, etc.)</option>
                    <option value="other" className="bg-background">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-purple-400 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <Button className="w-full bg-white text-black hover:bg-purple-400 rounded-xl py-6 font-medium flex items-center justify-center gap-2 transition-all">
                  Send Message
                  <Send size={18} />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="section-padding">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-xl font-bold tracking-tight">
              ALEX<span className="text-purple-400">.</span>DESIGN
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/50 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>

            <div className="flex items-center gap-2 text-white/50 text-sm">
              <span>Made with</span>
              <Heart size={14} className="text-purple-400 fill-purple-400" />
              <span>© 2024</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-3xl bg-card border-white/10">
          {selectedProject && (
            <>
              <div className="aspect-video rounded-xl overflow-hidden mb-6">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <DialogHeader>
                <span className="text-purple-400 text-sm">{selectedProject.category}</span>
                <DialogTitle className="text-2xl font-display">{selectedProject.title}</DialogTitle>
                <DialogDescription className="text-white/60 text-base leading-relaxed">
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
