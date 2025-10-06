
export function tabFunction() {

    let tabButtons = document.querySelectorAll('[data-js-tabs-button]')
    let tabContentBlocks = document.querySelectorAll('[data-js-tabs-content]')

    tabButtons.forEach(button => {

        button.addEventListener('click', () => {
        let id = button.getAttribute('aria-controls')

            tabButtons.forEach(button => {
                button.classList.remove('tab-is-active')
                button.setAttribute('aria-selected', 'false')
            })

            button.classList.add('tab-is-active')
            button.setAttribute('aria-selected', 'true')

            tabContentBlocks.forEach(content => {

                if(content.id === id) {
                    content.classList.remove('active-tab-content')
                    content.classList.add('active-tab-content')
                } else {
                    content.classList.remove('active-tab-content')
                    content.classList.add('hidden-tab-content')
                }    
            })
        
        })
    })

}

