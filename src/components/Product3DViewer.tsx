'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Product3DViewerProps {
    modelUrl?: string;
    productName: string;
    productImage: string;
}

export default function Product3DViewer({
    modelUrl,
    productName,
    productImage,
}: Product3DViewerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasThreeJs, setHasThreeJs] = useState(true);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

    useEffect(() => {
        // Check if Three.js is available
        if (typeof window !== 'undefined' && !(window as any).THREE) {
            setHasThreeJs(false);
            setIsLoading(false);
            return;
        }

        // If no model URL provided, disable 3D viewer
        if (!modelUrl) {
            setHasThreeJs(false);
            setIsLoading(false);
            return;
        }

        // Initialize Three.js scene
        const initThreeScene = async () => {
            try {
                const THREE = (window as any).THREE;

                if (!canvasRef.current) return;

                // Scene setup
                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(
                    75,
                    canvasRef.current.clientWidth / canvasRef.current.clientHeight,
                    0.1,
                    1000
                );
                const renderer = new THREE.WebGLRenderer({
                    canvas: canvasRef.current,
                    antialias: true,
                    alpha: true,
                });

                renderer.setSize(
                    canvasRef.current.clientWidth,
                    canvasRef.current.clientHeight
                );
                renderer.setClearColor(0xffffff, 0.1);

                // Lighting
                const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
                scene.add(ambientLight);

                const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
                directionalLight.position.set(5, 5, 5);
                scene.add(directionalLight);

                // Create a simple product cube as placeholder
                const geometry = new THREE.BoxGeometry(1, 1.5, 0.5);
                const material = new THREE.MeshPhongMaterial({
                    color: 0x9333ea,
                    shininess: 100,
                });
                const mesh = new THREE.Mesh(geometry, material);
                scene.add(mesh);

                camera.position.z = 2.5;

                // Mouse controls
                const onMouseDown = (e: MouseEvent) => {
                    setIsDragging(true);
                    setDragStart({ x: e.clientX, y: e.clientY });
                };

                const onMouseMove = (e: MouseEvent) => {
                    if (isDragging && canvasRef.current) {
                        const deltaX = e.clientX - dragStart.x;
                        const deltaY = e.clientY - dragStart.y;

                        setRotation((prev) => ({
                            x: prev.x + deltaY * 0.005,
                            y: prev.y + deltaX * 0.005,
                        }));

                        setDragStart({ x: e.clientX, y: e.clientY });
                    }
                };

                const onMouseUp = () => {
                    setIsDragging(false);
                };

                // Touch controls
                let touchStart = { x: 0, y: 0 };
                const onTouchStart = (e: TouchEvent) => {
                    touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                };

                const onTouchMove = (e: TouchEvent) => {
                    const deltaX = e.touches[0].clientX - touchStart.x;
                    const deltaY = e.touches[0].clientY - touchStart.y;

                    setRotation((prev) => ({
                        x: prev.x + deltaY * 0.005,
                        y: prev.y + deltaX * 0.005,
                    }));

                    touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                };

                canvasRef.current.addEventListener('mousedown', onMouseDown);
                canvasRef.current.addEventListener('mousemove', onMouseMove);
                canvasRef.current.addEventListener('mouseup', onMouseUp);
                canvasRef.current.addEventListener('touchstart', onTouchStart);
                canvasRef.current.addEventListener('touchmove', onTouchMove);

                // Animation loop
                const animate = () => {
                    requestAnimationFrame(animate);

                    // Apply smooth rotation
                    mesh.rotation.x = rotation.x;
                    mesh.rotation.y = rotation.y;

                    // Auto-rotate when not dragging
                    if (!isDragging) {
                        mesh.rotation.y += 0.002;
                    }

                    renderer.render(scene, camera);
                };

                animate();
                setIsLoading(false);

                // Cleanup
                return () => {
                    canvasRef.current?.removeEventListener('mousedown', onMouseDown);
                    canvasRef.current?.removeEventListener('mousemove', onMouseMove);
                    canvasRef.current?.removeEventListener('mouseup', onMouseUp);
                    canvasRef.current?.removeEventListener('touchstart', onTouchStart);
                    canvasRef.current?.removeEventListener('touchmove', onTouchMove);
                    renderer.dispose();
                };
            } catch (error) {
                console.error('Error initializing Three.js scene:', error);
                setHasThreeJs(false);
                setIsLoading(false);
            }
        };

        initThreeScene();
    }, [modelUrl, isDragging, dragStart, rotation]);

    // Fallback view if Three.js not available or no model
    if (!hasThreeJs || !modelUrl) {
        return (
            <motion.div
                className="w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-lg flex items-center justify-center overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <div className="text-center">
                    <div className="text-4xl mb-4">📦</div>
                    <p className="text-gray-600 dark:text-gray-400 font-medium mb-2">
                        {productName}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
                        3D view not available
                    </p>
                    <img
                        src={productImage}
                        alt={productName}
                        className="w-48 h-48 object-contain"
                    />
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            ref={containerRef}
            className="relative w-full bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-lg overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            {/* Loading spinner */}
            {isLoading && (
                <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-800/80 z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <div className="text-center">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                            className="inline-block"
                        >
                            <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full" />
                        </motion.div>
                        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                            Loading 3D Model...
                        </p>
                    </div>
                </motion.div>
            )}

            {/* Canvas */}
            <canvas
                ref={canvasRef}
                className="w-full h-full aspect-square cursor-grab active:cursor-grabbing"
                aria-label={`3D viewer for ${productName}`}
            />

            {/* Controls hint */}
            <motion.div
                className="absolute bottom-4 left-4 bg-black/60 text-white text-xs px-3 py-2 rounded-full pointer-events-none"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                Drag to rotate • Touch to pan
            </motion.div>

            {/* Product info */}
            <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-900 dark:text-white text-sm px-3 py-2 rounded-lg">
                <p className="font-medium">{productName}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">3D Preview</p>
            </div>
        </motion.div>
    );
}
