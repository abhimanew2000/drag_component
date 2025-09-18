// // PageBuilder.jsx (Main Component)
// import React, { useState } from 'react';
// import { Sidebar } from '../components/Sidebar';
// import { Canvas } from '../components/Canvas';
// import { availableComponents } from '../availableComponent';

// export default function PageBuilder() {
//   const [components, setComponents] = useState([]);
//   const [selectedComponent, setSelectedComponent] = useState(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Added state for sidebar visibility

//   // Handle drag start from sidebar
//   const handleDragStart = (e, componentType) => {
//     e.dataTransfer.setData('componentType', componentType);
//   };

//   // Handle drag over canvas
//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };

//   // Handle drop on canvas
// // Handle drop on canvas
// const handleDrop = async (e) => {
//   e.preventDefault();
//   const componentType = e.dataTransfer.getData('componentType');

//   if (componentType) {
//     const componentDef = availableComponents.find(comp => comp.id === componentType);

//     const newComponent = {
//       id: Date.now(),
//       type: componentType,
//       props: { ...componentDef.defaultProps }
//     };

//     setComponents([newComponent]);
//     setSelectedComponent(newComponent);

//     console.log('Component Properties (Frontend):', newComponent.props);

//     // 👉 Pass to backend
//     try {
//       await fetch("http://127.0.0.1:8000/api/components/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           type: newComponent.type,
//           properties: newComponent.props,
//         }),
//       });
//       console.log("✅ Component passed to backend");
//     } catch (error) {
//       console.error("❌ Error passing component:", error);
//     }
//   }
// };


//   // Handle component selection
//   const handleComponentClick = (component) => {
//     setSelectedComponent(component);
//   };

//   // Update component property - handles nested properties
//   const updateProperty = (propertyPath, value) => {
//     if (!selectedComponent) return;
    
//     const updatedProps = { ...selectedComponent.props };
    
//     // Handle nested properties like "styles.margin" or "typography.fontSize"
//     if (propertyPath.includes('.')) {
//       const keys = propertyPath.split('.');
//       let current = updatedProps;
      
//       // Navigate to the nested object
//       for (let i = 0; i < keys.length - 1; i++) {
//         if (!current[keys[i]]) current[keys[i]] = {};
//         current = current[keys[i]];
//       }
      
//       // Set the final value
//       current[keys[keys.length - 1]] = value;
//     } else {
//       // Handle simple properties
//       updatedProps[propertyPath] = value;
//     }
    
//     const updatedComponent = { ...selectedComponent, props: updatedProps };
    
//     setComponents([updatedComponent]);
//     setSelectedComponent(updatedComponent);
//   };

//   // Toggle sidebar visibility
//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   return (
//     <div className="flex h-screen bg-gray-50">
//       {/* Hamburger Button */}
//       <button
//         onClick={toggleSidebar}
//         className="fixed top-4 left-4 z-50 p-2 bg-white border rounded-lg shadow-md hover:bg-gray-50 transition-all duration-300"
//         aria-label="Toggle sidebar"
//       >
//         <div className="w-6 h-6 flex flex-col justify-center space-y-1">
//           <div className="w-full h-0.5 bg-gray-600"></div>
//           <div className="w-full h-0.5 bg-gray-600"></div>
//           <div className="w-full h-0.5 bg-gray-600"></div>
//         </div>
//       </button>

//       {/* Sidebar with component previews */}
//       <div className={`transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-80' : 'w-0'} overflow-hidden`}>
//         <Sidebar 
//           onDragStart={handleDragStart}
//           onClose={toggleSidebar}
//         />
//       </div>

//       {/* Main Canvas */}
//       <div className="flex-1 transition-all duration-300">
//         <Canvas 
//           components={components}
//           selectedComponent={selectedComponent}
//           onDrop={handleDrop}
//           onDragOver={handleDragOver}
//           onComponentClick={handleComponentClick}
//         />
//       </div>

//       {/* Properties Panel */}
//       {/* <PropertiesPanel 
//         selectedComponent={selectedComponent}
//         onUpdateProperty={updateProperty}
//       /> */}
//     </div>
//   );
// }

// PageBuilder.jsx (Main Component)
import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Canvas } from '../components/Canvas';
import { availableComponents } from '../availableComponent';

export default function PageBuilder() {
  const [components, setComponents] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Handle drag start from sidebar
  const handleDragStart = (e, componentType) => {
    e.dataTransfer.setData('componentType', componentType);
  };

  // Handle drag over canvas
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Handle drop on canvas
  const handleDrop = async (e) => {
    e.preventDefault();
    const componentType = e.dataTransfer.getData('componentType');

    if (componentType) {
      const componentDef = availableComponents.find(comp => comp.id === componentType);

      const newComponent = {
        id: Date.now(),
        type: componentType,
        props: { ...componentDef.defaultProps }
      };

      setComponents([newComponent]);
      setSelectedComponent(newComponent);

      console.log('Component Properties (Frontend):', newComponent.props);

      // Pass to backend
      try {
        await fetch("http://127.0.0.1:8000/api/components/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: newComponent.type,
            properties: newComponent.props,
          }),
        });
        console.log("✅ Component passed to backend");
      } catch (error) {
        console.error("❌ Error passing component:", error);
      }
    }
  };

  // Handle component selection
  const handleComponentClick = (component) => {
    setSelectedComponent(component);
  };

  // Update component property - handles nested properties
  const updateProperty = (propertyPath, value) => {
    if (!selectedComponent) return;
    
    const updatedProps = { ...selectedComponent.props };
    
    // Handle nested properties like "styles.margin" or "typography.fontSize"
    if (propertyPath.includes('.')) {
      const keys = propertyPath.split('.');
      let current = updatedProps;
      
      // Navigate to the nested object
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }
      
      // Set the final value
      current[keys[keys.length - 1]] = value;
    } else {
      // Handle simple properties
      updatedProps[propertyPath] = value;
    }
    
    const updatedComponent = { ...selectedComponent, props: updatedProps };
    
    setComponents([updatedComponent]);
    setSelectedComponent(updatedComponent);
  };

  // Toggle sidebar visibility
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Hamburger Menu Button */}
      <button
        onClick={toggleSidebar}
        className={`fixed top-6 left-6 z-50 p-3 bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all duration-200 group ${
          isSidebarOpen ? 'shadow-xl bg-gray-50' : ''
        }`}
        aria-label="Toggle sidebar"
      >
        <div className="w-5 h-5 flex flex-col justify-center space-y-1">
          <div className={`w-full h-0.5 bg-gray-600 transition-all duration-200 ${
            isSidebarOpen ? 'rotate-45 translate-y-1' : ''
          }`}></div>
          <div className={`w-full h-0.5 bg-gray-600 transition-all duration-200 ${
            isSidebarOpen ? 'opacity-0' : ''
          }`}></div>
          <div className={`w-full h-0.5 bg-gray-600 transition-all duration-200 ${
            isSidebarOpen ? '-rotate-45 -translate-y-1' : ''
          }`}></div>
        </div>
      </button>

      {/* Sidebar with smooth transition */}
      <div className={`transition-all duration-300 ease-in-out ${
        isSidebarOpen ? 'w-80 opacity-100' : 'w-0 opacity-0'
      } overflow-hidden`}>
        <Sidebar 
          onDragStart={handleDragStart}
          onClose={toggleSidebar}
        />
      </div>

      {/* Main Canvas */}
      <div className={`flex-1 transition-all duration-300 ${
        isSidebarOpen ? 'ml-0' : 'ml-0'
      }`}>
        <Canvas 
          components={components}
          selectedComponent={selectedComponent}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onComponentClick={handleComponentClick}
        />
      </div>

      {/* Status indicator */}
      {selectedComponent && (
        <div className="fixed bottom-6 right-6 bg-white border border-gray-200 rounded-lg px-4 py-2 shadow-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">
              {selectedComponent.type} selected
            </span>
          </div>
        </div>
      )}
    </div>
  );
}