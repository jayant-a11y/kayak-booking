import React from "react";
import { Box, Typography, Paper, Divider, Button } from "@mui/material";
import { createPortal } from "react-dom";
import PassengerCounter from "./PassengerCounter";
import {
  PASSENGER_TYPES,
  CABIN_CLASSES,
} from "../constants/flightSearchConstants";

const PassengerMenu = ({
  anchorEl,
  open,
  onClose,
  // Passenger state
  adults,
  setAdults,
  students,
  setStudents,
  seniors,
  setSeniors,
  youths,
  setYouths,
  childrenCount,
  setChildrenCount,
  toddlers,
  setToddlers,
  infants,
  setInfants,
  // Cabin state
  cabin,
  setCabin,
  // Flight segments for updating cabin
  flightSegments,
  setFlightSegments,
  // Context prop to detect if on result page
  isResultPage = false,
}) => {
  // Add click outside handler
  React.useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event) => {
      // Check if click is outside the passenger menu
      const passengerMenuElement = document.querySelector('[data-passenger-menu]');
      if (passengerMenuElement && !passengerMenuElement.contains(event.target)) {
        // Also check if click is outside the anchor element
        if (anchorEl && !anchorEl.contains(event.target)) {
          onClose();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open, anchorEl, onClose]);

  const passengerStates = {
    adults: { value: adults, setter: setAdults },
    students: { value: students, setter: setStudents },
    seniors: { value: seniors, setter: setSeniors },
    youths: { value: youths, setter: setYouths },
    children: { value: childrenCount, setter: setChildrenCount },
    toddlers: { value: toddlers, setter: setToddlers },
    infants: { value: infants, setter: setInfants },
  };

  if (!open || !anchorEl) return null;

  const rect = anchorEl.getBoundingClientRect();
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

  // Calculate available space for result page overflow handling
  const viewportHeight = window.innerHeight;
  const menuHeight = 600; // Approximate height of the menu
  const spaceBelow = viewportHeight - rect.bottom;
  
  // Always position below the anchor, but handle overflow with scrolling
  let topPosition;
  let maxHeight;
  
  if (isResultPage) {
    // Always position below the field
    topPosition = rect.bottom + scrollTop + 4;
    
    // If there's not enough space below, limit the height and add scrolling
    if (spaceBelow < menuHeight) {
      maxHeight = Math.max(200, spaceBelow - 20); // Minimum 200px height, with 20px margin
    } else {
      maxHeight = menuHeight;
    }
  } else {
    // Default positioning for other pages
    topPosition = rect.bottom + scrollTop + 4;
    maxHeight = menuHeight;
  }

  const passengerMenuContent = (
    <Paper
      data-passenger-menu
      onClick={(e) => e.stopPropagation()}
      sx={{
        position: "absolute",
        top: topPosition,
        right: isResultPage ? rect.right + scrollLeft : (rect.right + scrollLeft - 630), // Align right edge of dropdown with right edge of button
        zIndex: 9999,
        borderRadius: 2,
        boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        p: 0,
        backgroundColor: "white",
        border: "1px solid #e0e0e0",
        width: "400px",
        maxWidth: '400px',
        overflowY: 'hidden',
        maxHeight: isResultPage ? `${maxHeight}px` : '600px',
        "&:hover": {
          overflowY: 'auto',
        },
        mt: 0, // Remove margin top since we're always positioning below
        // Prevent overflow to the right on result page
        ...(isResultPage && {
          maxWidth: 'calc(100vw - 20px)',
          right: '300px',
          marginTop: '10px',
          left: 'auto',
        }),
       
      }}
    >
      <Box sx={{ p: 2.5 }}>
        {/* Travelers Section */}
        <Typography
          variant="h6"
          sx={{ 
            fontWeight: 600, 
            fontSize: "16px", 
            mb: 2.5, 
            color: "#333",
            fontFamily: "inherit"
          }}
        >
          Travelers
        </Typography>

        {PASSENGER_TYPES.map((passengerType) => (
          <PassengerCounter
            key={passengerType.key}
            label={passengerType.label}
            subtitle={passengerType.subtitle}
            value={passengerStates[passengerType.key].value}
            setValue={passengerStates[passengerType.key].setter}
            min={passengerType.min}
            max={passengerType.max}
          />
        ))}

        <Divider sx={{ my: 2.5 }} />

        {/* Cabin Class Section */}
        <Typography
          variant="h6"
          sx={{ 
            fontWeight: 600, 
            fontSize: "16px", 
            mb: 2.5, 
            color: "#333",
            fontFamily: "inherit"
          }}
        >
          Cabin class
        </Typography>

        <Box sx={{ display: "flex", gap: 1.5 , flexWrap: 'wrap'}}>
          {CABIN_CLASSES.map((classType) => (
            <Button
              key={classType}
              variant={cabin === classType ? "contained" : "outlined"}
              onClick={() => {
                setCabin(classType);
                // Update cabin for all segments
                setFlightSegments(
                  flightSegments.map((segment) => ({
                    ...segment,
                    cabin: classType,
                  }))
                );
              }}
              sx={{
                cursor: "pointer",
                backgroundColor: cabin === classType ? "#f0f0f0" : "transparent",
                color: "#333",
                border: cabin === classType ? "1px solid #333" : "1px solid #ccc",
                borderRadius: 1.5,
                px: 2,
                py: 1,
                fontSize: "13px",
                fontWeight: 500,
                textTransform: "none",
                minWidth: "100px",
                height: "32px",
                "&:hover": {
                  backgroundColor: cabin === classType ? "#e0e0e0" : "#f5f5f5",
                  border: cabin === classType ? "1px solid #333" : "1px solid #ccc",
                },
                "&.MuiButton-contained": {
                  backgroundColor: "#f0f0f0",
                  color: "#333",
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: "#e0e0e0",
                    boxShadow: "none"
                  }
                }
              }}
            >
              {classType}
            </Button>
          ))}
        </Box>
      </Box>
    </Paper>
  );

  return createPortal(passengerMenuContent, document.body);
};

export default PassengerMenu;
