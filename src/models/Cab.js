const { CabState } = require('../enums/CabState');
const { CabHistoryEntry } = require('./CabHistoryEntry');

class Cab {
    constructor(id, cityId = null) {
        this.id = id;
        this.cityId = cityId;
        this.state = CabState.IDLE;
        this.history = [new CabHistoryEntry(CabState.IDLE)];
    }

    changeState(newState) {
        if (this.state === newState) return;
        this.state = newState;
        this.history.push(new CabHistoryEntry(newState));
    }

    changeCity(cityId) {
        this.cityId = cityId;
    }

    getLastIdleTimestamp() {
        for (let i = this.history.length - 1; i >= 0; i--) {
            if (this.history[i].state === CabState.IDLE) {
                return this.history[i].timestamp;
            }
        }
        return null;
    }
}

module.exports = { Cab };
