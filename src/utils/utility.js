
export const numberConverter = (number) => {
    let newNumber = Number(number)
    try {
        newNumber = newNumber.toLocaleString('en', { maximumFractionDigits: 4 })
    } catch (e) {
        console.log("Number Convert Exection", e)
    }
    return newNumber
}