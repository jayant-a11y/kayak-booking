import React from "react";
import { useNavigate } from "react-router-dom";
import CompactSearchBar from "./CompactSearchBar";

function Header({ showSearchBar = false, searchBarProps = {}, isResultPage = false }) {
  const navigate = useNavigate();

  return (
    <header style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0.5rem 2rem 0.5rem 2rem",
      background: "#fff",
      boxShadow: "0 1px 0 #eee",
      minHeight: 64,
      position: 'sticky',
      top: 0,
      zIndex: isResultPage ? 100 : 10000,
    }}>
      {/* Left: Logo and menu */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <button
          style={{ background: "none", border: "none", padding: 0, marginRight: 16, cursor: "pointer", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center" }}
          aria-label="Open menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="5" width="24" height="2" rx="1" fill="#111" />
            <rect y="11" width="24" height="2" rx="1" fill="#111" />
            <rect y="17" width="24" height="2" rx="1" fill="#111" />
          </svg>
        </button>
        <button
          style={{ width: 125, height: 24, background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          aria-label="Go to landing page"
          onClick={() => navigate('/')}
        >
          <svg width="100%" height="100%" viewBox="0 0 125 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation" style={{ width: "inherit", height: "inherit", lineHeight: "inherit", color: "inherit" }}><path fillRule="evenodd" clipRule="evenodd" d="M0 24h23.936V0H0v24zm25.266 0h23.936V0H25.266v24zm49.202 0H50.532V0h23.936v24zm1.33 0h23.936V0H75.798v24zM125 24h-23.936V0H125v24z" fill="#FF690F"></path><path fillRule="evenodd" clipRule="evenodd" d="M10.287 11.549V6H7.38v12h2.907v-5.548L13.348 18h3.208l-3.33-6 3.33-6h-3.208l-3.061 5.549zm24.785 4.724L34.552 18h-3.104l3.947-12h3.696l3.93 12h-3.194l-.52-1.727h-4.235zm2.117-6.837l-1.4 4.48h2.8l-1.4-4.48zM63.98 18h-2.906v-5.29L57.144 6h3.463l1.938 3.688L64.447 6h3.409l-3.876 6.71V18zm21.624-1.727L85.084 18h-3.105l3.948-12h3.696l3.93 12h-3.194l-.52-1.727h-4.235zm2.117-6.837l-1.4 4.48h2.8l-1.4-4.48zm23.63 2.113V6h-2.907v12h2.907v-5.548L114.412 18h3.208l-3.33-6 3.33-6h-3.208l-3.061 5.549z" fill="#FAFAFC"></path></svg>
        </button>
      </div>
      
      {/* Center: Compact Search Bar */}
      {showSearchBar && (
        <div style={{ 
          flex: 1, 
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center", 
          minWidth: 0, 
          margin: "0 64px",
        }}>
          <CompactSearchBar
            {...searchBarProps}
            onSwap={(swappedData) => {
              // Handle swap functionality - pass to parent callback if provided
              if (searchBarProps.onSwap) {
                searchBarProps.onSwap(swappedData);
              }
              console.log("Swapped:", swappedData);
            }}
            onFieldClick={(field) => {
              // Handle field click - pass to parent callback if provided
              if (searchBarProps.onFieldClick) {
                searchBarProps.onFieldClick(field);
              }
              console.log("Field clicked:", field);
            }}
            onSubmit={(data) => {
              // Handle submit - pass to parent callback if provided
              if (searchBarProps.onSubmit) {
                searchBarProps.onSubmit(data);
              }
              console.log("Submit:", data);
            }}
            isResultPage={searchBarProps.isResultPage}
          />
        </div>
      )}
      
      {/* Right: Favorite and User */}
      <div style={{ display: "flex", alignItems: "center", gap: 24, marginLeft: 16 }}>
        <button style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }} aria-label="Favorites">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 25s-8.5-6.7-8.5-12.1C5.5 8.1 8.4 5 12 5c1.7 0 3.3.8 4 2.1C16.7 5.8 18.3 5 20 5c3.6 0 6.5 3.1 6.5 7.9C22.5 18.3 14 25 14 25z" fill="#181A1B" />
          </svg>
        </button>
        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#e9edf0", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 20, color: "#181A1B" }}>
          R
        </div>
      </div>
    </header>
  );
}

export default Header; 