import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';

const AirlineLogos = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const airlineLogos = [
    {
      name: "Delta Airlines",
      url: "https://content.r9cdn.net/rimg/provider-logos/airlines/v/DL.png?crop=false&width=108&height=92&fallback=default1.png&_v=02a9af26513d796d51e54147426d15b5"
    },
    {
      name: "Qatar Airways", 
      url: "https://content.r9cdn.net/rimg/provider-logos/airlines/v/QR.png?crop=false&width=108&height=92&fallback=default2.png&_v=be0f8c67c82c1283165869b3d092292f"
    },
    {
      name: "Agoda Flights",
      url: "https://content.r9cdn.net/rimg/provider-logos/airlines/v/AGODAFLIGHTS.png?crop=false&width=108&height=92&fallback=default1.png&_v=f03282fa0de5e32884f896b9fefb109e"
    },
    {
      name: "American Airlines",
      url: "https://content.r9cdn.net/rimg/provider-logos/airlines/v/AA.png?crop=false&width=108&height=92&fallback=default2.png&_v=8c6d0e40bdbaad9c51e737b05c12347f"
    },
    {
      name: "Etihad Airways",
      url: "https://content.r9cdn.net/rimg/provider-logos/airlines/v/EY.png?crop=false&width=108&height=92&fallback=default3.png&_v=09081ef33ef8189db98ceb290f923187"
    }
  ];

  // Auto-rotate slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % airlineLogos.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [airlineLogos.length]);

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center',
      gap: 2,
      p: 3,
      borderRadius: 2,
      backgroundColor: 'white',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      maxWidth: 400
    }}>
      {/* Airline Logos Carousel */}
      <Box sx={{ 
        position: 'relative',
        width: '100%',
        height: 60,
        overflow: 'hidden',
        borderRadius: 1,
        backgroundColor: '#f8f9fa',
        border: '1px solid #e0e0e0'
      }}>
        <Box sx={{
          display: 'flex',
          transition: 'transform 0.5s ease-in-out',
          transform: `translateX(-${currentSlide * 100}%)`,
          height: '100%'
        }}>
          {airlineLogos.map((airline, index) => (
            <Box
              key={index}
              sx={{
                minWidth: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                p: 2
              }}
            >
              {airlineLogos.slice(index, index + 3).map((logo, logoIndex) => (
                <Box
                  key={logoIndex}
                  sx={{
                    width: 80,
                    height: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'white',
                    borderRadius: 1,
                    border: '1px solid #e0e0e0',
                    overflow: 'hidden'
                  }}
                >
                  <img
                    src={logo.url}
                    alt={logo.name}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      objectFit: 'contain'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>

      {/* Slide Indicators */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        {airlineLogos.map((_, index) => (
          <Box
            key={index}
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: currentSlide === index ? '#ff6600' : '#ccc',
              transition: 'background-color 0.3s ease'
            }}
          />
        ))}
      </Box>

      {/* Text Content */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          fontSize: "18px",
          color: "#333",
          textAlign: 'center',
          mb: 1
        }}
      >
        Save when you compare
      </Typography>
      
      <Typography
        variant="body2"
        sx={{
          color: "#666",
          fontSize: "14px",
          textAlign: 'center',
          opacity: 0.8
        }}
      >
        More deals. More sites. One search
      </Typography>
    </Box>
  );
};

export default AirlineLogos; 