import React, { useEffect, useRef } from 'react';

export const ScrollAnimation: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const frameCount = 313;
        const currentFrame = (index: number) => (
            `/frames_hq/frame-${(index + 1).toString().padStart(3, '0')}.jpg`
        );

        const preloadImages = () => {
            for (let i = 1; i < frameCount; i++) {
                const img = new Image();
                img.src = currentFrame(i);
            }
        };

        const img = new Image();
        img.src = currentFrame(0);

        const resizeCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
        };
        resizeCanvas();

        const drawImage = () => {
            const scale = Math.max(window.innerWidth / img.width, window.innerHeight / img.height);
            const x = (window.innerWidth / 2) - (img.width / 2) * scale;
            const y = (window.innerHeight / 2) - (img.height / 2) * scale;
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        img.onload = () => {
            drawImage();
        };

        const updateImage = (index: number) => {
            img.src = currentFrame(index);
            if (img.complete) {
                drawImage();
            } else {
                img.onload = () => drawImage();
            }
        };

        const handleScroll = () => {
            const scrollTop = document.documentElement.scrollTop;
            const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
            const scrollFraction = maxScrollTop > 0 ? scrollTop / maxScrollTop : 0;
            const frameIndex = Math.min(
                frameCount - 1,
                Math.ceil(scrollFraction * frameCount)
            );
            
            requestAnimationFrame(() => updateImage(frameIndex));
        };

        const handleResize = () => {
            resizeCanvas();
            drawImage();
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize);

        preloadImages();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas 
            ref={canvasRef} 
            className="fixed top-0 left-0 w-screen h-screen object-cover -z-10 pointer-events-none"
        />
    );
};
