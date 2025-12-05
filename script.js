document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('play-btn');
    const thumbnailOverlay = document.getElementById('thumbnail-overlay');
    const introVideo = document.getElementById('intro-video');
    
    // Initial state
    introVideo.pause();

    playBtn.addEventListener('click', () => {
        // Hide thumbnail with fade out
        thumbnailOverlay.classList.add('hidden');
        
        // Unmute and Play video
        // Note: Browsers require user interaction to unmute
        introVideo.muted = false; 
        introVideo.currentTime = 0;
        
        const playPromise = introVideo.play();
        
        if (playPromise !== undefined) {
            playPromise.then(_ => {
                console.log("Video started playing");
            })
            .catch(error => {
                console.error("Video play failed:", error);
                // Fallback if needed
            });
        }

        // Auto scroll after video ends (optional feature based on flow)
        introVideo.addEventListener('ended', () => {
            const section2 = document.getElementById('section-2');
            section2.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Intersection Observer to manage video resources and playback
    const observerOptions = {
        threshold: 0.5 // Trigger when 50% visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Handle Main Intro Video
            if (entry.target.id === 'section-1') {
                if (!entry.isIntersecting) {
                    // Pause if scrolled away
                    if (!introVideo.paused) introVideo.pause();
                }
            }
            
            // Handle Second Video Section
            if (entry.target.id === 'section-5') {
                const video = entry.target.querySelector('video');
                if (video) {
                    if (entry.isIntersecting) {
                        video.play().catch(e => console.log('Autoplay prevented', e));
                    } else {
                        video.pause();
                    }
                }
            }
        });
    }, observerOptions);

    // Observe video sections
    const section1 = document.getElementById('section-1');
    const section5 = document.getElementById('section-5');
    
    if (section1) observer.observe(section1);
    if (section5) observer.observe(section5);
    
    // Add smooth scrolling for index links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});