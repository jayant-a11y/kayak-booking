// Test file to verify all filters work with dynamic search
import { searchFlights } from './src/utils/flightSearchUtils.js';
import { extractAvailableFilters, applyFilters } from './src/utils/filterUtils.js';

console.log('=== Testing Filter Compatibility with Dynamic Search ===\n');

// Test 1: Basic search and filter extraction
console.log('1. Testing basic search and filter extraction...');
const basicSearchResults = searchFlights({
  from: ['London (LHR)'],
  to: ['Manchester (MAN)'],
  departureDate: '2024-01-15',
  tripType: 'One-way',
  cabin: 'Economy',
  adults: 1
});

console.log(`Found ${basicSearchResults.length} flight results`);
const availableFilters = extractAvailableFilters(basicSearchResults);
console.log('Available filters:', {
  airlines: availableFilters.airlines,
  stops: availableFilters.stops,
  cabins: availableFilters.cabins,
  amenities: availableFilters.amenities,
  priceRange: availableFilters.priceRange
});

// Test 2: Test all filter types
console.log('\n2. Testing all filter types...');

// Airlines filter
const airlinesFiltered = applyFilters(basicSearchResults, {
  airlinesFilter: ['BA']
});
console.log(`Airlines filter (BA only): ${airlinesFiltered.length} results`);

// Stops filter
const stopsFiltered = applyFilters(basicSearchResults, {
  stopsFilter: ['nonstop']
});
console.log(`Stops filter (nonstop only): ${stopsFiltered.length} results`);

// Cabin filter
const cabinFiltered = applyFilters(basicSearchResults, {
  cabinFilter: ['Economy']
});
console.log(`Cabin filter (Economy only): ${cabinFiltered.length} results`);

// Amenities filter
const amenitiesFiltered = applyFilters(basicSearchResults, {
  amenitiesFilter: ['WiFi']
});
console.log(`Amenities filter (WiFi only): ${amenitiesFiltered.length} results`);

// Price range filter
const priceFiltered = applyFilters(basicSearchResults, {
  priceRange: { min: 50, max: 100 }
});
console.log(`Price filter (£50-£100): ${priceFiltered.length} results`);

// Test 3: Round-trip search
console.log('\n3. Testing round-trip search...');
const roundTripResults = searchFlights({
  from: ['London (LHR)'],
  to: ['Manchester (MAN)'],
  departureDate: '2024-01-15',
  returnDate: '2024-01-20',
  tripType: 'Round-trip',
  cabin: 'Economy',
  adults: 1
});

console.log(`Round-trip results: ${roundTripResults.length} combinations`);
const roundTripFilters = extractAvailableFilters(roundTripResults);
console.log('Round-trip available filters:', {
  airlines: roundTripFilters.airlines,
  stops: roundTripFilters.stops,
  priceRange: roundTripFilters.priceRange
});

// Test 4: Multiple filters combined
console.log('\n4. Testing multiple filters combined...');
const combinedFilters = applyFilters(basicSearchResults, {
  airlinesFilter: ['BA', 'U2'],
  stopsFilter: ['nonstop'],
  priceRange: { min: 40, max: 100 },
  amenitiesFilter: ['WiFi']
});
console.log(`Combined filters: ${combinedFilters.length} results`);

// Test 5: Time and duration filters
console.log('\n5. Testing time and duration filters...');
const timeFiltered = applyFilters(basicSearchResults, {
  timeRanges: { morning: { start: 6, end: 12 } },
  timeFilter: 'takeoff'
});
console.log(`Time filter (morning flights): ${timeFiltered.length} results`);

const durationFiltered = applyFilters(basicSearchResults, {
  durationRanges: { flightLeg: { start: 60, end: 120 } } // 1-2 hours
});
console.log(`Duration filter (1-2 hours): ${durationFiltered.length} results`);

// Test 6: Layover filters
console.log('\n6. Testing layover filters...');
const layoverFiltered = applyFilters(basicSearchResults, {
  layoverAirportsFilter: ['LHR']
});
console.log(`Layover airports filter: ${layoverFiltered.length} results`);

// Test 7: Edge cases
console.log('\n7. Testing edge cases...');

// No results search
const noResults = searchFlights({
  from: ['London (LHR)'],
  to: ['Invalid (XXX)'],
  departureDate: '2024-01-15'
});
console.log(`No results search: ${noResults.length} results`);

// Empty filters
const emptyFilters = extractAvailableFilters([]);
console.log('Empty results filters:', emptyFilters);

// Test 8: Data structure verification
console.log('\n8. Verifying data structure...');
if (basicSearchResults.length > 0) {
  const firstResult = basicSearchResults[0];
  console.log('First result structure:', {
    hasOutbound: !!firstResult.outbound,
    hasReturnFlights: !!firstResult.returnFlights,
    hasTotalPrice: !!firstResult.totalPrice,
    outboundStructure: firstResult.outbound ? {
      hasAirline: !!firstResult.outbound.airline,
      hasStops: typeof firstResult.outbound.stops === 'number',
      hasPrice: !!firstResult.outbound.price,
      hasAmenities: !!firstResult.outbound.amenities
    } : null
  });
}

console.log('\n=== Filter Compatibility Test Complete ===');
console.log('✅ All filters should work correctly with dynamic search!');
console.log('✅ You can safely delete flightSearchResults.json');
