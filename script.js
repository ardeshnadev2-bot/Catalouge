document.addEventListener('DOMContentLoaded', () => {
    
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // ==========================================
    // Section-Based Navigation (SPA Logic)
    // ==========================================
    const pageViews = document.querySelectorAll('.page-view');
    const navLinks = document.querySelectorAll('.nav-links a');
    const allLinkBtns = document.querySelectorAll('.nav-links a, .nav-link-btn');

    // Function to switch active view
    function switchView(targetId) {
        // Hide all views
        pageViews.forEach(view => {
            view.classList.remove('active-view');
        });

        // Show target view
        const targetView = document.getElementById(targetId);
        if(targetView) {
            targetView.classList.add('active-view');
        }

        // Update active class on main nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${targetId}`) {
                link.classList.add('active');
            }
        });

        // Scroll to top of page smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Attach click listeners to all navigational buttons/links
    allLinkBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const href = btn.getAttribute('href');
            if (href && href.startsWith('#view-')) {
                e.preventDefault();
                const targetId = href.substring(1); // remove '#'
                switchView(targetId);
            }
        });
    });

    // Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if(navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            if(icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Simple Gallery Carousel
    const track = document.querySelector('.gallery-track');
    if(track) {
        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.btn-right');
        const prevButton = document.querySelector('.btn-left');
        let slideWidth = slides[0].getBoundingClientRect().width;

        // Arrange slides next to one another
        const setSlidePosition = (slide, index) => {
            slide.style.left = slideWidth * index + 'px';
        };
        slides.forEach(setSlidePosition);

        // Update slide width on resize
        window.addEventListener('resize', () => {
            slideWidth = slides[0].getBoundingClientRect().width;
            slides.forEach(setSlidePosition);
            
            // Re-align current slide
            const currentSlide = track.querySelector('.current-slide');
            track.style.transform = 'translateX(-' + currentSlide.style.left + ')';
        });

        const moveToSlide = (track, currentSlide, targetSlide) => {
            track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
            currentSlide.classList.remove('current-slide');
            targetSlide.classList.add('current-slide');
        };

        nextButton.addEventListener('click', e => {
            const currentSlide = track.querySelector('.current-slide');
            const nextSlide = currentSlide.nextElementSibling || slides[0]; // loop back to start
            moveToSlide(track, currentSlide, nextSlide);
        });

        prevButton.addEventListener('click', e => {
            const currentSlide = track.querySelector('.current-slide');
            const prevSlide = currentSlide.previousElementSibling || slides[slides.length - 1]; // loop back to end
            moveToSlide(track, currentSlide, prevSlide);
        });
        
        // Auto play carousel
        setInterval(() => {
            const currentSlide = track.querySelector('.current-slide');
            const nextSlide = currentSlide.nextElementSibling || slides[0];
            moveToSlide(track, currentSlide, nextSlide);
        }, 5000);
    }

    // ==========================================
    // 3D & Futuristic Map Initialization
    // ==========================================
    
    // Initialize Footer Globe (jsVectorMap)
    if (document.getElementById('footer-globe')) {
        new jsVectorMap({
            selector: "#footer-globe",
            map: "world",
            zoomOnScroll: false,
            zoomButtons: false,
            regionsSelectable: true,
            selectedRegions: ['IN', 'US', 'GB', 'AE', 'SA', 'ZA', 'DE', 'KE'],
            regionStyle: {
                initial: {
                    fill: 'rgba(255, 255, 255, 0.12)',
                    stroke: 'rgba(255, 255, 255, 0.05)',
                    strokeWidth: 0.5
                },
                hover: {
                    fill: '#70c5e8', // Accent Blue
                    fillOpacity: 0.8
                },
                selected: {
                    fill: '#6ec482' // Mint Green for SV Closures markets
                },
                selectedHover: {
                    fill: '#70c5e8'
                }
            },
            regionLabelStyle: {
                initial: {
                    fill: '#ffffff',
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '9px',
                    fontWeight: 600
                }
            },
            labels: {
                regions: {
                    render(code) {
                        const countries = {
                            'IN': 'India',
                            'US': 'USA',
                            'GB': 'UK',
                            'AE': 'UAE',
                            'SA': 'Saudi Arabia',
                            'ZA': 'South Africa',
                            'DE': 'Germany',
                            'KE': 'Kenya'
                        };
                        return countries[code];
                    }
                }
            }
        });
    }

    // Initialize Futuristic D3 World Map
    initFuturisticMap();

    function initFuturisticMap() {
        const container = document.getElementById('futuristic-map-svg-container');
        if (!container) return;

        // Clean any existing contents
        container.innerHTML = '';

        // Data for 12 major country hubs
        const countryHubs = [
            { name: "India", code: "IN", coords: [78.9629, 20.5937], city: "Mumbai & Rajkot", info: "Global Production HQ. Ultra-modern injection and compression molding facilities producing 5+ billion closures annually." },
            { name: "United States", code: "US", coords: [-95.7129, 37.0902], city: "New York & Chicago", info: "Major Distribution Hub. Catering to heavy North American demand in beverages and industrial chemicals." },
            { name: "Canada", code: "CA", coords: [-106.3468, 56.1304], city: "Toronto", info: "Logistics Node. Seamlessly distributing eco-friendly press-fit closures to Northern markets." },
            { name: "United Kingdom", code: "GB", coords: [-3.4359, 55.3781], city: "London", info: "European Sales HQ. Driving high-precision closure partnerships across food and pharma." },
            { name: "Germany", code: "DE", coords: [10.4515, 51.1657], city: "Frankfurt", info: "Central Logistics Hub. Advanced cold-chain supply and warehousing for Western Europe." },
            { name: "France", code: "FR", coords: [2.2137, 46.2276], city: "Paris", info: "Regional Distribution. Key market for high-finish cosmetics packaging and rigid screw caps." },
            { name: "China", code: "CN", coords: [104.1954, 35.8617], city: "Shanghai", info: "Sourcing & Supply Chain. Streamlining Asian trade routes and material procurement networks." },
            { name: "Japan", code: "JP", coords: [138.2529, 36.2048], city: "Tokyo", info: "Technology Partner. Driving strict automotive fluid closure design and material R&D." },
            { name: "Australia", code: "AU", coords: [133.7751, -25.2744], city: "Sydney", info: "Oceania Distributor. Leading local distribution of sustainable, 100% recyclable caps." },
            { name: "Brazil", code: "BR", coords: [-51.9253, -14.2350], city: "São Paulo", info: "Latin American Hub. Expanding local beverage packing markets and rigid flip-top caps supply." },
            { name: "UAE", code: "AE", coords: [53.8478, 23.4241], city: "Dubai", info: "Middle East Hub. Central hub for regional oil, chemical and agricultural closure distribution." },
            { name: "South Africa", code: "ZA", coords: [25.0479, -26.1584], city: "Johannesburg", info: "African Gateway. Primary distribution network and bulk transport routes for the SADC region." }
        ];

        // Connection paths between hubs
        const connections = [
            { from: "IN", to: "US" },
            { from: "IN", to: "GB" },
            { from: "IN", to: "DE" },
            { from: "IN", to: "AE" },
            { from: "IN", to: "ZA" },
            { from: "IN", to: "JP" },
            { from: "IN", to: "CN" },
            { from: "IN", to: "AU" },
            { from: "IN", to: "BR" },
            { from: "US", to: "CA" },
            { from: "GB", to: "FR" }
        ];

        // Dimensions
        let width = container.clientWidth;
        let height = container.clientHeight || 600;

        // SVG Canvas Creation
        const svg = d3.select(container)
            .append("svg")
            .attr("width", "100%")
            .attr("height", "100%")
            .attr("viewBox", `0 0 ${width} ${height}`)
            .attr("preserveAspectRatio", "xMidYMid slice");

        // Map projection setup (Natural Earth)
        const projection = d3.geoNaturalEarth1()
            .scale(width / 5.8)
            .translate([width / 2, height / 1.85]);

        const pathGenerator = d3.geoPath().projection(projection);

        // SVG definitions for gradients and glow filters
        const defs = svg.append("defs");

        // Gradient for connection lines
        const arcGradient = defs.append("linearGradient")
            .attr("id", "arcGradient")
            .attr("x1", "0%").attr("y1", "0%")
            .attr("x2", "100%").attr("y2", "100%");
        arcGradient.append("stop").attr("offset", "0%").attr("stop-color", "#00c3ff").attr("stop-opacity", 0.8);
        arcGradient.append("stop").attr("offset", "50%").attr("stop-color", "#00f3ff").attr("stop-opacity", 0.9);
        arcGradient.append("stop").attr("offset", "100%").attr("stop-color", "#ffffff").attr("stop-opacity", 0.4);

        // Glow Filter
        const glowFilter = defs.append("filter")
            .attr("id", "neonGlow")
            .attr("x", "-20%").attr("y", "-20%")
            .attr("width", "140%").attr("height", "140%");
        glowFilter.append("feGaussianBlur")
            .attr("stdDeviation", "4")
            .attr("result", "blur");
        const feMerge = glowFilter.append("feMerge");
        feMerge.append("feMergeNode").attr("in", "blur");
        feMerge.append("feMergeNode").attr("in", "SourceGraphic");

        // Outer Map Shadow layer group (for 3D depth offset)
        const shadowGroup = svg.append("g")
            .attr("class", "map-shadows")
            .attr("opacity", 0.45)
            .style("transform", "translate(4px, 4px)"); // Slightly shifted down-right

        // Main Map layer group
        const mapGroup = svg.append("g").attr("class", "map-countries");
        
        // Lines and Arcs layer group
        const connectionGroup = svg.append("g").attr("class", "connections");
        
        // Markers layer group
        const markerGroup = svg.append("g").attr("class", "markers");

        // Zoom Behavior
        const zoom = d3.zoom()
            .scaleExtent([1, 8])
            .on("zoom", (event) => {
                const { transform } = event;
                
                // Zoom groups
                shadowGroup.attr("transform", `translate(${4 + transform.x}px, ${4 + transform.y}px) scale(${transform.k})`);
                mapGroup.attr("transform", transform);
                connectionGroup.attr("transform", transform);
                markerGroup.attr("transform", transform);

                // Adjust strokes to avoid being overly thick when zoomed in
                svg.selectAll(".map-country")
                    .style("stroke-width", `${0.8 / transform.k}px`);
                
                svg.selectAll(".connection-arc")
                    .style("stroke-width", `${1.5 / transform.k}px`);
                
                svg.selectAll(".connection-flow")
                    .style("stroke-width", `${2 / transform.k}px`);

                svg.selectAll(".hub-marker-inner")
                    .attr("r", `${4.5 / transform.k}px`)
                    .style("stroke-width", `${1 / transform.k}px`);
                
                svg.selectAll(".hub-marker-outer")
                    .attr("r", `${10 / transform.k}px`)
                    .style("stroke-width", `${1 / transform.k}px`);

                // Adjust labels scale and hide labels if zoom is too small
                svg.selectAll(".map-label")
                    .style("font-size", `${Math.max(6, 10 / transform.k)}px`)
                    .attr("dy", `${-14 / transform.k}px`)
                    .style("opacity", transform.k < 1.2 ? 0.3 : 1);
            });

        svg.call(zoom);

        // Fetch TopoJSON World Data
        d3.json("https://unpkg.com/world-atlas@2.0.2/countries-110m.json")
            .then(worldData => {
                const countries = topojson.feature(worldData, worldData.objects.countries).features;

                // Draw 3D-like background shadow map
                shadowGroup.selectAll("path")
                    .data(countries)
                    .enter()
                    .append("path")
                    .attr("d", pathGenerator)
                    .attr("fill", "#02040a")
                    .attr("stroke", "none");

                // Draw main interactive countries
                mapGroup.selectAll("path")
                    .data(countries)
                    .enter()
                    .append("path")
                    .attr("d", pathGenerator)
                    .attr("class", "map-country")
                    .attr("id", d => `country-${d.id}`)
                    .on("mouseover", function(event, d) {
                        const hoveredCountryName = d.properties.name;
                        
                        // Check if it's one of our hubs
                        const matchingHub = countryHubs.find(h => 
                            h.name.toLowerCase() === hoveredCountryName.toLowerCase() || 
                            (hoveredCountryName === "United States of America" && h.code === "US") ||
                            (hoveredCountryName === "United Kingdom" && h.code === "GB")
                        );

                        d3.select(this).classed("highlighted", true);

                        // Highlight connecting lines associated with this hub
                        if (matchingHub) {
                            highlightHubConnections(matchingHub.code);
                        }

                        // Show Tooltip
                        showTooltip(event, hoveredCountryName, matchingHub);
                    })
                    .on("mouseout", function(event, d) {
                        d3.select(this).classed("highlighted", false);
                        resetHubConnections();
                        hideTooltip();
                    });

                // Render elements after map is loaded
                renderConnectionsAndHubs();
            })
            .catch(error => {
                console.error("Error loading TopoJSON world map data: ", error);
                container.innerHTML = `<div class="map-error" style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); text-align:center; color:rgba(255,255,255,0.7);"><i class="fas fa-exclamation-triangle" style="font-size:2.5rem;color:#00f3ff;margin-bottom:10px;"></i><p>Unable to load map data. Please check your internet connection.</p></div>`;
            });

        // Function to render connection lines and location dots
        function renderConnectionsAndHubs() {
            // Store projections on country objects for faster lookup
            countryHubs.forEach(hub => {
                hub.projected = projection(hub.coords);
            });

            // 1. Draw connection arcs
            connections.forEach(conn => {
                const sourceHub = countryHubs.find(h => h.code === conn.from);
                const targetHub = countryHubs.find(h => h.code === conn.to);

                if (sourceHub && targetHub && sourceHub.projected && targetHub.projected) {
                    const [x1, y1] = sourceHub.projected;
                    const [x2, y2] = targetHub.projected;

                    // Calculate curved bezier control point (3D Arc Height)
                    const dx = x2 - x1;
                    const dy = y2 - y1;
                    const dr = Math.sqrt(dx * dx + dy * dy);
                    
                    // Bezier offset control (bend shape upwards)
                    const cx = (x1 + x2) / 2;
                    const cy = (y1 + y2) / 2 - dr * 0.28; // Rise by 28% of total distance

                    const pathDataStr = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

                    // Base visual arc track
                    connectionGroup.append("path")
                        .attr("d", pathDataStr)
                        .attr("class", `connection-arc conn-from-${conn.from} conn-to-${conn.to}`)
                        .attr("id", `conn-${conn.from}-${conn.to}`);

                    // Flow pulse animation arc
                    connectionGroup.append("path")
                        .attr("d", pathDataStr)
                        .attr("class", `connection-flow conn-flow-from-${conn.from} conn-flow-to-${conn.to}`)
                        .attr("id", `flow-${conn.from}-${conn.to}`);
                }
            });

            // 2. Draw hub points and text labels
            countryHubs.forEach(hub => {
                if (hub.projected) {
                    const [x, y] = hub.projected;

                    // Hub group
                    const hubG = markerGroup.append("g")
                        .attr("class", `hub-group hub-${hub.code}`)
                        .attr("transform", `translate(${x}, ${y})`)
                        .on("mouseover", function(event) {
                            d3.select(`#country-${getCountryIdByCode(hub.code)}`).classed("highlighted", true);
                            highlightHubConnections(hub.code);
                            showTooltip(event, hub.name, hub);
                        })
                        .on("mouseout", function() {
                            d3.select(`#country-${getCountryIdByCode(hub.code)}`).classed("highlighted", false);
                            resetHubConnections();
                            hideTooltip();
                        });

                    // Pulsing outer circle
                    hubG.append("circle")
                        .attr("r", 10)
                        .attr("class", "hub-marker-outer");

                    // Solid inner core
                    hubG.append("circle")
                        .attr("r", 4.5)
                        .attr("class", "hub-marker-inner");

                    // Label text
                    hubG.append("text")
                        .text(hub.name)
                        .attr("y", 0)
                        .attr("dy", -14)
                        .attr("class", "map-label");
                }
            });
        }

        // Highlight paths connected to a specific hub
        function highlightHubConnections(code) {
            svg.selectAll(".connection-arc").style("opacity", 0.1);
            svg.selectAll(".connection-flow").style("opacity", 0.1);

            svg.selectAll(`.conn-from-${code}, .conn-to-${code}`)
                .style("opacity", 1.0)
                .style("stroke-width", "2.5px");
            svg.selectAll(`.conn-flow-from-${code}, .conn-flow-to-${code}`)
                .style("opacity", 1.0)
                .style("stroke", "#00f3ff");
        }

        // Reset highlight states
        function resetHubConnections() {
            svg.selectAll(".connection-arc")
                .style("opacity", 0.7)
                .style("stroke-width", null);
            svg.selectAll(".connection-flow")
                .style("opacity", 1.0)
                .style("stroke", null);
        }

        // Helper: retrieve GeoJSON numeric ID mapping for hubs to highlight country on node hover
        function getCountryIdByCode(code) {
            const mappings = {
                "IN": "356",
                "US": "840",
                "CA": "124",
                "GB": "826",
                "DE": "276",
                "FR": "250",
                "CN": "156",
                "JP": "392",
                "AU": "036",
                "BR": "076",
                "AE": "784",
                "ZA": "710"
            };
            return mappings[code] || "";
        }

        // Tooltip rendering logic
        const tooltip = document.getElementById('map-tooltip');
        
        function showTooltip(event, countryName, hubData) {
            if (!tooltip) return;

            let tooltipHTML = "";
            if (hubData) {
                // Formatting for our 12 major hubs
                tooltipHTML = `
                    <div class="tooltip-header">
                        <span class="tooltip-title">${hubData.name}</span>
                        <span class="tooltip-city">${hubData.city}</span>
                    </div>
                    <div class="tooltip-body">
                        ${hubData.info}
                    </div>
                    <div class="tooltip-footer">
                        <i class="fas fa-network-wired"></i> <span>Connected Gateway</span>
                    </div>
                `;
            } else {
                // Formatting for general countries
                tooltipHTML = `
                    <div class="tooltip-header">
                        <span class="tooltip-title">${countryName}</span>
                        <span class="tooltip-city">Operational Market</span>
                    </div>
                    <div class="tooltip-body">
                        Supplying premium closures and customized packaging solutions. Active logistics channels and export routing.
                    </div>
                `;
            }

            tooltip.innerHTML = tooltipHTML;

            // Positioning
            const cardRect = container.getBoundingClientRect();
            const mouseX = event.clientX - cardRect.left;
            const mouseY = event.clientY - cardRect.top;

            tooltip.style.left = `${mouseX}px`;
            tooltip.style.top = `${mouseY}px`;
            tooltip.style.opacity = 1;
            tooltip.style.transform = 'translate(-50%, -120%) scale(1)';
        }

        function hideTooltip() {
            if (!tooltip) return;
            tooltip.style.opacity = 0;
            tooltip.style.transform = 'translate(-50%, -120%) scale(0.9)';
        }

        // Particle System
        initCanvasParticles();
        
        // 3D Parallax Tilt Effect
        init3DTilt();
    }

    // Background Canvas Particles
    function initCanvasParticles() {
        const canvas = document.getElementById('map-particles-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationFrameId;

        function resize() {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight || 600;
        }

        resize();
        window.addEventListener('resize', resize);

        // Particle Class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.r = Math.random() * 1.5 + 0.5; // Size
                this.vx = (Math.random() - 0.5) * 0.15; // Slow drift X
                this.vy = (Math.random() - 0.5) * 0.15; // Slow drift Y
                this.opacity = Math.random() * 0.5 + 0.2;
                this.pulseSpeed = Math.random() * 0.01 + 0.005;
                this.pulseDir = Math.random() > 0.5 ? 1 : -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 243, 255, ${this.opacity})`;
                ctx.fill();
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Warp bounds
                if (this.x < 0) this.x = canvas.width;
                if (this.x > canvas.width) this.x = 0;
                if (this.y < 0) this.y = canvas.height;
                if (this.y > canvas.height) this.y = 0;

                // Opacity pulse (shimmer effect)
                this.opacity += this.pulseSpeed * this.pulseDir;
                if (this.opacity > 0.7 || this.opacity < 0.15) {
                    this.pulseDir *= -1;
                }
            }
        }

        // Generate particles
        for (let i = 0; i < 60; i++) {
            particles.push(new Particle());
        }

        function loop() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            animationFrameId = requestAnimationFrame(loop);
        }

        loop();

        // Cleanup listener when canvas is destroyed or re-initialized
        canvas.addEventListener('destroyed', () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        });
    }

    // 3D Parallax Tilt Effect
    function init3DTilt() {
        const wrapper = document.querySelector('.map-perspective-wrapper');
        const card = document.querySelector('.map-card.glass-card');
        
        if (!wrapper || !card) return;

        let isHovered = false;
        
        wrapper.addEventListener('mousemove', (e) => {
            isHovered = true;
            const rect = wrapper.getBoundingClientRect();
            
            // X & Y percentages (-0.5 to 0.5)
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            // Max rotation angles (degrees)
            const rotateX = y * -12; // tilt backward/forward
            const rotateY = x * 12;  // tilt left/right
            
            card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        wrapper.addEventListener('mouseleave', () => {
            isHovered = false;
            card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
        });
    }

    // Form submission handler
    const inquiryForm = document.getElementById('inquiryForm');
    if(inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your inquiry! We will get back to you soon.');
            inquiryForm.reset();
        });
    }
});
