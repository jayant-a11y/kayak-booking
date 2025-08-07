// Simple test to verify search functionality
import { searchFlights } from './src/utils/flightSearchUtils.js';

// Test search criteria
const testSearchCriteria = {
  from: ["London (LON)"],
  to: ["Manchester (MAN)"],
  departureDate: "2024-10-11",
  returnDate: "2024-11-26",
  tripType: "Round-trip",
  cabin: "Economy",
  adults: 1
};

console.log("Testing search with criteria:", testSearchCriteria);

try {
  const results = searchFlights(testSearchCriteria);
  console.log("Search results:", results);
  console.log("Number of results:", results.length);
  
  if (results.length > 0) {
    console.log("First result:", results[0]);
  }
} catch (error) {
  console.error("Search test failed:", error);
} 