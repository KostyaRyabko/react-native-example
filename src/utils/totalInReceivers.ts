export const totalInReceivers = (receivers) => {
    let _total = 0;
    if (receivers.length > 0) {
        receivers.forEach((item) => {
            _total = _total + (item?.amount || 0);
        });
    }
    return _total;
}