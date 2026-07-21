const menu = document.querySelector('#mobile_menu')
const menu = document.querySelector('.navbar_menu')

menu.addEventListener('click', function(){
    menu.classList.toggle('is-active')
    menu.classList.toggle('active')
})