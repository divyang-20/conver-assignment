const { CabService } = require('./src/services/CabService');
const { CityService } = require('./src/services/CityService');
const { BookingService } = require('./src/services/BookingService');

const cabService = new CabService();
const cityService = new CityService();
const bookingService = new BookingService(cabService);

cityService.addCity('BLR', 'Bangalore');
cityService.addCity('DEL', 'Delhi');

cabService.registerCab('CAB1', 'BLR');
cabService.registerCab('CAB2', 'BLR');

const cabId = bookingService.bookCab('BLR');
console.log('Assigned Cab:', cabId);

bookingService.endTrip(cabId, 'DEL');
