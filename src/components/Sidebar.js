import React from "react";

function Sidebar({ open, onClose, sidebarItems, iconMap }) {
  // Compact icon map: override icon size to 18 and color
  const compactIconMap = {};
  Object.keys(iconMap).forEach(key => {
    if (iconMap[key] && iconMap[key].type) {
      compactIconMap[key] = React.cloneElement(iconMap[key], { size: 18, color: '#7b8a92' });
    } else {
      compactIconMap[key] = iconMap[key];
    }
  });

  // Mini sidebar (icons only)
  const MiniSidebar = (
    <div
      style={{
        position: 'fixed',
        top: 64,
        left: 0,
        width: 56,
        height: `calc(100vh - 64px)` ,
        background: '#fff',
        boxShadow: '2px 0 16px #e3e7ea',
        zIndex: 2000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 12,
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12,
        overflowY: 'auto',
        cursor: 'pointer',
        transition: 'width 0.2s',
      }}
      onClick={onClose ? () => onClose(true) : undefined}
      aria-label="Open sidebar"
    >
      {sidebarItems.map((item, idx) => {
        if (item === 'divider') return null;
        const icon = item.label === 'English'
          ? <span style={{ fontSize: 18, display: 'flex', alignItems: 'center' }}><span role="img" aria-label="flag">🇺🇸</span></span>
          : React.cloneElement(compactIconMap[item.label] || <span />, { color: item.active ? '#222' : '#7b8a92' });
        return (
          <div
            key={item.label}
            style={{
              width: 40,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '8px 0',
              background: item.active ? '#f3f5f6' : 'none',
              borderRadius: 8,
            }}
          >
            {icon}
          </div>
        );
      })}
    </div>
  );

  // Full sidebar
  const SidebarDrawer = (
    <div style={{
      position: 'fixed',
      top: 64,
      left: 0,
      width: 220,
      height: `calc(100vh - 64px)` ,
      background: '#fff',
      boxShadow: '2px 0 16px #e3e7ea',
      zIndex: 2000,
      display: 'flex',
      flexDirection: 'column',
      paddingTop: 12,
      borderTopRightRadius: 12,
      borderBottomRightRadius: 12,
      overflowY: 'auto',
      transition: 'transform 0.2s',
      transform: open ? 'translateX(0)' : 'translateX(-100%)',
    }}>
      <button
        onClick={onClose}
        style={{ position: 'absolute', top: 10, right: 10, background: 'none', border: 'none', fontSize: 22, color: '#888', cursor: 'pointer', padding: 0 }}
        aria-label="Close sidebar"
      >
        ×
      </button>
      <div style={{ width: '100%', padding: '0 0 0 14px', marginBottom: 6 }}>
        {sidebarItems.map((item, idx) => {
          if (item === 'divider') {
            return <div key={idx} style={{ width: '90%', height: 1, background: '#e3e7ea', margin: '18px 0' }} />;
          }
          // Truncate long text
          const labelStyle = {
            flex: 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            fontWeight: item.active ? 500 : 400,
            color: item.active ? '#222' : '#7b8a92',
            fontSize: 15,
          };
          // Icon color
          const icon = item.label === 'English'
            ? <span style={{ fontSize: 18, marginRight: 0, display: 'flex', alignItems: 'center' }}><span role="img" aria-label="flag">🇺🇸</span></span>
            : React.cloneElement(compactIconMap[item.label] || <span />, { color: item.active ? '#222' : '#7b8a92' });
          return (
            <div key={item.label} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 40, // increased gap between icon and text
              padding: '7px 0 7px 0',
              background: item.active ? '#f3f5f6' : 'none',
              borderRadius: 8,
              marginBottom: 0,
              position: 'relative',
              minHeight: 32,
              cursor: 'pointer',
            }}>
              <div style={{ width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {icon}
              </div>
              <span style={labelStyle}>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  // Overlay for closing sidebar (only when open)
  const SidebarOverlay = open ? (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 64,
        left: 0,
        width: '100vw',
        height: `calc(100vh - 64px)` ,
        background: 'rgba(0,0,0,0.13)',
        zIndex: 1000,
      }}
    />
  ) : null;

  return (
    <>
      {SidebarOverlay}
      {open ? SidebarDrawer : MiniSidebar}
    </>
  );
}

export default Sidebar; 