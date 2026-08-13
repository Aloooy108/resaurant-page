//module function to set a fixed background
export function fixedBackground(imgUrl) {
    Object.assign(document.body.style, {
        backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0, 0, 0, 0.55)),url("${imgUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: "center",
        backgroudnRepeat: "no-repeat",
        backgroundAttachment: "fixed",
    })
}