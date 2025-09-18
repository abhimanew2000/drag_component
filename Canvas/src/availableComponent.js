 export const availableComponents = [
    { 
      id: 'card', 
      name: 'Card', 
      icon: '🃏',
      defaultProps: {
        title: 'Card Title',
        content: 'This is card content',
        styles: {
          margin: '16px',
          padding: '16px',
          backgroundColor: '#f3f4f6',
          borderRadius: '8px',
          border: '1px solid #ccc'
        },
        typography: {
          titleFontSize: '18px',
          contentFontSize: '14px',
          titleColor: '#000000',
          contentColor: '#666666'
        }
      }
    },
    { 
      id: 'button', 
      name: 'Button', 
      icon: '🔘',
      defaultProps: {
        text: 'Click Me',
        styles: {
          padding: '8px 16px',
          margin: '8px',
          backgroundColor: '#3b82f6',
          color: '#ffffff',
          borderRadius: '4px',
          border: 'none'
        },
        typography: {
          fontSize: '14px',
          fontWeight: '500'
        },
        hover: {
          backgroundColor: '#2563eb'
        }
      }
    },
    { 
      id: 'text', 
      name: 'Text', 
      icon: '📝',
      defaultProps: {
        content: 'This is some text',
        styles: {
          padding: '8px',
          margin: '8px'
        },
        typography: {
          fontSize: '16px',
          color: '#000000',
          lineHeight: '1.5',
          fontWeight: 'normal',
          textAlign: 'left'
        }
      }
    },
    { 
      id: 'table', 
      name: 'Table', 
      icon: '📊',
      defaultProps: {
        columns: [
          { key: 'id', label: 'ID', readOnly: true },
          { key: 'name', label: 'Full Name', editable: true },
          { key: 'username', label: 'Username', editable: true },
          { key: 'email', label: 'Email', editable: true },
          { key: 'phone', label: 'Phone', readOnly: true },
          { key: 'website', label: 'Website', disabled: true }
        ],
        styles: {
          margin: '16px',
          padding: '16px',
          border: '1px solid #ccc',
          borderRadius: '8px'
        },
        table: {
          styles: {
            container: 'min-w-full border border-gray-300',
            header: {
              row: 'bg-gray-100',
              cell: 'border px-4 py-2 text-left'
            },
            body: {
              row: 'hover:bg-gray-50',
              cell: 'border px-4 py-2'
            }
          },
          actions: {
            enabled: true,
            columnLabel: 'Actions',
            styles: {
              container: 'flex gap-2',
              cell: 'border px-2 py-1'
            },
            buttons: [
              {
                type: 'edit',
                label: 'Edit',
                action: 'edit',
                styles: {
                  base: 'px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm',
                  background: '#3b82f6',
                  color: '#fff',
                  hoverBackground: '#2563eb'
                }
              },
              {
                type: 'delete',
                label: 'Delete',
                action: 'delete',
                styles: {
                  base: 'px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm',
                  background: '#ef4444',
                  color: '#fff',
                  hoverBackground: '#dc2626'
                }
              }
            ]
          }
        }
      }
    }
  ];