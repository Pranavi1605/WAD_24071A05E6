export const bookedParcels = {}
export let lastTrackingId = null

export function addBooking(trackingId, data) {
  bookedParcels[trackingId] = data
  lastTrackingId = trackingId
}
