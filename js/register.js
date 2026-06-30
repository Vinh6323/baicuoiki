// ===============================
// LẤY ELEMENT TỪ HTML
// ===============================

const form = document.getElementById("registerForm");

const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const agree = document.getElementById("agree");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const successMessage = document.getElementById("successMessage");

const savedName = document.getElementById("savedName");
const savedEmail = document.getElementById("savedEmail");

// ===============================
// VALIDATE EMAIL
// ===============================

function isValidEmail(emailValue) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(emailValue);
}

// ===============================
// VALIDATE PASSWORD MẠNH
// ===============================

function isStrongPassword(pass) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(pass);
}

// ===============================
// HIỂN THỊ DỮ LIỆU LOCALSTORAGE
// ===============================

function showSavedData() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
        savedName.textContent = "Họ tên: " + user.name;
        savedEmail.textContent = "Email: " + user.email;
    }
}

// gọi khi load trang
showSavedData();

// ===============================
// XỬ LÝ SUBMIT FORM
// ===============================

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    // reset message
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.textContent = "";

    fullname.classList.remove("input-error");
    email.classList.remove("input-error");
    password.classList.remove("input-error");

    // ===========================
    // KIỂM TRA HỌ TÊN
    // ===========================

    if (fullname.value.trim() === "") {
        nameError.textContent = "Vui lòng nhập họ tên";
        fullname.classList.add("input-error");
        isValid = false;
    }

    // ===========================
    // KIỂM TRA EMAIL
    // ===========================

    if (!isValidEmail(email.value.trim())) {
        emailError.textContent = "Email không hợp lệ";
        email.classList.add("input-error");
        isValid = false;
    }

    // ===========================
    // KIỂM TRA PASSWORD
    // ===========================

    if (!isStrongPassword(password.value.trim())) {
        passwordError.textContent =
            "Mật khẩu phải >= 8 ký tự, có chữ hoa, chữ thường và số";
        password.classList.add("input-error");
        isValid = false;
    }

    // ===========================
    // KIỂM TRA CHECKBOX
    // ===========================

    if (!agree.checked) {
        alert("Bạn phải đồng ý điều khoản!");
        isValid = false;
    }

    // ===========================
    // NẾU HỢP LỆ
    // ===========================

    if (isValid) {

        const user = {
            name: fullname.value.trim(),
            email: email.value.trim()
        };

        localStorage.setItem("user", JSON.stringify(user));

        successMessage.textContent = "Đăng ký thành công!";

        successMessage.style.color = "green";

        showSavedData();

        form.reset();
    }
});