document.getElementById("regForm").addEventListener("submit", function(e) {
    let phone = document.getElementById("phone").value;
    let phoneError = document.getElementById("phoneError");

    if (!/^\+255\d{9}$/.test(phone)) {
        e.preventDefault();
        phoneError.textContent = "Phone number must start with +255 and have 12 digits total.";
    } else {
        phoneError.textContent = "";
    }
});