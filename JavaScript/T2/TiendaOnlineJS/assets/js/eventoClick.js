/*function eventoClickV1(tipoFormulario) {
    let login = document.querySelector('.loginForm');
    let registro = document.querySelector('.registroForm');

    if (tipoFormulario === 'registro') {
        registro.classList.add('active')
        login.classList.remove('active')
    } else if (tipoFormulario === 'login') {
        login.classList.add('active')
        registro.classList.remove('active')
    }
}*/

document.addEventListener("DOMContentLoaded", () => {
  const changeButtonForm = document.querySelectorAll("button.changeForm")
  changeButtonForm.forEach(btn => (
      btn.addEventListener("click", function () {
          let padre = btn.parentNode.parentNode.parentNode.parentNode
          padre.classList.remove("active")

          if (padre.getAttribute("data-id") === "login") {
              if (btn.classList.contains('password')) {
                  document.querySelector("[data-id='password']").classList.add("active")
              } else if (btn.classList.contains('regreso')) {
                    document.querySelector("[data-id='regreso']").classList.remove("active")
                  document.querySelector("[data-id='login']").classList.add("active")
              }
              else {
                  document.querySelector("[data-id='registro']").classList.add("active")
              }
          }
          else {
              document.querySelector("[data-id='login']").classList.add("active")
          }
      })
  ))
})