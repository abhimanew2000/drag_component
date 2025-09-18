// ComponentRenderer.jsx
import React from 'react';

export const ComponentRenderer = ({ component, isSelected, onClick }) => {
  const baseClasses = `cursor-pointer transition-all duration-200 ${
    isSelected 
      ? 'ring-2 ring-blue-500 ring-offset-2 shadow-lg' 
      : 'hover:shadow-md hover:ring-1 hover:ring-gray-300'
  }`;
  
  switch (component.type) {
    case 'card':
      return (
        <div 
          key={component.id}
          className={`${baseClasses} rounded-xl border border-gray-200 bg-white max-w-md`}
          style={{
            ...component.props.styles,
            padding: component.props.styles?.padding || '24px'
          }}
          onClick={onClick}
        >
          <h3 
            className="font-bold mb-3"
            style={{
              fontSize: component.props.typography?.titleFontSize || '20px',
              color: component.props.typography?.titleColor || '#1f2937'
            }}
          >
            {component.props.title || 'Card Title'}
          </h3>
          <p 
            className="leading-relaxed"
            style={{
              fontSize: component.props.typography?.contentFontSize || '16px',
              color: component.props.typography?.contentColor || '#6b7280'
            }}
          >
            {component.props.content || 'Card content goes here'}
          </p>
        </div>
      );
    
    case 'button':
      return (
        <button 
          key={component.id}
          className={`${baseClasses} rounded-lg px-6 py-3 font-medium transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2`}
          style={{
            backgroundColor: component.props.styles?.backgroundColor || '#3b82f6',
            color: component.props.styles?.color || '#ffffff',
            fontSize: component.props.typography?.fontSize || '16px',
            fontWeight: component.props.typography?.fontWeight || 500,
            ...component.props.styles
          }}
          onClick={onClick}
          onMouseEnter={(e) => {
            if (component.props.hover?.backgroundColor) {
              e.target.style.backgroundColor = component.props.hover.backgroundColor;
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = component.props.styles?.backgroundColor || '#3b82f6';
          }}
        >
          {component.props.text || 'Button Text'}
        </button>
      );
    
    case 'text':
      return (
        <div 
          key={component.id}
          className={`${baseClasses} rounded-lg p-4 max-w-2xl`}
          style={{
            ...component.props.styles,
            fontSize: component.props.typography?.fontSize || '16px',
            color: component.props.typography?.color || '#374151',
            lineHeight: component.props.typography?.lineHeight || '1.6',
            fontWeight: component.props.typography?.fontWeight || 400,
            textAlign: component.props.typography?.textAlign || 'left'
          }}
          onClick={onClick}
        >
          {component.props.content || 'Text content goes here'}
        </div>
      );
    
    case 'table':
      return (
        <div 
          key={component.id}
          className={`${baseClasses} rounded-xl bg-white border border-gray-200 overflow-hidden max-w-4xl`}
          style={component.props.styles}
          onClick={onClick}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  {component.props.columns?.map((column, index) => (
                    <th 
                      key={index}
                      className="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                    >
                      {column.label || `Column ${index + 1}`}
                    </th>
                  ))}
                  {component.props.table?.actions?.enabled && (
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      {component.props.table?.actions?.columnLabel || 'Actions'}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[1, 2, 3].map((rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-gray-50 transition-colors">
                    {component.props.columns?.map((column, colIndex) => (
                      <td 
                        key={colIndex}
                        className="px-6 py-4 text-sm text-gray-700"
                      >
                        Sample {column.key || column.label} {rowIndex}
                      </td>
                    ))}
                    {component.props.table?.actions?.enabled && (
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          {component.props.table?.actions?.buttons?.map((button, btnIndex) => (
                            <button
                              key={btnIndex}
                              className="px-3 py-1 text-xs font-medium rounded-md transition-colors hover:opacity-80"
                              style={{
                                backgroundColor: button.styles?.background || '#f3f4f6',
                                color: button.styles?.color || '#374151'
                              }}
                            >
                              {button.label || 'Action'}
                            </button>
                          ))}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    
    default:
      return (
        <div 
          key={component.id} 
          className={`${baseClasses} rounded-lg bg-gray-100 border border-gray-300 p-8 text-center`}
        >
          <span className="text-gray-500 font-medium">Unknown Component Type</span>
        </div>
      );
  }
};