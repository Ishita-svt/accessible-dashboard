const modal = document.getElementById("modal");
const userForm = document.getElementById("userForm");
if (modal) {
    const openButton = document.getElementById("openModal");
    openButton.addEventListener("click", () => modal.showModal());
    document.getElementById("closeModal").addEventListener("click", () => modal.close());
    modal.addEventListener("close", () => openButton.focus());
    userForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const row = document.getElementById("userTable").insertRow();
        row.insertCell().textContent = document.getElementById("name").value;
        row.insertCell().textContent = document.getElementById("email").value;
        row.insertCell().textContent = document.getElementById("role").value;
        userForm.reset();
        modal.close();
        document.getElementById("message").textContent = "User added successfully!";
    });
}
const settingsForm = document.getElementById("settingsForm");
if (settingsForm) {
    const username = document.getElementById("username");
    const email = document.getElementById("useremail");
    const message = document.getElementById("settingsMessage");
    try {
        username.value = localStorage.getItem("username") || "";
        email.value = localStorage.getItem("email") || "";
    } catch (error) { message.textContent = "Saved settings are unavailable."; }
    settingsForm.addEventListener("submit", function (event) {
        event.preventDefault();
        try {
            localStorage.setItem("username", username.value);
            localStorage.setItem("email", email.value);
            message.textContent = "Settings saved successfully!";
        } catch (error) { message.textContent = "Settings could not be saved in this browser."; }
    });
}
