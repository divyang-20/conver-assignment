const { CabState } = require('../enums/CabState');
const { Trip } = require('../models/Trip');

class BookingService {
    constructor(cabService) {
        this.cabService = cabService;
        this.trips = [];
    }

    bookCab(cityId) {
        const availableCabs =
            this.cabService.getIdleCabsInCity(cityId);

        if (availableCabs.length === 0) {
            return null;
        }

        availableCabs.sort(
            (a, b) =>
                a.getLastIdleTimestamp() - b.getLastIdleTimestamp()
        );

        const chosenCab = availableCabs[0];

        chosenCab.changeState(CabState.ON_TRIP);
        chosenCab.changeCity(null);

        const trip = new Trip(chosenCab.id, cityId);
        this.trips.push(trip);

        return chosenCab.id;
    }

    endTrip(cabId, cityId) {
        const cab = this.cabService.getCab(cabId);
        if (!cab) throw new Error('Cab not found');

        cab.changeState(CabState.IDLE);
        cab.changeCity(cityId);

        const trip = this.trips.find(
            t => t.cabId === cabId && !t.endTime
        );
        if (trip) trip.endTrip();
    }
}

module.exports = { BookingService };
