
export function tabFunction() {

    let tabButtons = document.querySelectorAll('[data-js-tabs-button]')
    let tabContentBlocks = document.querySelectorAll('[data-js-tabs-content]')

    tabButtons.forEach(button => {

        button.addEventListener('click', () => {
        let id = button.getAttribute('aria-controls')

            for(const button of tabButtons) {
                button.classList.remove('tab-is-active')
                button.setAttribute('aria-selected', 'false')
            }

            button.classList.add('tab-is-active')
            button.setAttribute('aria-selected', 'true')

            for(const content of tabContentBlocks) {
                if(content.id === id) {
                    content.classList.remove('active-tab-content')
                    content.classList.add('active-tab-content')
                } else {
                    content.classList.remove('active-tab-content')
                    content.classList.add('hidden-tab-content')
                }  
            }
        })
    })

}

