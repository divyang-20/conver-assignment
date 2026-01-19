class CabHistoryEntry {
    constructor(state, timestamp = Date.now()) {
        this.state = state;
        this.timestamp = timestamp;
    }
}

module.exports = { CabHistoryEntry };
