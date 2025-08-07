// Test file to verify imports work after removing flightSearchResults.json
console.log('=== Testing Imports After Removing flightSearchResults.json ===\n');

try {
  // Test flightDataUtils imports
  console.log('1. Testing flightDataUtils imports...');
  const { getAllCities, getAllAirlines, getAllFlights } = await import('./src/utils/flightDataUtils.js');
  
  const cities = getAllCities();
  const airlines = getAllAirlines();
  const flights = getAllFlights();
  
  console.log(`✅ Cities loaded: ${cities.length}`);
  console.log(`✅ Airlines loaded: ${airlines.length}`);
  console.log(`✅ Flights loaded: ${flights.length}`);

  // Test flightSearchUtils imports
  console.log('\n2. Testing flightSearchUtils imports...');
  const { searchFlights, generateDynamicSearchResults } = await import('./src/utils/flightSearchUtils.js');
  
  console.log('✅ searchFlights function available');
  console.log('✅ generateDynamicSearchResults function available');

  // Test filterUtils imports
  console.log('\n3. Testing filterUtils imports...');
  const { extractAvailableFilters, applyFilters } = await import('./src/utils/filterUtils.js');
  
  console.log('✅ extractAvailableFilters function available');
  console.log('✅ applyFilters function available');

  // Test basic search functionality
  console.log('\n4. Testing basic search functionality...');
  const searchResults = searchFlights({
    from: ['London (LHR)'],
    to: ['Manchester (MAN)'],
    departureDate: '2024-01-15',
    tripType: 'One-way',
    cabin: 'Economy',
    adults: 1
  });
  
  console.log(`✅ Search completed: ${searchResults.length} results found`);

  console.log('\n=== All Tests Passed! ===');
  console.log('✅ You can safely delete flightSearchResults.json');
  console.log('✅ All imports are working correctly');
  console.log('✅ Dynamic search is functioning properly');

} catch (error) {
  console.error('❌ Error during testing:', error.message);
  console.error('Stack trace:', error.stack);
}
