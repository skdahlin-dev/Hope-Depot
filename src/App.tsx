import { useState } from 'react'
import './App.css'
import {
  Heart,
  Users,
  Home,
  Hammer,
  Star,
  ArrowRight,
  BookOpen,
  Leaf,
  HandHeart,
  ChevronDown,
  ChevronUp,
  Plus,
  MapPin,
  Calendar,
  Trophy,
  Menu,
  X,
} from 'lucide-react'

interface Hope {
  id: number
  title: string
  description: string
  category: string
  author: string
  votes: number
  date: string
}

interface Project {
  title: string
  description: string
  image: string
  fallback: string
  category: string
  progress: number
}

const INITIAL_HOPES: Hope[] = [
  {
    id: 1,
    title: 'Community Garden Expansion',
    description: 'Help us expand the local community garden to serve 200 more families with fresh produce.',
    category: 'Community',
    author: 'Maria G.',
    votes: 142,
    date: '2026-02-28',
  },
  {
    id: 2,
    title: 'Youth STEM Workshop',
    description: 'Provide hands-on science and technology workshops for underserved youth in our neighborhood.',
    category: 'Education',
    author: 'James T.',
    votes: 98,
    date: '2026-03-01',
  },
  {
    id: 3,
    title: 'Habitat Build Day',
    description: 'Join our next build day to help construct affordable housing for families in need.',
    category: 'Housing',
    author: 'Sarah K.',
    votes: 215,
    date: '2026-02-25',
  },
  {
    id: 4,
    title: 'Tool Library Launch',
    description: 'Create a free community tool library so everyone can access the tools they need for home repairs.',
    category: 'Tools',
    author: 'David R.',
    votes: 176,
    date: '2026-03-03',
  },
  {
    id: 5,
    title: 'Green Energy Initiative',
    description: 'Install solar panels on community centers to reduce costs and promote clean energy.',
    category: 'Sustainability',
    author: 'Lisa M.',
    votes: 89,
    date: '2026-03-04',
  },
]

const PROJECTS: Project[] = [
  {
    title: 'Volunteer Build Program',
    description: 'Our flagship program partners with local organizations to build and repair homes for families in need.',
    image: '/images/volunteer-build.jpg',
    fallback: 'https://placehold.co/800x500/png',
    category: 'Housing',
    progress: 78,
  },
  {
    title: 'Community Gardens',
    description: 'Growing hope from the ground up — our gardens provide fresh food and green spaces for neighborhoods.',
    image: '/images/community-garden.jpg',
    fallback: 'https://placehold.co/800x500/png',
    category: 'Sustainability',
    progress: 62,
  },
  {
    title: 'Youth Education Hub',
    description: 'Empowering the next generation with hands-on learning, mentorship, and career development.',
    image: '/images/kids-education.jpg',
    fallback: 'https://placehold.co/800x500/png',
    category: 'Education',
    progress: 45,
  },
]

const STATS = [
  { label: 'Homes Built', value: '2,450+', icon: Home },
  { label: 'Volunteers', value: '15,000+', icon: Users },
  { label: 'Communities Served', value: '320+', icon: MapPin },
  { label: 'Hours Given', value: '500K+', icon: Calendar },
]

const CATEGORIES = ['All', 'Community', 'Education', 'Housing', 'Tools', 'Sustainability']

function getCategoryIcon(category: string) {
  switch (category) {
    case 'Community':
      return <Users className="w-4 h-4" />
    case 'Education':
      return <BookOpen className="w-4 h-4" />
    case 'Housing':
      return <Home className="w-4 h-4" />
    case 'Tools':
      return <Hammer className="w-4 h-4" />
    case 'Sustainability':
      return <Leaf className="w-4 h-4" />
    default:
      return <Star className="w-4 h-4" />
  }
}

function getCategoryColor(category: string) {
  switch (category) {
    case 'Community':
      return 'bg-blue-100 text-blue-800'
    case 'Education':
      return 'bg-purple-100 text-purple-800'
    case 'Housing':
      return 'bg-orange-100 text-orange-800'
    case 'Tools':
      return 'bg-gray-100 text-gray-800'
    case 'Sustainability':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-orange-100 text-orange-800'
  }
}

function App() {
  const [hopes, setHopes] = useState<Hope[]>(INITIAL_HOPES)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newHope, setNewHope] = useState({ title: '', description: '', category: 'Community', author: '' })
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const filteredHopes =
    selectedCategory === 'All' ? hopes : hopes.filter((h) => h.category === selectedCategory)

  const handleVote = (id: number) => {
    setHopes((prev) => prev.map((h) => (h.id === id ? { ...h, votes: h.votes + 1 } : h)))
  }

  const handleAddHope = () => {
    if (!newHope.title || !newHope.description || !newHope.author) return
    const hope: Hope = {
      id: Date.now(),
      title: newHope.title,
      description: newHope.description,
      category: newHope.category,
      author: newHope.author,
      votes: 0,
      date: new Date().toISOString().split('T')[0],
    }
    setHopes((prev) => [hope, ...prev])
    setNewHope({ title: '', description: '', category: 'Community', author: '' })
    setShowAddForm(false)
  }

  const faqs = [
    {
      q: 'What is Hope-Depot?',
      a: 'Hope-Depot is a community-driven platform where people share hopes, wishes, and projects that make our neighborhoods better. Inspired by the spirit of building and community service.',
    },
    {
      q: 'How can I contribute?',
      a: 'You can submit your own hopes, vote on existing ones, volunteer for projects, or donate resources. Every action counts!',
    },
    {
      q: 'Are these projects real?',
      a: 'Yes! Projects featured on Hope-Depot are real community initiatives led by local organizations and volunteers.',
    },
    {
      q: 'How are hopes selected for projects?',
      a: 'Hopes with the most community votes and feasibility are reviewed by our board and turned into actionable projects.',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-orange-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Home className="w-8 h-8" />
              <span className="text-2xl font-bold tracking-tight">Hope-Depot</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#projects" className="hover:text-orange-200 transition-colors font-medium">
                Projects
              </a>
              <a href="#hope-board" className="hover:text-orange-200 transition-colors font-medium">
                Hope Board
              </a>
              <a href="#impact" className="hover:text-orange-200 transition-colors font-medium">
                Our Impact
              </a>
              <a href="#faq" className="hover:text-orange-200 transition-colors font-medium">
                FAQ
              </a>
              <button
                onClick={() => {
                  setShowAddForm(true)
                  document.getElementById('hope-board')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
              >
                Share a Hope
              </button>
            </div>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-3">
              <a href="#projects" className="hover:text-orange-200 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Projects
              </a>
              <a href="#hope-board" className="hover:text-orange-200 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Hope Board
              </a>
              <a href="#impact" className="hover:text-orange-200 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Our Impact
              </a>
              <a href="#faq" className="hover:text-orange-200 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
              <button
                onClick={() => {
                  setShowAddForm(true)
                  setMobileMenuOpen(false)
                  setTimeout(() => document.getElementById('hope-board')?.scrollIntoView({ behavior: 'smooth' }), 100)
                }}
                className="bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold w-fit"
              >
                Share a Hope
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-community.jpg"
            alt="Community volunteers working together"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/1200x600/png'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 via-orange-800/70 to-orange-700/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Building Hope,
              <br />
              <span className="text-orange-300">One Community at a Time</span>
            </h1>
            <p className="text-lg md:text-xl text-orange-100 mb-8 leading-relaxed">
              Hope-Depot is where dreams meet action. Share your hopes for a better community, vote on the ones that
              matter most, and watch them come to life through the power of volunteering.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#hope-board"
                className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-50 transition-colors shadow-lg"
              >
                Explore Hopes <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="impact" className="bg-orange-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Impact</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Together, we are making a difference. Here is what Hope-Depot has accomplished so far.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-shadow"
              >
                <stat.icon className="w-10 h-10 text-orange-500 mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These community-driven projects started as hopes and are now changing lives.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-gray-100"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = project.fallback
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(project.category)}`}>
                      {getCategoryIcon(project.category)}
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-gray-500">Progress</span>
                    <span className="font-semibold text-orange-600">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-orange-500 h-2.5 rounded-full transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hope Board Section */}
      <section id="hope-board" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <HandHeart className="inline-block w-10 h-10 text-orange-500 mr-2 -mt-1" />
              Community Hope Board
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Share your hopes, vote for the ones you believe in, and help turn dreams into reality.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-orange-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-orange-50 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Add Hope Button */}
          <div className="text-center mb-8">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-700 transition-colors shadow-md"
            >
              <Plus className="w-5 h-5" />
              Share Your Hope
            </button>
          </div>

          {/* Add Hope Form */}
          {showAddForm && (
            <div className="max-w-lg mx-auto mb-10 bg-white rounded-2xl p-6 shadow-lg border border-orange-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4">What is your hope?</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  value={newHope.author}
                  onChange={(e) => setNewHope({ ...newHope, author: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Title of your hope"
                  value={newHope.title}
                  onChange={(e) => setNewHope({ ...newHope, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <textarea
                  placeholder="Describe your hope in detail..."
                  value={newHope.description}
                  onChange={(e) => setNewHope({ ...newHope, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                />
                <select
                  value={newHope.category}
                  onChange={(e) => setNewHope({ ...newHope, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <div className="flex gap-3">
                  <button
                    onClick={handleAddHope}
                    className="flex-1 bg-orange-600 text-white py-3 rounded-xl font-semibold hover:bg-orange-700 transition-colors"
                  >
                    Submit Hope
                  </button>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="px-6 py-3 rounded-xl font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Hope Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHopes
              .sort((a, b) => b.votes - a.votes)
              .map((hope) => (
                <div
                  key={hope.id}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-200 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(hope.category)}`}
                    >
                      {getCategoryIcon(hope.category)}
                      {hope.category}
                    </span>
                    <span className="text-xs text-gray-400">{hope.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{hope.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{hope.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-sm text-gray-500">by {hope.author}</span>
                    <button
                      onClick={() => handleVote(hope.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-orange-600 hover:bg-orange-50 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      {hope.votes}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hands-together.jpg"
            alt="People putting hands together in unity"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/1200x400/png'
            }}
          />
          <div className="absolute inset-0 bg-orange-600/85" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Trophy className="w-14 h-14 text-orange-200 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Make a Difference?</h2>
          <p className="text-lg text-orange-100 mb-8 max-w-xl mx-auto">
            Every hope shared is a step closer to a better community. Join thousands of volunteers and dreamers at
            Hope-Depot.
          </p>
          <button
            onClick={() => {
              setShowAddForm(true)
              document.getElementById('hope-board')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-50 transition-colors shadow-lg"
          >
            Share Your Hope <Heart className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.q}</span>
                  {expandedFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === i && (
                  <div className="px-5 pb-5 text-gray-600 leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Home className="w-6 h-6 text-orange-500" />
                <span className="text-xl font-bold">Hope-Depot</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Building hope, one community at a time. Inspired by the spirit of service and the power of people
                working together.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-orange-400">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#projects" className="hover:text-white transition-colors">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#hope-board" className="hover:text-white transition-colors">
                    Hope Board
                  </a>
                </li>
                <li>
                  <a href="#impact" className="hover:text-white transition-colors">
                    Our Impact
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-orange-400">Get Involved</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="https://github.com/skdahlin-dev/Hope-Depot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <a href="#hope-board" className="hover:text-white transition-colors">
                    Submit a Hope
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-white transition-colors">
                    Volunteer
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-10 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Hope-Depot. Built with love for the community.</p>
            <p className="mt-1">
              Inspired by{' '}
              <a
                href="https://github.com/homedepot"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 transition-colors"
              >
                The Home Depot Open Source
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
