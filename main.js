let phoneUl = document.getElementById('phone-ul');
let burger = document.getElementById('burger')
let hidden = true;


function burgerClick () {
    if (hidden) {
        phoneUl.style.display = 'flex'
        hidden = false
        burger.style.transform = 'rotate(90deg)';
    }
    else {
        phoneUl.style.display = 'none'
        hidden = true
        burger.style.transform = 'rotate(0deg)'

    }
}

burger.addEventListener('click', burgerClick)

