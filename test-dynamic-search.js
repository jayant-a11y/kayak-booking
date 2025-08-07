// Test file to demonstrate dynamic flight search from existing data files
import { 
  generateDynamicSearchResults, 
  generateRandomizedSearchResults,
  getAvailableRoutes,
  searchFlights 
} from './src/utils/flightSearchUtils.js';

// Test 1: Generate search results for LHR to MAN
console.log('=== Test 1: LHR to MAN Search ===');
const search1 = generateDynamicSearchResults('LHR', 'MAN', '2024-01-15');
console.log(`Found ${search1.totalResults} flights`);
console.log('Search ID:', search1.searchId);
search1.results.forEach(flight => {
  console.log(`${flight.airlineName} ${flight.flightNumber}: £${flight.price.economy}`);
});

// Test 2: Generate randomized results (different prices each time)
console.log('\n=== Test 2: Randomized Search Results ===');
const search2 = generateRandomizedSearchResults('LHR', 'MAN', '2024-01-15');
console.log(`Found ${search2.totalResults} flights with randomized prices`);
search2.results.forEach(flight => {
  console.log(`${flight.airlineName} ${flight.flightNumber}: £${flight.price.economy}`);
});

// Test 3: Get all available routes
console.log('\n=== Test 3: Available Routes ===');
const routes = getAvailableRoutes();
console.log('Available routes:', routes);

// Test 4: Search with filters
console.log('\n=== Test 4: Search with Filters ===');
const searchWithFilters = generateDynamicSearchResults('LHR', 'MAN', '2024-01-15', {
  maxPrice: 100,
  airlines: ['BA', 'U2'],
  stops: 0
});
console.log(`Found ${searchWithFilters.totalResults} flights with filters`);
searchWithFilters.results.forEach(flight => {
  console.log(`${flight.airlineName} ${flight.flightNumber}: £${flight.price.economy} (${flight.stops} stops)`);
});

// Test 5: Round-trip search
console.log('\n=== Test 5: Round-trip Search ===');
const roundTripSearch = searchFlights({
  from: 'LHR',
  to: 'MAN',
  departureDate: '2024-01-15',
  returnDate: '2024-01-20',
  tripType: 'Round-trip',
  cabin: 'Economy',
  adults: 2
});
console.log('Round-trip search results:', roundTripSearch);

// Test 6: Different dates (different results)
console.log('\n=== Test 6: Different Dates ===');
const mondaySearch = generateDynamicSearchResults('LHR', 'MAN', '2024-01-15'); // Monday
const fridaySearch = generateDynamicSearchResults('LHR', 'MAN', '2024-01-19'); // Friday
console.log(`Monday flights: ${mondaySearch.totalResults}`);
console.log(`Friday flights: ${fridaySearch.totalResults}`);

// Test 7: Non-existent route
console.log('\n=== Test 7: Non-existent Route ===');
const noResults = generateDynamicSearchResults('LHR', 'XXX', '2024-01-15');
console.log('No results search:', noResults.message);
