'use strict'

const switcher = document.querySelector('.btn')

switcher.addEventListener('click', function() {
    document.body.classList.toggle('Tema-escuro')
    var className = document.body.className;
    if(className == "Tema-claro") {
        this.textContent = "Escuro";
    }
    else {
        this.textContent = "Claro";
    }
    console.log('current class name: ' + className);
});
