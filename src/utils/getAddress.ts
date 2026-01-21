export const fetchAddress = async (address: string): Promise<number[] | null> => {
    if (address) {
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${address}&format=json`)
            const coordinatesArr = await res.json();
            if (coordinatesArr && coordinatesArr.length > 0) {
                return [coordinatesArr[0].lat, coordinatesArr[0].lon]
            }
            return null;
        } catch (err) {
            console.log(err);
        }
    }
    return null;
}