import React, { useEffect, useRef } from 'react';

export const ScrollAnimation: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false }); // optimize context
        if (!ctx) return;

        const frameCount = 313;
        const currentFrame = (index: number) => (
            `/frames_hq/frame-${(index + 1).toString().padStart(3, '0')}.jpg`
        );

        const images: HTMLImageElement[] = [];
        
        const preloadImages = () => {
            for (let i = 0; i < frameCount; i++) {
                const img = new Image();
                // Priority hints can help network fetching
                (img as any).fetchPriority = i < 10 ? 'high' : 'low';
                img.src = currentFrame(i);
                images.push(img);
            }
        };
        preloadImages();

        const resizeCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
        };
        resizeCanvas();

        const drawImage = (img: HTMLImageElement) => {
            if (!img || !img.complete || img.naturalWidth === 0) return;
            const scale = Math.max(window.innerWidth / img.width, window.innerHeight / img.height);
            const x = (window.innerWidth / 2) - (img.width / 2) * scale;
            const y = (window.innerHeight / 2) - (img.height / 2) * scale;
            
            // Using fillRect is sometimes faster than clearRect
            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        images[0].onload = () => {
            drawImage(images[0]);
        };

        let currentFrameIndex = 0;
        let ticking = false;

        const updateImage = (index: number) => {
            if (images[index]) {
                // If the image is loaded, draw it. 
                // If it's not loaded yet, wait for it to load before drawing.
                if (images[index].complete) {
                    drawImage(images[index]);
                } else {
                    images[index].onload = () => drawImage(images[index]);
                }
            }
        };

        const handleScroll = () => {
            const scrollTop = document.documentElement.scrollTop;
            const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
            const scrollFraction = maxScrollTop > 0 ? scrollTop / maxScrollTop : 0;
            const frameIndex = Math.min(
                frameCount - 1,
                Math.ceil(scrollFraction * (frameCount - 1))
            );
            
            if (currentFrameIndex !== frameIndex) {
                currentFrameIndex = frameIndex;
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        updateImage(currentFrameIndex);
                        ticking = false;
                    });
                    ticking = true;
                }
            }
        };

        const handleResize = () => {
            resizeCanvas();
            updateImage(currentFrameIndex);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas 
            ref={canvasRef} 
            className="fixed top-0 left-0 w-screen h-screen object-cover -z-10 pointer-events-none"
            style={{ willChange: 'transform' }} // Hints browser to hardware accelerate
        />
    );
};
