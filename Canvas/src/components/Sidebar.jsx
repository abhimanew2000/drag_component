// Sidebar.jsx
import React from 'react';
import { ComponentPreview } from './ComponentPreview';
import { availableComponents } from '../availableComponent';

export const Sidebar = ({ onDragStart, onClose }) => {
  return (
    <div className="w-80 h-full bg-white border-r border-gray-200 shadow-xl flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Components</h2>
          <p className="text-sm text-gray-500 mt-1">Drag to canvas</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all duration-150 text-gray-500 hover:text-gray-700"
          aria-label="Close sidebar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      {/* Components Grid */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-1 gap-3">
          {availableComponents.map(component => (
            <div
              key={component.id}
              draggable
              onDragStart={(e) => onDragStart(e, component.id)}
              className="group cursor-move hover:shadow-md p-4 border border-gray-200 rounded-lg transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/30 bg-white"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm text-gray-700 capitalize group-hover:text-blue-700">
                  {component.id}
                </h3>
                <div className="text-gray-400 group-hover:text-blue-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              
              {/* Component Preview */}
              <div className="pointer-events-none transform scale-90 origin-top-left">
                <ComponentPreview componentDef={component} />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer */}
      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <p className="text-xs text-gray-500 text-center">
          {availableComponents.length} components available
        </p>
      </div>
    </div>
  );
};