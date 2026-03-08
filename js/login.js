let userName = document.getElementById('user-name')
let password =  document.getElementById('password')
let singIn = document.getElementById('sing-in')
singIn.addEventListener('click',(e)=>{
    e.preventDefault()
    let userNameValue = userName.value.trim()
    let passwordValue = password.value
    if(userNameValue==='admin' && passwordValue==='admin123'){
        window.location.href='issue.html'
    }
})