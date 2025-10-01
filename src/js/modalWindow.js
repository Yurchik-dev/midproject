
export function modalWindow() {

    let userButton = document.querySelector('[data-js-login-button]')
    let modalWindow = document.querySelector('[data-js-modal]')
    let closeButton = document.querySelector('[data-js-modal-close]')
    let overlay = document.querySelector('[data-js-modal-overlay]')
    let toggleButton = document.querySelector('[data-js-button-password]')

    function openModal() {
        modalWindow.classList.add('modal-is-active')
        document.body.classList.add('no-scroll')
    }

    function closeModal() {
        modalWindow.classList.remove('modal-is-active')
        document.body.classList.remove('no-scroll')
    }

    function togglePassword() {
        let inputPassword = document.querySelector('#modal-password')
        let iconPassword = toggleButton.querySelector('img')

        let isPassword = inputPassword.type === 'password';
        inputPassword.type = isPassword ? 'text' : 'password';

        iconPassword.src = isPassword 
        ? "../dist/assets/icons/header/icon-eye.svg"
        : "../dist/assets/icons/header/close-eye-icon.svg"
    }
        
    userButton.addEventListener('click', openModal)
    closeButton.addEventListener('click', closeModal)
    overlay.addEventListener('click', closeModal)
    toggleButton.addEventListener('click', togglePassword)

    document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalWindow.classList.contains("modal-is-active")) {
                closeModal();
            }
        })
    }