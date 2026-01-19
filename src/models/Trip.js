class Trip {
    constructor(cabId, cityId) {
        this.cabId = cabId;
        this.cityId = cityId;
        this.startTime = Date.now();
        this.endTime = null;
    }

    endTrip() {
        this.endTime = Date.now();
    }
}

module.exports = { Trip };
