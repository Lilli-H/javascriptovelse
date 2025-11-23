function namechange() {
     document.querySelector("#yourname").innerText = document.querySelector('#nameinput').value
}

function titelchange() {
     document.querySelector('#titel').innerText = document.querySelector('#titelinput').value

}

function organisationchange() {
     document.querySelector('#organisation').innerText = document.querySelector('#organisationinput').value

}

function changecolor() {
    
document.querySelector('#button').style.backgroundColor = "yellowgreen"
document.querySelector('.footer').style.backgroundColor = "yellowgreen"
document.querySelector('#button').innerText = ('Studerende')

}

function changecolorpurple() {
document.querySelector('#button').style.backgroundColor = "blueviolet"
document.querySelector('.footer').style.backgroundColor = "blueviolet"
document.querySelector('#button').innerText = ('Underviser')
}

function changecolorblue() {
document.querySelector('#button').style.backgroundColor = "aqua"
document.querySelector('.footer').style.backgroundColor = "aqua"
document.querySelector('#button').innerText = ('Virksomhed')
}


