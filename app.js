document.addEventListener('DOMContentLoaded', () => {
    // --- Fallback Data (In case fetch('jobs.json') fails) ---
    const fallbackJobs = [
        {
            "id": 1,
            "title": "DevOps Engineer",
            "company": "CloudBridge",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=CB&backgroundColor=6366f1",
            "location": "Mumbai",
            "category": "Engineering",
            "experience": "Senior",
            "salary": "₹18-25 LPA",
            "type": "Full-time",
            "postedAt": "14 Feb 2026",
            "description": "Lead our infrastructure modernization and CI/CD pipelines for high-traffic financial applications.",
            "requirements": ["AWS/GCP expertise", "Kubernetes", "Terraform", "Security-first approach"]
        },
        {
            "id": 2,
            "title": "Content Marketing Associate",
            "company": "StoryScale",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=SS&backgroundColor=ec4899",
            "location": "Remote",
            "category": "Marketing",
            "experience": "Fresher",
            "salary": "₹3.5-5.5 LPA",
            "type": "Full-time",
            "postedAt": "12 Feb 2026",
            "description": "Create compelling content strategies and manage social media campaigns for global B2B clients.",
            "requirements": ["Excellent writing skills", "Social media savvy", "Creativity", "SEO basics"]
        },
        {
            "id": 3,
            "title": "Mobile App Designer",
            "company": "AppFolio Studio",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=AS&backgroundColor=10b981",
            "location": "Mumbai",
            "category": "Design",
            "experience": "Senior",
            "salary": "₹13-19 LPA",
            "type": "Full-time",
            "postedAt": "11 Feb 2026",
            "description": "Design intuitive and high-converting mobile interfaces for industry-leading startups.",
            "requirements": ["Figma expert", "Design systems", "User research", "Prototyping"]
        },
        {
            "id": 4,
            "title": "Senior Frontend Developer",
            "company": "TechFlow Systems",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=TF&backgroundColor=6366f1",
            "location": "Bangalore",
            "category": "Engineering",
            "experience": "Senior",
            "salary": "₹22-35 LPA",
            "type": "Full-time",
            "postedAt": "15 Feb 2026",
            "description": "Expert in React and Tailwind CSS to lead our frontend team in building web applications.",
            "requirements": ["React/JS mastery", "Expert CSS", "State management", "UX sensibility"]
        },
        {
            "id": 5,
            "title": "Product Designer",
            "company": "CreativePulse",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=CP&backgroundColor=ec4899",
            "location": "Remote",
            "category": "Design",
            "experience": "Mid-level",
            "salary": "₹12-18 LPA",
            "type": "Full-time",
            "postedAt": "18 Feb 2026",
            "description": "Join our design squad to create beautiful and intuitive interfaces for our global user base.",
            "requirements": ["3+ years product design", "Figma mastery", "Visual design skills", "Design systems"]
        },
        {
            "id": 6,
            "title": "Backend Engineer (Go)",
            "company": "DataSync",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=DS&backgroundColor=3b82f6",
            "location": "Hyderabad",
            "category": "Engineering",
            "experience": "Mid-level",
            "salary": "₹20-30 LPA",
            "type": "Full-time",
            "postedAt": "20 Feb 2026",
            "description": "Scale our data processing pipeline using Go and Kubernetes. Work on low-latency systems.",
            "requirements": ["3+ years Go", "Microservices", "PostgreSQL", "Cloud (AWS/GCP)"]
        },
        {
            "id": 7,
            "title": "Data Analyst",
            "company": "Insightful",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=IN&backgroundColor=10b981",
            "location": "Pune",
            "category": "Finance",
            "experience": "Fresher",
            "salary": "₹6-9 LPA",
            "type": "Full-time",
            "postedAt": "21 Feb 2026",
            "description": "Extract insights from complex datasets to drive business decisions. Create visualizations and reports.",
            "requirements": ["SQL mastery", "Python/R", "Tableau/Power BI", "Statistics"]
        },
        {
            "id": 8,
            "title": "Full Stack Developer",
            "company": "AppForge",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=AF&backgroundColor=6366f1",
            "location": "Remote",
            "category": "Engineering",
            "experience": "Mid-level",
            "salary": "₹15-25 LPA",
            "type": "Full-time",
            "postedAt": "22 Feb 2026",
            "description": "Build end-to-end features for our mobile and web applications. Work across the entire stack.",
            "requirements": ["Node.js & React", "NoSQL & SQL", "Cloud services", "Agile experience"]
        },
        {
            "id": 9,
            "title": "Cybersecurity Analyst",
            "company": "SecureNet",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=SN&backgroundColor=ef4444",
            "location": "Delhi NCR",
            "category": "Engineering",
            "experience": "Mid-level",
            "salary": "₹14-22 LPA",
            "type": "Full-time",
            "postedAt": "23 Feb 2026",
            "description": "Protect our infrastructure and user data from evolving cyber threats. Monitor systems for vulnerabilities.",
            "requirements": ["Network security", "Ethical hacking", "SIEM tools", "Forensics"]
        },
        {
            "id": 10,
            "title": "AI Research Scientist",
            "company": "NeuralFront",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=NF&backgroundColor=8b5cf6",
            "location": "Bangalore",
            "category": "Engineering",
            "experience": "Senior",
            "salary": "₹35-55 LPA",
            "type": "Full-time",
            "postedAt": "24 Feb 2026",
            "description": "Develop cutting-edge machine learning models for natural language understanding and computer vision.",
            "requirements": ["PhD CS/related", "PyTorch/TensorFlow", "Research papers", "Transformers"]
        },
        {
            "id": 11,
            "title": "Sales Executive",
            "company": "GrowthForce",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=GF&backgroundColor=10b981",
            "location": "Chennai",
            "category": "Marketing",
            "experience": "Mid-level",
            "salary": "₹8-12 LPA + Comm",
            "type": "Full-time",
            "postedAt": "25 Feb 2026",
            "description": "Identify new business opportunities and close deals with prospective clients. Drive revenue growth.",
            "requirements": ["B2B sales", "Negotiation skills", "Goal-oriented", "CRM proficiency"]
        },
        {
            "id": 12,
            "title": "Graphic Designer",
            "company": "PixelPerfect",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=PP&backgroundColor=ec4899",
            "location": "Remote",
            "category": "Design",
            "experience": "Fresher",
            "salary": "₹4-7 LPA",
            "type": "Full-time",
            "postedAt": "25 Feb 2026",
            "description": "Create stunning visual assets for our marketing campaigns, social media, and product interfaces.",
            "requirements": ["Adobe Creative Suite", "Visual portfolio", "Typography", "Color theory"]
        },
        {
            "id": 13,
            "title": "Content Writer",
            "company": "StoryTellers",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=ST&backgroundColor=f59e0b",
            "location": "Remote",
            "category": "Marketing",
            "experience": "Fresher",
            "salary": "₹5-8 LPA",
            "type": "Freelance",
            "postedAt": "25 Feb 2026",
            "description": "Create compelling blog posts, whitepapers, and social media content for our diverse client base.",
            "requirements": ["Excellent writing", "Research skills", "SEO knowledge", "Quick turnaround"]
        },
        {
            "id": 14,
            "title": "Project Manager",
            "company": "InnoLead",
            "logo": "https://api.dicebear.com/7.x/initials/svg?seed=IL&backgroundColor=3b82f6",
            "location": "Bangalore",
            "category": "Others",
            "experience": "Senior",
            "salary": "₹18-28 LPA",
            "type": "Full-time",
            "postedAt": "25 Feb 2026",
            "description": "Lead cross-functional teams to deliver complex projects on time and within budget. Manage stakeholders.",
            "requirements": ["5+ years PM", "Agile/SCRUM", "Leadership", "Jira/Asana"]
        }
    ];

    // --- State Management ---
    let allJobs = [];
    let filteredJobs = [];
    let savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
    let currentPage = 1;
    const itemsPerPage = 6;

    // --- DOM Elements ---
    const jobsGrid = document.getElementById('jobsGrid');
    const searchInput = document.getElementById('searchInput');
    const locationFilter = document.getElementById('locationFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    const experienceFilter = document.getElementById('experienceFilter');
    const typeFilter = document.getElementById('typeFilter');
    const resetBtn = document.getElementById('resetBtn');
    const resultsCount = document.getElementById('resultsCount');
    const paginationContainer = document.getElementById('pagination');
    const jobModal = document.getElementById('jobModal');
    const modalContent = document.getElementById('modalContent');
    const closeModalBtn = document.getElementById('closeModal');

    // --- Initialization ---
    async function init() {
        showLoading();
        try {
            // Attempt to fetch, but handle local file/CORS errors gracefully
            const response = await fetch('jobs.json');
            if (!response.ok) throw new Error('Fetch failed');
            allJobs = await response.json();
            console.log('Jobs loaded from JSON');
        } catch (error) {
            console.warn('Using fallback data due to fetch error:', error.message);
            allJobs = fallbackJobs;
        } finally {
            filteredJobs = [...allJobs];
            populateFilters();
            renderJobs();

            renderCategoryFilters();
        }
    }

    // --- Core Functions ---



    function renderCategoryFilters() {
        const categoryGrid = document.getElementById('categoryGrid');
        if (!categoryGrid) return;

        const categories = [...new Set(allJobs.map(job => job.category))].sort();

        categoryGrid.innerHTML = '';

        // Add "All" option
        const allBtn = document.createElement('button');
        allBtn.className = 'px-8 py-4 rounded-2xl font-bold border-2 border-slate-100 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm active:scale-95 bg-slate-50';
        allBtn.textContent = 'All Industries';
        allBtn.onclick = () => {
            categoryFilter.value = '';
            applyFilters();
            window.scrollTo({ top: document.getElementById('explore').offsetTop - 100, behavior: 'smooth' });
        };
        categoryGrid.appendChild(allBtn);

        categories.forEach((cat, index) => {
            const btn = document.createElement('button');
            btn.className = 'px-8 py-4 rounded-2xl font-bold border-2 border-slate-100 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm animate-fade-in active:scale-95';
            btn.style.animationDelay = `${index * 0.05}s`;
            btn.textContent = cat;
            btn.onclick = () => {
                categoryFilter.value = cat;
                applyFilters();
                window.scrollTo({ top: document.getElementById('explore').offsetTop - 100, behavior: 'smooth' });
            };
            categoryGrid.appendChild(btn);
        });
    }



    function populateFilters() {
        const locations = [...new Set(allJobs.map(job => job.location))].sort();
        const categories = [...new Set(allJobs.map(job => job.category))].sort();
        const experiences = [...new Set(allJobs.map(job => job.experience))].sort();
        const types = [...new Set(allJobs.map(job => job.type))].sort();

        // Clear existing options (except first)
        locationFilter.innerHTML = '<option value="">Anywhere</option>';
        categoryFilter.innerHTML = '<option value="">All Categories</option>';
        experienceFilter.innerHTML = '<option value="">All Levels</option>';
        typeFilter.innerHTML = '<option value="">All Types</option>';

        locations.forEach(loc => {
            const option = new Option(loc, loc);
            locationFilter.add(option);
        });

        categories.forEach(cat => {
            const option = new Option(cat, cat);
            categoryFilter.add(option);
        });

        experiences.forEach(exp => {
            const option = new Option(exp, exp);
            experienceFilter.add(option);
        });

        types.forEach(type => {
            const option = new Option(type, type);
            typeFilter.add(option);
        });
    }

    function renderJobs() {
        if (!jobsGrid) return;

        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const paginatedJobs = filteredJobs.slice(startIndex, endIndex);

        resultsCount.textContent = `${filteredJobs.length} jobs found`;
        jobsGrid.innerHTML = '';

        if (paginatedJobs.length === 0) {
            jobsGrid.innerHTML = `
                <div class="col-span-full py-20 text-center animate-fade-in">
                    <div class="mb-4 text-slate-300">
                        <svg class="mx-auto h-20 w-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                    <h3 class="text-2xl font-bold text-slate-800 mb-2">No matches found</h3>
                    <p class="text-slate-500 max-w-xs mx-auto">Try adjusting your filters or search keywords to explore more opportunities.</p>
                </div>
            `;
            paginationContainer.innerHTML = '';
            return;
        }

        paginatedJobs.forEach((job, index) => {
            const isSaved = savedJobs.includes(job.id);
            const card = document.createElement('div');
            card.className = 'job-card bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all animate-fade-in flex flex-col h-full overflow-hidden';
            card.style.animationDelay = `${index * 0.05}s`;

            card.innerHTML = `
                <div class="mb-6">
                    <h3 class="text-xl font-bold text-slate-800 mb-2 leading-tight">${job.title}</h3>
                    <p class="text-slate-900 font-bold mb-1">${job.company}</p>
                    <p class="text-slate-500 font-medium mb-4">${job.location}</p>
                    
                    <div class="space-y-1 mb-6">
                        <div class="flex items-center text-slate-600 font-medium text-sm">
                            <span class="opacity-80">${job.type}</span>
                            <span class="mx-2 opacity-30">•</span>
                            <span class="text-indigo-600 font-bold">${job.salary}</span>
                        </div>
                        <div class="flex items-center text-slate-500 font-medium text-sm">
                            <span class="opacity-80">${job.experience}</span>
                            <span class="mx-2 opacity-30">•</span>
                            <span class="text-slate-400 italic">Posted: ${job.postedAt}</span>
                        </div>
                    </div>
                </div>

                <div class="mt-auto flex gap-3">
                    <button onclick="window.openDetails(${job.id})" 
                        class="flex-1 bg-indigo-600 text-white px-4 py-3 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                        View More
                    </button>
                    <button class="save-btn px-4 py-3 rounded-xl border-2 font-bold text-sm transition-all ${isSaved ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'border-slate-100 text-slate-600 hover:bg-slate-50'}" data-id="${job.id}">
                        ${isSaved ? 'Saved' : 'Save'}
                    </button>
                </div>
            `;
            jobsGrid.appendChild(card);
        });

        renderPagination();
        attachSaveListeners();
    }

    function renderPagination() {
        const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
        paginationContainer.innerHTML = '';

        if (totalPages <= 1) return;

        // Previous Button
        const prevBtn = document.createElement('button');
        prevBtn.className = `w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${currentPage === 1 ? 'text-slate-200 border-slate-50 cursor-not-allowed' : 'text-slate-600 border-slate-200 hover:bg-slate-50'}`;
        prevBtn.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7"></path></svg>';
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener('click', () => {
            currentPage--;
            renderJobs();
            window.scrollTo({ top: document.getElementById('explore').offsetTop - 100, behavior: 'smooth' });
        });
        paginationContainer.appendChild(prevBtn);

        // Page Numbers
        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `w-10 h-10 rounded-xl border font-bold text-sm transition-all ${currentPage === i ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-100' : 'text-slate-600 border-slate-200 hover:bg-slate-50'}`;
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', () => {
                currentPage = i;
                renderJobs();
                window.scrollTo({ top: document.getElementById('explore').offsetTop - 100, behavior: 'smooth' });
            });
            paginationContainer.appendChild(pageBtn);
        }

        // Next Button
        const nextBtn = document.createElement('button');
        nextBtn.className = `w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${currentPage === totalPages ? 'text-slate-200 border-slate-50 cursor-not-allowed' : 'text-slate-600 border-slate-200 hover:bg-slate-50'}`;
        nextBtn.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"></path></svg>';
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener('click', () => {
            currentPage++;
            renderJobs();
            window.scrollTo({ top: document.getElementById('explore').offsetTop - 100, behavior: 'smooth' });
        });
        paginationContainer.appendChild(nextBtn);
    }

    function applyFilters() {
        const query = searchInput.value.toLowerCase();
        const loc = locationFilter.value;
        const cat = categoryFilter.value;
        const exp = experienceFilter.value;
        const type = typeFilter.value;

        filteredJobs = allJobs.filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(query) ||
                job.company.toLowerCase().includes(query) ||
                (job.description && job.description.toLowerCase().includes(query));
            const matchesLocation = !loc || job.location === loc;
            const matchesCategory = !cat || job.category === cat;
            const matchesExperience = !exp || job.experience === exp;
            const matchesType = !type || job.type === type;

            return matchesSearch && matchesLocation && matchesCategory && matchesExperience && matchesType;
        });

        currentPage = 1;
        renderJobs();
    }

    function attachSaveListeners() {
        document.querySelectorAll('.save-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                if (savedJobs.includes(id)) {
                    savedJobs = savedJobs.filter(jid => jid !== id);
                    btn.classList.remove('text-rose-500');
                    btn.classList.add('text-slate-300');
                } else {
                    savedJobs.push(id);
                    btn.classList.add('text-rose-500');
                    btn.classList.remove('text-slate-300');
                }
                localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
            });
        });
    }

    window.openDetails = (jobId) => {
        const job = allJobs.find(j => j.id === jobId);
        if (!job) return;

        modalContent.innerHTML = `
            <div class="flex justify-between items-start mb-6">
                <div class="flex items-center">
                    <img src="${job.logo}" alt="${job.company}" class="w-16 h-16 rounded-xl object-contain bg-slate-50 p-2 border mr-4">
                    <div>
                        <h2 class="text-2xl font-bold text-slate-800">${job.title}</h2>
                        <p class="text-indigo-600 font-semibold">${job.company}</p>
                    </div>
                </div>
            </div>
            
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <p class="text-xs text-slate-400 font-medium mb-1">LOCATION</p>
                    <p class="text-sm font-bold text-slate-700">${job.location}</p>
                </div>
                <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <p class="text-xs text-slate-400 font-medium mb-1">EXPERIENCE</p>
                    <p class="text-sm font-bold text-slate-700">${job.experience}</p>
                </div>
                <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <p class="text-xs text-slate-400 font-medium mb-1">SALARY</p>
                    <p class="text-sm font-bold text-emerald-600">${job.salary}</p>
                </div>
                <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <p class="text-xs text-slate-400 font-medium mb-1">JOB TYPE</p>
                    <p class="text-sm font-bold text-slate-700">${job.type}</p>
                </div>
            </div>

            <div class="mb-8">
                <h3 class="text-lg font-bold text-slate-800 mb-3">About the role</h3>
                <p class="text-slate-600 leading-relaxed">${job.description}</p>
            </div>

            <div class="mb-8">
                <h3 class="text-lg font-bold text-slate-800 mb-3">Requirements</h3>
                <ul class="space-y-2">
                    ${job.requirements.map(req => `
                        <li class="flex items-start text-slate-600">
                            <svg class="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"></path></svg>
                            ${req}
                        </li>
                    `).join('')}
                </ul>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 mt-10">
                <button class="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 transform active:scale-[0.98]">
                    Apply Now
                </button>
                <button class="flex-1 sm:flex-none px-8 py-4 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
                    Save Job
                </button>
            </div>
        `;

        jobModal.classList.remove('hidden');
        jobModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    };

    function closeDetails() {
        jobModal.classList.add('hidden');
        jobModal.classList.remove('flex');
        document.body.style.overflow = 'auto';
    }

    function showLoading() {
        jobsGrid.innerHTML = `
            <div class="col-span-full py-20 text-center">
                <span class="loader"></span>
                <p class="mt-4 text-slate-500 font-medium">Finding the best matches...</p>
            </div>
        `;
    }

    // --- Event Listeners ---

    searchInput.addEventListener('input', applyFilters);
    locationFilter.addEventListener('change', applyFilters);
    categoryFilter.addEventListener('change', applyFilters);
    experienceFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);

    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        locationFilter.value = '';
        categoryFilter.value = '';
        experienceFilter.value = '';
        typeFilter.value = '';
        filteredJobs = [...allJobs];
        currentPage = 1;
        renderJobs();
    });

    closeModalBtn.addEventListener('click', closeDetails);
    jobModal.addEventListener('click', (e) => {
        if (e.target === jobModal) closeDetails();
    });

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalContent = btn.innerHTML;

            // Loading state
            btn.innerHTML = `
                <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
            `;
            btn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                btn.innerHTML = `
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Message Sent!
                `;
                btn.classList.remove('bg-indigo-600', 'hover:bg-indigo-700');
                btn.classList.add('bg-emerald-500');

                contactForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalContent;
                    btn.classList.remove('bg-emerald-500');
                    btn.classList.add('bg-indigo-600', 'hover:bg-indigo-700');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // Mobile Menu Handling
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuContent = document.getElementById('mobileMenuContent');
    const mobileMenuCloseBtn = document.getElementById('mobileMenuCloseBtn');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMobileMenu() {
        if (mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.remove('hidden');
            setTimeout(() => {
                mobileMenuContent.classList.remove('translate-x-full');
            }, 10);
            document.body.style.overflow = 'hidden';
        } else {
            mobileMenuContent.classList.add('translate-x-full');
            setTimeout(() => {
                mobileMenu.classList.add('hidden');
            }, 300);
            document.body.style.overflow = 'auto';
        }
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    if (mobileMenuCloseBtn) mobileMenuCloseBtn.addEventListener('click', toggleMobileMenu);
    if (mobileMenuClose) mobileMenuClose.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleMobileMenu();
        });
    });

    // --- Start ---
    init();
});
