const { CabState } = require('../enums/CabState');

class AnalyticsService {
    static getIdleTime(cab, from, to) {
        let idleTime = 0;
        const history = cab.history;

        for (let i = 0; i < history.length - 1; i++) {
            const current = history[i];
            const next = history[i + 1];

            if (current.state === CabState.IDLE) {
                const start = Math.max(current.timestamp, from);
                const end = Math.min(next.timestamp, to);
                if (end > start) {
                    idleTime += end - start;
                }
            }
        }
        return idleTime;
    }

    static getCityDemand(trips) {
        const demand = {};

        trips.forEach(trip => {
            const hour = new Date(trip.startTime).getHours();
            demand[trip.cityId] ??= {};
            demand[trip.cityId][hour] =
                (demand[trip.cityId][hour] || 0) + 1;
        });

        return demand;
    }
}

module.exports = { AnalyticsService };
