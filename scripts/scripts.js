const button = document.querySelector('.submit_button');

button.addEventListener('click', () => {
    button.classList.add('pressed');
    setTimeout(() => {
        button.classList.remove('pressed');
    }, 150);
});

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || email.trim() === '') {
        return {
            isValid: false,
            message: 'required field',
            color: 'red',
            backgroundColor: 'hsl(4, 100%, 67%, 0.6)'
        };
    }
    
    if (regex.test(email)) {
        return {
            isValid: true,
            message: 'valid email format',
            color: 'green',
            backgroundColor: 'white' 
        };
    }

    return {
        isValid: false,
        message: 'invalid email format',
        color: 'red',
        backgroundColor: 'hsl(4, 100%, 67%, 0.6)'
    };

}

document.getElementById('email').addEventListener('input', function() {
    const emailGround = this;
    const email = this.value;
    const message = document.getElementById('check_message');
    
    setTimeout(() => {
    
    const validationResult = validateEmail(email);
    message.textContent = validationResult.message;
    message.style.color = validationResult.color;
    emailGround.style.backgroundColor = validationResult.backgroundColor;    
    }, 150);


});
document.getElementById('input-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const container = document.getElementById('mainContainer');
    const emailInput = document.getElementById('email')
    const emailValue = document.getElementById('email').value.trim();
    const message = document.getElementById('check_message');
    const mobileImg = document.getElementById('mobile-image');
    const tabletImg = document.getElementById('tablet-image');
    const desktopImg = document.getElementById('desktop-image');
    const img = document.getElementById('image');
    const newSrc = 'assets/images/icon-success.svg';
    const preLoadImage = new Image();
    const validationResult = validateEmail(emailValue);
    const successContainer = document.getElementById('success_container');
    const yourEmail = document.getElementById('your-email');
    const emailName = emailValue;

    if (!validationResult.isValid) {
        message.textContent = validationResult.message;
        message.style.color = validationResult.color;
        emailInput.style.color = validationResult.color;
        emailInput.focus();
        return;
    }
  
    if (emailName) {
    yourEmail.textContent = emailName;
    }

    preLoadImage.onload = function() {
     if (mobileImg) mobileImg.srcset = newSrc;
     if (tabletImg) tabletImg.srcset = newSrc;
     if (desktopImg) desktopImg.srcset = newSrc;
     if (img) {
        img.classList.replace('sing-up-pic', 'success-icon');
     }
    };

    preLoadImage.srcset = newSrc;

    document.getElementById('form_container').style.display = 'none';
    setTimeout(() => {
    document.querySelectorAll('.main-container, .success-container, .thanksgiving_message, .confirm_message, .dismiss_button, .svg-container').forEach(item => {
        item.classList.add('success');
    });
    successContainer.classList.remove('success-hidden');
    successContainer.classList.add('success-visible');
    }, 15);
});