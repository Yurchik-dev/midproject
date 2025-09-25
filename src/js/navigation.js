
export function getPages() {

let main = document.querySelector('#content-page');
let header = document.querySelector('#header');
let footer = document.querySelector('#footer');

async function loadPage(pageName, container) {
    let url = pageName === 'index' ? `./${pageName}.html` : `./pages/${pageName}.html`
    await getContent(url, container)
}

async function loadComponent(componentName, container) {
    let url = `./components/${componentName}.html`
    await getContent(url, container)

    if(componentName === 'header') {
        let navLinks = [...document.querySelectorAll('a[data-navlink]')]
        console.log(navLinks);
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault()
                
                const page = link.getAttribute("href").replace("/", "")
                    navLinks.forEach(item => item.classList.remove("link-is-active"))
                    link.classList.add("link-is-active")
                    loadPage(page, main)
                })
            })
        }
    }

    async function getContent(url, container) {
        let response = await fetch(url)
        let component = await response.text()
        container.innerHTML = component
    }

    loadComponent('header', header)
    loadComponent('footer', footer)
}


