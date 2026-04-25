const navOpen = document.querySelector('.nav_open')
const navClose = document.querySelector('.nav_close')
const navBar = document.querySelector('.navbar')

navOpen.addEventListener('click', ()=> {
    navBar.classList.add('active')
})

navClose.addEventListener('click', ()=> {
    navBar.classList.remove('active')
})