'use client';

import Script from 'next/script';
import React from 'react';

interface ARViewerProps {
    src: string;
    poster?: string;
    alt?: string;
}

export default function ARViewer({ src, poster, alt }: ARViewerProps) {
    return (
        <div className="w-full h-[400px] bg-gray-100 rounded-lg overflow-hidden relative">
            <Script
                type="module"
                src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.3.0/model-viewer.min.js"
            />
            {React.createElement('model-viewer', {
                src: src,
                poster: poster,
                alt: alt || 'A 3D model',
                'camera-controls': true,
                'auto-rotate': true,
                ar: true,
                'ar-modes': 'webxr scene-viewer quick-look',
                style: { width: '100%', height: '100%' },
                children: React.createElement('div', {
                    slot: 'ar-button',
                    className: 'absolute bottom-4 right-4'
                }, React.createElement('button', {
                    className: 'bg-black text-white px-4 py-2 rounded-md text-sm font-medium shadow-lg hover:bg-gray-800 transition-colors'
                }, 'View in AR'))
            })}
        </div>
    );
}
