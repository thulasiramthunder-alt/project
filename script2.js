document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // DATA CONFIGURATION: TEAM MEMBERS DECK
    // ==========================================
    const TEAM_DATA = [
        { name: "Node Chief Alpha", role: "Systems Architecture", icon: "fa-terminal" },
        { name: "Vector Phantom", role: "Creative Prompt Logic", icon: "fa-bezier-curve" },
        { name: "Spectral Code", role: "Horror Layer Integrator", icon: "fa-ghost" },
        { name: "Signal Crypt", role: "Sonic FX Synthesizer", icon: "fa-waveform-lines" }
    ];

    // Populates the team grid programmatically
    const teamContainer = document.getElementById('team-target-container');
    if (teamContainer) {
        TEAM_DATA.forEach(node => {
            teamContainer.innerHTML += `
                <div class="glass-card p-6 rounded-xl text-center group transition-all duration-300 hover:border-red-500/50">
                    <div class="w-16 h-16 rounded-full bg-black border border-purple-900/40 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i class="fa-solid ${node.icon} text-2xl text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]"></i>
                    </div>
                    <h4 class="font-cyber font-bold text-sm text-white uppercase">${node.name}</h4>
                    <p class="text-[11px] font-mono text-purple-400 mt-1">${node.role}</p>
                </div>
            `;
        });
    }

    // ==========================================
    // INTERACTIVE FLIGHT PARALLAX MIST GENERATOR
    // ==========================================
    const mist = document.getElementById('mist');
    window.addEventListener('mousemove', (e) => {
        if (mist) {
            const xTransformation = (e.clientX / window.innerWidth) * -30;
            const yTransformation = (e.clientY / window.innerHeight) * -30;
            mist.style.transform = `translate3d(${xTransformation}px, ${yTransformation}px, 0) scale(1.1)`;
        }
    });

    // ==========================================
    // FLIGHT ENGINE: MORPHING BAT SWARM SYSTEM
    // ==========================================
    const gatekeeperBtn = document.getElementById('gatekeeper-btn');
    const landingScreen = document.getElementById('landing-screen');
    const mainInterface = document.getElementById('main-interface');
    const swarmContainer = document.getElementById('bat-swarm-container');

    if (gatekeeperBtn) {
        gatekeeperBtn.addEventListener('click', () => {
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;
            
            // Generate Vector Bat Nodes
            for (let i = 0; i < 45; i++) {
                const batNode = document.createElement('div');
                batNode.classList.add('swarm-bat');
                
                // Initialize starting coords inside trigger origin point
                batNode.style.left = `${viewportWidth / 2}px`;
                batNode.style.top = `${viewportHeight / 2}px`;
                batNode.style.transform = `scale(0.2) rotate(0deg)`;
                
                swarmContainer.appendChild(batNode);

                // Disperse bats outwards dynamically
                setTimeout(() => {
                    const targetX = Math.random() * viewportWidth * 1.5 - (viewportWidth * 0.25);
                    const targetY = Math.random() * viewportHeight * 1.5 - (viewportHeight * 0.25);
                    const randomScale = Math.random() * 2.5 + 0.5;
                    const randomRotation = Math.random() * 360 - 180;
                    
                    batNode.style.left = `${targetX}px`;
                    batNode.style.top = `${targetY}px`;
                    batNode.style.transform = `scale(${randomScale}) rotate(${randomRotation}deg)`;
                    batNode.style.opacity = '0';
                }, 50);
            }

            // Phase Out Screen 01, Mount Screen 02 safely
            setTimeout(() => {
                landingScreen.classList.add('pointer-events-none', 'opacity-0');
                mainInterface.classList.remove('hidden');
                
                setTimeout(() => {
                    mainInterface.classList.add('opacity-100');
                    swarmContainer.innerHTML = ''; // Memory safe cleaning
                }, 100);
            }, 750);
        });
    }

    // ==========================================
    // AUDIO PROCESSING CONTROLLERS
    // ==========================================
    const playButton = document.getElementById('play-button');
    const progressBar = document.getElementById('progress-bar');
    const visualizerGroup = document.getElementById('visualizer-bar-group');
    
    let isPlaying = false;
    let trackTimelineSimulation;
    let timelineMetrics = 0;

    if (playButton) {
        playButton.addEventListener('click', () => {
            isPlaying = !isPlaying;
            
            if (isPlaying) {
                playButton.innerHTML = `<i class="fa-solid fa-pause text-base"></i>`;
                visualizerGroup.classList.add('visualizer-active');
                
                trackTimelineSimulation = setInterval(() => {
                    if (timelineMetrics >= 100) timelineMetrics = 0;
                    timelineMetrics += 0.5;
                    progressBar.style.width = `${timelineMetrics}%`;
                }, 1000);
            } else {
                playButton.innerHTML = `<i class="fa-solid fa-play text-base ml-0.5"></i>`;
                visualizerGroup.classList.remove('visualizer-active');
                clearInterval(trackTimelineSimulation);
            }
        });
    }

    // ==========================================
    // TERMINATION / REBOOT PIPELINE
    // ==========================================
    const rebootBtn = document.getElementById('reboot-terminal-btn');
    if (rebootBtn) {
        rebootBtn.addEventListener('click', () => {
            mainInterface.classList.remove('opacity-100');
            mainInterface.classList.add('opacity-0');
            
            setTimeout(() => {
                mainInterface.classList.add('hidden');
                landingScreen.classList.remove('pointer-events-none', 'opacity-0');
            }, 1000);
        });
    }
});