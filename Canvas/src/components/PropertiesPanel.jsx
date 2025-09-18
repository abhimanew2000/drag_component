// PropertiesPanel.jsx
import React from 'react';

export const PropertiesPanel = ({ selectedComponent, onUpdateProperty }) => {
  // Helper function to render property inputs recursively
  const renderPropertyInputs = (obj, parentPath = '') => {
    return Object.keys(obj).map(key => {
      const value = obj[key];
      const fullPath = parentPath ? `${parentPath}.${key}` : key;
      
      // If it's an object (but not an array), render it as a section
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        return (
          <div key={fullPath} className="mb-4 p-3 bg-gray-50 rounded">
            <h4 className="font-medium text-gray-700 mb-2 capitalize">
              {key.replace(/([A-Z])/g, ' $1')}:
            </h4>
            <div className="space-y-2 ml-2">
              {renderPropertyInputs(value, fullPath)}
            </div>
          </div>
        );
      }
      
      // If it's an array, show it as JSON for now
      if (Array.isArray(value)) {
        return (
          <div key={fullPath}>
            <label className="block text-sm font-medium mb-1 capitalize">
              {key.replace(/([A-Z])/g, ' $1')}:
            </label>
            <textarea
              value={JSON.stringify(value, null, 2)}
              onChange={(e) => {
                try {
                  const parsed = JSON.parse(e.target.value);
                  onUpdateProperty(fullPath, parsed);
                } catch (err) {
                  // Invalid JSON, don't update
                }
              }}
              className="w-full p-2 border rounded text-xs font-mono"
              rows="4"
            />
          </div>
        );
      }
      
      // Regular input for primitive values
      return (
        <div key={fullPath}>
          <label className="block text-sm font-medium mb-1 capitalize">
            {key.replace(/([A-Z])/g, ' $1')}:
          </label>
          {key.includes('color') || key.includes('Color') || key.includes('background') || key.includes('Background') ? (
            <input
              type="color"
              value={value || '#ffffff'}
              onChange={(e) => onUpdateProperty(fullPath, e.target.value)}
              className="w-full p-2 border rounded"
            />
          ) : key === 'content' && selectedComponent.type !== 'button' ? (
            <textarea
              value={value || ''}
              onChange={(e) => onUpdateProperty(fullPath, e.target.value)}
              className="w-full p-2 border rounded"
              rows="3"
            />
          ) : typeof value === 'number' ? (
            <input
              type="number"
              value={value || ''}
              onChange={(e) => onUpdateProperty(fullPath, parseInt(e.target.value) || 0)}
              className="w-full p-2 border rounded"
            />
          ) : typeof value === 'boolean' ? (
            <select
              value={value ? 'true' : 'false'}
              onChange={(e) => onUpdateProperty(fullPath, e.target.value === 'true')}
              className="w-full p-2 border rounded"
            >
              <option value="true">True</option>
              <option value="false">False</option>
            </select>
          ) : (
            <input
              type="text"
              value={value || ''}
              onChange={(e) => onUpdateProperty(fullPath, e.target.value)}
              className="w-full p-2 border rounded"
            />
          )}
        </div>
      );
    });
  };

  if (!selectedComponent) {
    return (
      <div className="w-80 bg-white border-l p-4">
        <h2 className="text-xl font-bold mb-4">Properties</h2>
        <p className="text-gray-500">Select a component to edit properties</p>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white border-l p-4 overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">Properties</h2>
      
      <div className="mb-4 p-3 bg-blue-50 rounded">
        <p className="font-semibold">Selected: {selectedComponent.type}</p>
      </div>
      
      <div className="mb-4 p-3 bg-gray-900 text-green-400 rounded text-xs">
        <pre>{JSON.stringify(selectedComponent.props, null, 2)}</pre>
      </div>

      <div className="space-y-3">
        {renderPropertyInputs(selectedComponent.props)}

        <button
          onClick={() => console.log('Component Props:', selectedComponent.props)}
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          Log to Console
        </button>
      </div>
    </div>
  );
};