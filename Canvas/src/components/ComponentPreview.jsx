// ComponentPreview.jsx
import React from 'react';

export const ComponentPreview = ({ componentDef }) => {
  const previewProps = { ...componentDef.defaultProps };
  
  switch (componentDef.id) {
    case 'card':
      return (
        <div 
          className="rounded-lg shadow-sm border border-gray-200 bg-white w-full max-w-xs"
          style={{
            ...previewProps.styles,
            padding: '12px'
          }}
        >
          <h3 
            className="font-semibold mb-2 text-sm"
            style={{
              color: previewProps.typography?.titleColor || '#1f2937'
            }}
          >
            {previewProps.title || 'Sample Card'}
          </h3>
          <p 
            className="text-xs leading-relaxed"
            style={{
              color: previewProps.typography?.contentColor || '#6b7280'
            }}
          >
            {previewProps.content || 'Sample content'}
          </p>
        </div>
      );
    
    case 'button':
      return (
        <button 
          className="rounded-lg text-sm px-4 py-2 font-medium transition-colors hover:opacity-80 w-full max-w-xs"
          style={{
            backgroundColor: previewProps.styles?.backgroundColor || '#3b82f6',
            color: previewProps.styles?.color || '#ffffff',
            fontWeight: previewProps.typography?.fontWeight || 500
          }}
        >
          {previewProps.text || 'Sample Button'}
        </button>
      );
    
    case 'text':
      return (
        <div 
          className="w-full max-w-xs p-2"
          style={{
            ...previewProps.styles,
            fontSize: '14px',
            color: previewProps.typography?.color || '#374151',
            lineHeight: previewProps.typography?.lineHeight || '1.5',
            fontWeight: previewProps.typography?.fontWeight || 400,
            textAlign: previewProps.typography?.textAlign || 'left'
          }}
        >
          {previewProps.content || 'Sample text content'}
        </div>
      );
    
    case 'table':
      return (
        <div className="w-full max-w-xs overflow-hidden">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {previewProps.columns?.slice(0, 2).map((column, index) => (
                    <th 
                      key={index}
                      className="px-2 py-1 text-left font-medium text-gray-700"
                    >
                      {column.label?.substring(0, 6) || 'Column'}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[1, 2].map((rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-gray-50">
                    {previewProps.columns?.slice(0, 2).map((column, colIndex) => (
                      <td 
                        key={colIndex}
                        className="px-2 py-1 text-gray-600"
                      >
                        Row {rowIndex}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    
    default:
      return (
        <div className="w-full max-w-xs h-16 bg-gray-100 border border-gray-200 rounded-lg flex items-center justify-center">
          <span className="text-sm text-gray-500">Unknown Component</span>
        </div>
      );
  }
};