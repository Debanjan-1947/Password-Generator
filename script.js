let characters = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", 
    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", 
    "F11", "F12",
    "Escape", "Tab", "CapsLock", "Shift", "Control", "Alt",
    "Spacebar", "Enter", 
    "Backspace", "Delete", "Insert", "Home", "End", "PageUp", 
    "PageDown",
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
    "NumLock", "ScrollLock", "PrintScreen", "PauseBreak",
    "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", 
    "-", "_", "=", "+",
    "[", "{", "]", "}", " ", "|", ";", ":", "'", "\"", ",", 
    "<", ".", ">", "/", "?","Windows", "ContextMenu", "a", "b", 
    "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", 
    "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]


// let clickHere = document.getElementById("click-here")
let Password = document.getElementById("password")



// console.log(characters[130])

function onlyclick() {
    
    for (let i = 0; i < 10; i = i + 1) {
        let random = Math.random() * characters.length
        let flooredRandom = Math.floor(random)
        Password.textContent += characters[flooredRandom]
    }
}