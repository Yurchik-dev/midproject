
export function openModalWindow() {
    let userButton = document.querySelector('[data-js-login-button]')
    let modalWindow = document.querySelector('[data-js-modal]')
    
    userButton.addEventListener('click', (e) => {
    
    
    modalWindow.classList.add('modal-is-active')
    document.body.classList.add('no-scroll')
})
}
