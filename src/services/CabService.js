const { Cab } = require('../models/Cab');
const { CabState } = require('../enums/CabState');

class CabService {
    constructor() {
        this.cabs = new Map();
    }

    registerCab(cabId, cityId) {
        if (this.cabs.has(cabId)) {
            throw new Error('Cab already registered');
        }
        this.cabs.set(cabId, new Cab(cabId, cityId));
    }

    getCab(cabId) {
        return this.cabs.get(cabId);
    }

    changeCabCity(cabId, cityId) {
        const cab = this.getCab(cabId);
        if (!cab || cab.state !== CabState.IDLE) {
            throw new Error('Cab must be IDLE to change city');
        }
        cab.changeCity(cityId);
    }

    changeCabState(cabId, newState) {
        const cab = this.getCab(cabId);
        if (!cab) throw new Error('Cab not found');
        cab.changeState(newState);
    }

    getIdleCabsInCity(cityId) {
        return [...this.cabs.values()].filter(
            cab => cab.state === CabState.IDLE && cab.cityId === cityId
        );
    }
}

module.exports = { CabService };
