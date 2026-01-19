const { City } = require('../models/City');

class CityService {
    constructor() {
        this.cities = new Map();
    }

    addCity(cityId, name) {
        this.cities.set(cityId, new City(cityId, name));
    }

    getCity(cityId) {
        return this.cities.get(cityId);
    }
}

module.exports = { CityService };
