export const APT_KEY = "AIzaSyBB3v5ujUOFq1C-VZneORF142Wkkj3Ke98"

export const valueconverter = (value) => {
    if (value >= 1000000){
        return Math.floor(value / 1000000) + "M"
    }
    else if (value >= 1000){
        return Math.floor(value / 1000) + "K"
    }
    else{
        return value
    }
}