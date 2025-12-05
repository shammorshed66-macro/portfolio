let currentLang = "ar";

const messages = {
    ar: {
        fill: "يرجى ملء جميع الحقول",
        emailRequired: "الرجاء إدخال البريد الإلكتروني",
        emailInvalid: "البريد الإلكتروني غير صالح",
        emailValid: "البريد صحيح",
        passRequired: "الرجاء إدخال كلمة المرور",
        passShort: "يجب أن تكون كلمة المرور 8 محارف على الأقل",
        passWeak: "يجب أن تحتوي كلمة المرور على أحرف وأرقام",
        passStrong: "كلمة المرور قوية",
        passMismatch: "كلمة المرور غير متطابقة",
        success: "تم التسجيل بنجاح",
        show: "إظهار",
        hide: "إخفاء"
    },
    en: {
        fill: "Please fill all fields",
        emailRequired: "Email is required",
        emailInvalid: "Invalid email format",
        emailValid: "Email is valid",
        passRequired: "Password is required",
        passShort: "Password must be at least 8 characters",
        passWeak: "Password must contain letters and numbers",
        passStrong: "Strong password",
        passMismatch: "Passwords do not match",
        success: "Registered successfully",
        show: "Show",
        hide: "Hide"
    }
};






function switchLang() {
    let html = document.getElementById("htmlTag");

    if (currentLang === "ar") {
        currentLang = "en";
        html.setAttribute("lang", "en");
        html.setAttribute("dir", "ltr");

        document.querySelector(".lang-btn").textContent = "AR";
        document.getElementById("title").textContent = "Create Account";
        document.getElementById("nameLabel").textContent = "Full Name:";
        document.getElementById("emailLabel").textContent = "Email:";
        document.getElementById("passLabel").textContent = "Password:";
        document.getElementById("confirmLabel").textContent = "Confirm Password:";
        document.getElementById("submitBtn").textContent = "Register";

    } else {
        currentLang = "ar";
        html.setAttribute("lang", "ar");
        html.setAttribute("dir", "rtl");

        document.querySelector(".lang-btn").textContent = "EN";
        document.getElementById("title").textContent = "إنشاء حساب";
        document.getElementById("nameLabel").textContent = "الاسم:";
        document.getElementById("emailLabel").textContent = "البريد الإلكتروني:";
        document.getElementById("passLabel").textContent = "كلمة المرور:";
        document.getElementById("confirmLabel").textContent = "تأكيد كلمة المرور:";
        document.getElementById("submitBtn").textContent = "تسجيل";
    }

    const showPassBtn = document.getElementById("showPass");
    const showConfirmBtn = document.getElementById("showConfirm");
    const passInput = document.getElementById("password");
    const confirmInput = document.getElementById("confirm");

    if (showPassBtn) {
        showPassBtn.textContent =
            (passInput.type === "password") ? messages[currentLang].show : messages[currentLang].hide;
    }

    if (showConfirmBtn) {
        showConfirmBtn.textContent =
            (confirmInput.type === "password") ? messages[currentLang].show : messages[currentLang].hide;
    }

    refreshValidationTexts();
   
const success = document.getElementById("success");
    if (success.style.display !== "none") {
    success.innerHTML = `
        <span class="material-icons" style="font-size:18px; vertical-align:middle; color:green; ${currentLang === "ar" ? "margin-right:6px;" : "margin-left:6px;"}">
            check_circle
        </span>
        ${messages[currentLang].success}
    `;
}

}






function validateEmail() {
    const email = document.getElementById("email");
    const msg = document.getElementById("emailMsg");

    const val = email.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (val === "") {
        email.classList.add("error-field");
        msg.textContent = messages[currentLang].emailRequired;
        msg.style.display = "block";
        msg.style.color = "red";
        return false;
    }

    if (!pattern.test(val)) {
        email.classList.add("error-field");
        msg.textContent = messages[currentLang].emailInvalid;
        msg.style.display = "block";
        msg.style.color = "red";
        return false;
    }

    email.classList.remove("error-field");
    email.classList.add("valid");
    msg.textContent = messages[currentLang].emailValid;
    msg.style.display = "block";
    msg.style.color = "green";
    return true;
}







function validatePassword() {
    const pass = document.getElementById("password");
    const msg = document.getElementById("passMsg");

    const val = pass.value.trim();
    const hasLetters = /[a-zA-Z\u0600-\u06FF]/.test(val);
    const hasNumbers = /[0-9]/.test(val);

    if (val === "") {
        pass.classList.add("error-field");
        msg.textContent = messages[currentLang].passRequired;
        msg.style.display = "block";
        msg.style.color = "red";
        return false;
    }

    if (val.length < 8) {
        pass.classList.add("error-field");
        msg.textContent = messages[currentLang].passShort;
        msg.style.display = "block";
        msg.style.color = "red";
        return false;
    }

    if (!hasLetters || !hasNumbers) {
        pass.classList.add("error-field");
        msg.textContent = messages[currentLang].passWeak;
        msg.style.display = "block";
        msg.style.color = "red";
        return false;
    }

    pass.classList.remove("error-field");
    pass.classList.add("valid");
    msg.textContent = messages[currentLang].passStrong;
    msg.style.display = "block";
    msg.style.color = "green";
    return true;
}






function validateConfirm() {
    const pass = document.getElementById("password");
    const confirm = document.getElementById("confirm");
    const msg = document.getElementById("confirmMsg");

    if (confirm.value.trim() === "") {
        confirm.classList.add("error-field");
        msg.textContent = messages[currentLang].passRequired;
        msg.style.display = "block";
        msg.style.color = "red";
        return false;
    }

    if (confirm.value !== pass.value) {
        confirm.classList.add("error-field");
        msg.textContent = messages[currentLang].passMismatch;
        msg.style.display = "block";
        msg.style.color = "red";
        return false;
    }

    confirm.classList.remove("error-field");
    confirm.classList.add("valid");
    msg.textContent = "";
    msg.style.display = "none";
    return true;
}





function checkData(e) {
    if (e) e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const pass = document.getElementById("password");
    const confirm = document.getElementById("confirm");

    const error = document.getElementById("error");
    const success = document.getElementById("success");

    success.style.display = "none";

    let allFilled = true;

    if (name.value.trim() === "") {
        name.classList.add("error-field");
        allFilled = false;
    }

    if (email.value.trim() === "") {
        email.classList.add("error-field");
        allFilled = false;
    }

    if (pass.value.trim() === "") {
        pass.classList.add("error-field");
        allFilled = false;
    }

    if (confirm.value.trim() === "") {
        confirm.classList.add("error-field");
        allFilled = false;
    }

    if (!allFilled) {
        error.textContent = messages[currentLang].fill;
        error.style.display = "block";
        return false;
    }

    const emailOK = validateEmail();
    const passOK = validatePassword();
    const confirmOK = validateConfirm();

    if (!emailOK || !passOK || !confirmOK) {
        error.textContent = messages[currentLang].fill;
        error.style.display = "block";
        return false;
    }

    error.style.display = "none";
   success.innerHTML = `
    <span class="material-icons" style="font-size:18px; vertical-align:middle; color:green; ${currentLang === "ar" ? "margin-right:6px;" : "margin-left:6px;"}">
        check_circle
    </span>
    ${messages[currentLang].success}
`;
    success.style.display = "block";

    return false; 
}




function refreshValidationTexts() {
    const emailMsg = document.getElementById("emailMsg");
    const email = document.getElementById("email");
    if (emailMsg && emailMsg.style.display !== "none") {
        if (email.value.trim() === "") emailMsg.textContent = messages[currentLang].emailRequired;
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value))
            emailMsg.textContent = messages[currentLang].emailInvalid;
        else emailMsg.textContent = messages[currentLang].emailValid;
    }

    const passMsg = document.getElementById("passMsg");
    const pass = document.getElementById("password");
    if (passMsg && passMsg.style.display !== "none") {
        const val = pass.value.trim();
        const hasLetters = /[a-zA-Z\u0600-\u06FF]/.test(val);
        const hasNumbers = /[0-9]/.test(val);

        if (val === "") passMsg.textContent = messages[currentLang].passRequired;
        else if (val.length < 8) passMsg.textContent = messages[currentLang].passShort;
        else if (!hasLetters || !hasNumbers) passMsg.textContent = messages[currentLang].passWeak;
        else passMsg.textContent = messages[currentLang].passStrong;
    }

    const confirmMsg = document.getElementById("confirmMsg");
    const confirm = document.getElementById("confirm");
    if (confirmMsg && confirmMsg.style.display !== "none") {
        if (confirm.value.trim() === "") confirmMsg.textContent = messages[currentLang].passRequired;
        else if (confirm.value !== pass.value) confirmMsg.textContent = messages[currentLang].passMismatch;
    }

    const errorBox = document.getElementById("error");
    if (errorBox && errorBox.style.display !== "none") {
        errorBox.textContent = messages[currentLang].fill;
    }

    const successBox = document.getElementById("success");
    if (successBox && successBox.style.display !== "none") {
        successBox.textContent = messages[currentLang].success;
    }
}





document.getElementById("email").addEventListener("input", validateEmail);
document.getElementById("password").addEventListener("input", validatePassword);
document.getElementById("confirm").addEventListener("input", validateConfirm);


const showPassBtn = document.getElementById("showPass");
const showConfirmBtn = document.getElementById("showConfirm");

if (showPassBtn) {
    showPassBtn.addEventListener("click", function () {
        const pass = document.getElementById("password");
        if (pass.type === "password") {
            pass.type = "text";
            this.textContent = messages[currentLang].hide;
        } else {
            pass.type = "password";
            this.textContent = messages[currentLang].show;
        }
    });
}




if (showConfirmBtn) {
    showConfirmBtn.addEventListener("click", function () {
        const conf = document.getElementById("confirm");
        if (conf.type === "password") {
            conf.type = "text";
            this.textContent = messages[currentLang].hide;
        } else {
            conf.type = "password";
            this.textContent = messages[currentLang].show;
        }
    });
}



const nameInput = document.getElementById("name");

nameInput.addEventListener("input", function () {
    if (this.value.trim() !== "") {
        this.classList.remove("error-field");
        this.classList.add("valid");
    } else {
        if (this.classList.contains("valid")) {
            this.classList.remove("valid");
        }
        this.classList.add("error-field");
    }
});



window.onload = function () {
    document.getElementById("form").reset();
};
