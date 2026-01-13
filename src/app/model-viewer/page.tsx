'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import the 3D viewer component to avoid SSR issues
const ModelViewer3D = dynamic(() => import('@/components/ModelViewer3D'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-96">
      <div className="text-lg text-gray-600">Loading 3D Viewer...</div>
    </div>
  )
});

export default function ModelViewerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">3D Model Viewer</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our interactive 3D robot companions. Choose from different models and interact with them in real-time.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Suspense fallback={
            <div className="bg-white rounded-2xl shadow-xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Initializing 3D Viewer...</p>
              </div>
            </div>
          }>
            <ModelViewer3D />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
