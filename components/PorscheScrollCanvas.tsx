"use client";

import { useRef, useEffect, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface PorscheScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function PorscheScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: PorscheScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Preload Images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            // Filename format: ezgif-frame-001.jpg
            const filename = `ezgif-frame-${i.toString().padStart(3, "0")}.jpg`;
            img.src = `${imageFolderPath}/${filename}`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [totalFrames, imageFolderPath]);

    // Draw Frame to Canvas
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Handle Retina displays
        const dpr = window.devicePixelRatio || 1;

        // Set canvas size to match visual size * dpr
        // We do this only once or on resize usually, but here for simplicity and responsiveness
        // we want to ensure it matches the container.
        // However, repeatedly setting width/height clears canvas, which is fine for drawing frame.

        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        // Scale context for dpr
        // ctx.scale(dpr, dpr); // Not needed if we draw image to full canvas.wdith/height

        // Clear
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw Image - Contain
        const img = images[index];

        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            // Canvas is wider than image
            drawHeight = canvas.height;
            drawWidth = img.width * (canvas.height / img.height);
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Canvas is taller than image
            drawWidth = canvas.width;
            drawHeight = img.height * (canvas.width / img.width);
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Subscribe to Scroll Updates
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;

        // Map 0-1 to 0-(totalFrames-1)
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial Render when loaded
    useEffect(() => {
        if (isLoaded) {
            // Render initial frame (0)
            // If scroll is already somewhere, it will update via event, but if 0 it needs initial draw
            const currentProgress = scrollYProgress.get();
            const frameIndex = Math.min(
                totalFrames - 1,
                Math.floor(currentProgress * totalFrames)
            );
            renderFrame(frameIndex);
        }
    }, [isLoaded, scrollYProgress, totalFrames]); // renderFrame dependency omitted as it is stable closure-wise or we can useCallback it, but basic version works.

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-contain"
            style={{ opacity: isLoaded ? 1 : 0, transition: "opacity 0.5s ease-in" }}
        />
    );
}
