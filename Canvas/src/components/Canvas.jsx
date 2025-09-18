// Canvas.jsx
import React from 'react';
import { ComponentRenderer } from './ComponentRenderer';

export const Canvas = ({ 
  components, 
  selectedComponent, 
  onDrop, 
  onDragOver, 
  onComponentClick 
}) => {
  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm">
        <h1 className="text-3xl font-semibold text-gray-900">Page Builder</h1>
        <p className="text-gray-600 mt-1">Drag components from the sidebar to build your page</p>
      </div>
      
      {/* Canvas Area */}
      <div className="p-8">
        <div 
          className="min-h-[500px] bg-white border-2 border-dashed border-gray-300 rounded-xl p-8 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-200"
          onDragOver={onDragOver}
          onDrop={onDrop}
        >
          {components.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <div className="bg-gray-100 rounded-full p-6 mb-4">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <p className="text-lg font-medium mb-2">Start Building</p>
              <p className="text-sm text-gray-400">Drag and drop components here to get started</p>
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <ComponentRenderer 
                component={components[0]}
                isSelected={selectedComponent?.id === components[0].id}
                onClick={() => onComponentClick(components[0])}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};