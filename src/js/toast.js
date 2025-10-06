

export function toastMessage(message) {

    let toast = document.createElement('div')
    toast.classList.add('toast')

    toast.textContent = message

    document.body.appendChild(toast)


  setTimeout(() => {
    toast.classList.add("toast-visible");
  }, 10);

  setTimeout(() => {
    toast.classList.remove("toast-visible");
    setTimeout(() => toast.remove(), 300);
  }, 3000)

}

