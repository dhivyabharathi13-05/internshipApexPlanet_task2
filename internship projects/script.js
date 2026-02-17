// Add Image to Gallery
function addImage() {
    const url = document.getElementById("imgUrl").value;
    const gallery = document.getElementById("gallery");

    if (url === "") {
        alert("Please enter image URL");
        return;
    }

    const img = document.createElement("img");
    img.src = url;
    img.onclick = function () {
        gallery.removeChild(img);
    };

    gallery.appendChild(img);
    document.getElementById("imgUrl").value = "";
}

// Form Validation
function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const error = document.getElementById("error");

    if (name === "" || email === "" || message === "") {
        error.innerText = "All fields are required";
        return false;
    }

    if (!email.includes("@")) {
        error.innerText = "Enter a valid email";
        return false;
    }

    alert("Form submitted successfully!");
    error.innerText = "";
    return true;
}
