'use client'

import { useState } from "react"
import { FiSearch, FiMapPin, FiBriefcase, FiGlobe, FiArrowRight, FiChevronLeft, FiChevronRight, FiExternalLink } from "react-icons/fi"

// Job data ported from InterVue-X
const JOBS = [
    {
        id: 'cars24-ds',
        role: 'Data Science & AI Engineer',
        company: 'CARS24',
        location: 'Gurugram, On-site',
        type: 'Full-time',
        tags: ['Data Science', 'AI', 'Machine Learning'],
        logoColor: 'bg-orange-500',
        description: 'Design, build, and productionize machine learning and AI models to power CARS24\'s key use cases.',
        investors: 'SoftBank, DST Global',
        applyLink: "https://careers.cars24.com/"
    },
    {
        id: '1',
        role: 'Operations Intern',
        company: 'GOODERA',
        location: 'Bangalore, On-site',
        type: 'Internship',
        tags: ['Operations', 'Management'],
        logoColor: 'bg-blue-600',
        description: 'Assist in daily operational tasks, coordinate with cross-functional teams, and support project management initiatives.',
        investors: 'Sequoia',
        applyLink: "https://goodera.com/careers"
    },
    {
        id: '2',
        role: 'Social Media Intern',
        company: 'JODO',
        location: 'Bengaluru, On-site',
        type: 'Internship',
        tags: ['Marketing', 'Social Media'],
        logoColor: 'bg-purple-600',
        description: 'Manage social media channels, create engaging content, and track analytics to grow brand presence.',
        investors: 'Tiger Global',
        applyLink: "https://www.jodo.in/careers"
    },
    {
        id: '3',
        role: 'Risk Execution Specialist',
        company: 'CRED',
        location: 'Bengaluru, Onsite',
        type: 'Full-time',
        tags: ['Risk Management', 'Fintech'],
        logoColor: 'bg-neutral-900',
        description: 'Operational risk, process design & governance. Monitor and mitigate risks in payment processing.',
        investors: 'Tiger Global',
        applyLink: "https://careers.cred.club/"
    },
    {
        id: '4',
        role: 'Security Analyst Intern',
        company: 'CLOUDSEK',
        location: 'Bengaluru, On-site',
        type: 'Internship',
        tags: ['Cybersecurity', 'InfoSec'],
        logoColor: 'bg-green-600',
        description: 'Monitor security alerts, conduct vulnerability assessments, and assist in incident response.',
        investors: 'PeakXV',
        applyLink: "https://cloudsek.com/careers/"
    },
    {
        id: '5',
        role: 'Category Executive',
        company: 'INDUSTRYBUYING',
        location: 'New Delhi',
        type: 'Full-time',
        tags: ['E-commerce', 'Sales'],
        logoColor: 'bg-orange-600',
        description: 'Manage product categories, vendor relationships, and inventory planning.',
        investors: 'Sequoia',
        applyLink: "https://www.industrybuying.com/careers/"
    },
    {
        id: '6',
        role: 'Business Analyst',
        company: 'DRIVETRAIN',
        location: 'Remote',
        type: 'Full-time',
        tags: ['SaaS', 'Analytics'],
        logoColor: 'bg-indigo-600',
        description: 'Analyze customer data to drive product adoption and retention strategies.',
        investors: 'Lightspeed',
        applyLink: "https://www.drivetrain.ai/careers"
    },
    {
        id: '7',
        role: 'Product Analyst',
        company: 'FAMAPP',
        location: 'Bangalore, On-site',
        type: 'Full-time',
        tags: ['Product', 'Fintech'],
        logoColor: 'bg-yellow-500',
        description: 'Work with product managers to define requirements and analyze feature performance.',
        investors: 'YC',
        applyLink: "https://fampay.in/careers"
    },
    {
        id: '8',
        role: 'Director - Solutions Consulting',
        company: 'RAZORPAY',
        location: 'Bengaluru, Onsite',
        type: 'Full-time',
        tags: ['Sales Engineering', 'Leadership'],
        logoColor: 'bg-blue-500',
        description: 'Lead solutions consulting for fintech clients. Strategy and technical presales leadership.',
        investors: 'YC, Lightspeed, PeakXV',
        applyLink: "https://razorpay.com/jobs/"
    },
    {
        id: '9',
        role: 'Visual Designer',
        company: 'MAXIM AI',
        location: 'Bangalore',
        type: 'Full-time',
        tags: ['Design', 'UI/UX'],
        logoColor: 'bg-pink-600',
        description: 'Create stunning visuals for marketing and product interfaces.',
        investors: 'Lightspeed',
        applyLink: "https://www.getmaxim.ai/"
    },
    {
        id: 'frontend-maxim',
        role: 'Frontend Software Engineer',
        company: 'MAXIM AI',
        location: 'Bangalore',
        type: 'Full-time',
        tags: ['React', 'Frontend'],
        logoColor: 'bg-pink-600',
        description: 'Build responsive and high-performance user interfaces using React and TypeScript.',
        investors: 'Lightspeed',
        applyLink: "https://www.getmaxim.ai/"
    },
    {
        id: 'systems-data-resolve',
        role: 'Systems Software Engineer',
        company: 'DATA RESOLVE',
        location: 'On-site',
        type: 'Full-time',
        tags: ['Systems', 'C++'],
        logoColor: 'bg-blue-800',
        description: 'Develop low-level system components and security drivers.',
        investors: 'Public',
        applyLink: "https://dataresolve.com/careers/"
    },
    {
        id: '10',
        role: 'Senior Software Engineer',
        company: 'NETFLIX',
        location: 'Los Gatos, CA / Remote',
        type: 'Full-time',
        tags: ['Streaming', 'Backend', 'Java'],
        logoColor: 'bg-red-600',
        description: 'Build and scale high-performance backend systems for content delivery network.',
        investors: 'Public',
        applyLink: "https://jobs.netflix.com/"
    },
    {
        id: '14',
        role: 'Software Engineer, Early Career',
        company: 'GOOGLE',
        location: 'Mountain View / Bangalore',
        type: 'Full-time',
        tags: ['Algorithms', 'Distributed Systems'],
        logoColor: 'bg-blue-500',
        description: 'Solve complex problems in search, cloud, and AI. Strong algorithmic foundations required.',
        investors: 'Public',
        applyLink: "https://careers.google.com/"
    },
    {
        id: '15',
        role: 'Front End Engineer',
        company: 'META',
        location: 'Menlo Park / Remote',
        type: 'Full-time',
        tags: ['React', 'UI/UX'],
        logoColor: 'bg-blue-600',
        description: 'Build intuitive and responsive user interfaces for billions of users.',
        investors: 'Public',
        applyLink: "https://www.metacareers.com/"
    },
    {
        id: '16',
        role: 'Autopilot Software Intern',
        company: 'TESLA',
        location: 'Palo Alto, CA',
        type: 'Internship',
        tags: ['AI', 'C++', 'Robotics'],
        logoColor: 'bg-red-700',
        description: 'Contribute to the development of autonomous driving software.',
        investors: 'Public',
        applyLink: "https://www.tesla.com/careers"
    },
    {
        id: '17',
        role: 'Cloud Solution Architect',
        company: 'MICROSOFT',
        location: 'Redmond / Bangalore',
        type: 'Full-time',
        tags: ['Azure', 'Cloud', 'Architecture'],
        logoColor: 'bg-blue-400',
        description: 'Design scalable and secure cloud solutions on Azure. Advise enterprise customers.',
        investors: 'Public',
        applyLink: "https://careers.microsoft.com/"
    },
    {
        id: '18',
        role: 'Software Development Engineer',
        company: 'AMAZON',
        location: 'Seattle / Hyderabad',
        type: 'Full-time',
        tags: ['AWS', 'E-commerce'],
        logoColor: 'bg-yellow-600',
        description: 'Design and build distributed systems for AWS or Amazon retail.',
        investors: 'Public',
        applyLink: "https://www.amazon.jobs/"
    },
]

const ITEMS_PER_PAGE = 9
const FILTER_CHIPS = ['All', 'Public', 'Sequoia', 'Tiger Global', 'Lightspeed', 'PeakXV', 'YC']

export default function JobPortalComponents() {
    const [searchTerm, setSearchTerm] = useState('')
    const [filterType, setFilterType] = useState('All')
    const [activeChip, setActiveChip] = useState('All')
    const [currentPage, setCurrentPage] = useState(1)

    const filteredJobs = JOBS.filter(job => {
        const matchesSearch =
            job.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.location.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesType = filterType === 'All' || (filterType === 'Internships' && job.type === 'Internship')
        const matchesChip = activeChip === 'All' ||
            (job.investors && job.investors.includes(activeChip)) ||
            (activeChip === 'Public' && job.investors === 'Public')
        return matchesSearch && matchesType && matchesChip
    })

    const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE)
    const currentJobs = filteredJobs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page)
        }
    }

    const handleSearch = (e) => {
        e.preventDefault()
        setCurrentPage(1)
    }

    return (
        <section className="space-y-6">
            {/* Hero Header */}
            <div className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 rounded-2xl p-6 md:p-8">
                <h2 className="font-syne font-bold text-white text-xl md:text-2xl mb-1">
                    Jobs at Top Companies & Startups
                </h2>
                <p className="text-neutral-400 font-sora text-sm mb-5">
                    Explore jobs at rising startups and global tech giants. Practice with role-specific AI interviews.
                </p>

                {/* Search + Filters */}
                <div className="flex flex-col md:flex-row gap-3 mb-4">
                    <div className="relative">
                        <select
                            className="appearance-none bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3 pr-10 text-white font-sora text-sm outline-none focus:border-[#FF885B]/50 w-full md:w-40"
                            value={filterType}
                            onChange={(e) => { setFilterType(e.target.value); setCurrentPage(1) }}
                        >
                            <option value="All" className="text-neutral-900">All Jobs</option>
                            <option value="Internships" className="text-neutral-900">Internships</option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                            <FiBriefcase className="size-4" />
                        </div>
                    </div>

                    <form onSubmit={handleSearch} className="flex-1 relative">
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 px-5 py-3 focus-within:border-[#FF885B]/50 transition-all">
                            <FiSearch className="size-5 text-neutral-400 shrink-0" />
                            <input
                                type="text"
                                placeholder="Search jobs by role, company, location..."
                                className="flex-1 bg-transparent outline-none text-white font-sora text-sm placeholder:text-neutral-500"
                                value={searchTerm}
                                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1) }}
                            />
                            <button
                                type="submit"
                                className="px-5 py-2 bg-[#FF885B] text-white rounded-lg text-xs font-sora font-semibold hover:bg-[#FF6B3D] transition-colors"
                            >
                                Search
                            </button>
                        </div>
                    </form>
                </div>

                {/* Filter Chips */}
                <div className="flex flex-wrap gap-2">
                    {FILTER_CHIPS.map(chip => (
                        <button
                            key={chip}
                            onClick={() => { setActiveChip(chip); setCurrentPage(1) }}
                            className={`px-4 py-1.5 rounded-full text-xs font-sora font-medium border transition-all ${activeChip === chip
                                    ? 'bg-[#FF885B]/20 border-[#FF885B]/40 text-[#FF885B]'
                                    : 'bg-white/5 border-white/10 text-neutral-300 hover:border-[#FF885B]/30 hover:text-[#FF885B]'
                                }`}
                        >
                            {chip}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results count */}
            {filteredJobs.length > 0 && (
                <p className="text-xs font-sora text-neutral-400 px-1">
                    Showing {currentJobs.length} of {filteredJobs.length} jobs
                    {searchTerm && <> for <span className="text-[#FF885B] font-medium">&quot;{searchTerm}&quot;</span></>}
                </p>
            )}

            {/* Job Grid */}
            {filteredJobs.length === 0 ? (
                <div className="text-center py-20">
                    <FiSearch className="size-14 mx-auto mb-4 text-neutral-300 opacity-30" />
                    <h3 className="text-lg font-syne font-medium text-neutral-600">No jobs found</h3>
                    <p className="text-sm text-neutral-400 font-sora mt-1">Try adjusting your search or filters.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {currentJobs.map((job) => (
                        <div
                            key={job.id}
                            className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col group"
                        >
                            {/* Top: Role + Company Logo */}
                            <div className="flex items-start justify-between mb-3">
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-syne font-semibold text-lg text-neutral-900 leading-tight group-hover:text-[#FF885B] transition-colors">
                                        {job.role}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-sm font-sora font-semibold text-neutral-600 uppercase tracking-wide">
                                            {job.company}
                                        </span>
                                        {job.type === 'Internship' && (
                                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-sora font-bold rounded-full">
                                                INTERN
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className={`w-10 h-10 rounded-lg ${job.logoColor} flex items-center justify-center text-white font-bebas text-lg shrink-0`}>
                                    {job.company[0]}
                                </div>
                            </div>

                            {/* Location */}
                            <div className="flex items-center gap-1.5 text-neutral-400 text-xs font-sora mb-3">
                                <FiMapPin className="size-3.5" /> {job.location}
                            </div>

                            {/* Investors badge */}
                            {job.investors && job.investors !== 'Public' && (
                                <div className="text-[10px] text-neutral-400 font-sora mb-3 bg-neutral-50 px-2.5 py-1 rounded-full inline-block w-fit border border-neutral-100">
                                    Invested by {job.investors}
                                </div>
                            )}

                            {/* Description */}
                            <p className="text-sm text-neutral-500 font-sora line-clamp-2 mb-4 flex-1">
                                {job.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {job.tags.map(tag => (
                                    <span key={tag} className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-500 text-[10px] font-sora font-medium">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Action */}
                            <div className="mt-auto pt-3 border-t border-neutral-100 flex items-center justify-between">
                                <a
                                    href={job.applyLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#FF885B] text-sm font-sora font-semibold hover:underline flex items-center gap-1"
                                >
                                    Apply Now <FiExternalLink className="size-3.5" />
                                </a>
                                <span className="text-xs text-neutral-300 font-sora flex items-center gap-1">
                                    Interview Prep <FiArrowRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 pt-6 border-t border-neutral-200">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="flex items-center gap-1 px-4 py-2 rounded-full text-xs font-sora font-medium bg-white border border-neutral-200 text-neutral-600 hover:border-[#FF885B] hover:text-[#FF885B] transition-colors disabled:opacity-40 disabled:hover:border-neutral-200 disabled:hover:text-neutral-600"
                    >
                        <FiChevronLeft className="size-3.5" /> Previous
                    </button>
                    <span className="text-sm font-sora font-medium text-neutral-700">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="flex items-center gap-1 px-4 py-2 rounded-full text-xs font-sora font-medium bg-white border border-neutral-200 text-neutral-600 hover:border-[#FF885B] hover:text-[#FF885B] transition-colors disabled:opacity-40 disabled:hover:border-neutral-200 disabled:hover:text-neutral-600"
                    >
                        Next <FiChevronRight className="size-3.5" />
                    </button>
                </div>
            )}
        </section>
    )
}
