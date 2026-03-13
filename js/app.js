// public/js/app.js

// ======================== Register ========================
async function registerUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;

    if (!username || !password || !age || !gender) return alert("All fields required");

    const res = await fetch("/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, age, gender })
    });
    const data = await res.json();
    alert(data.message);
    if(data.message === "Account created") window.location.href = "login.html";
}

// ======================== Login ========================
async function loginUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if(data.message === "login success") {
        alert("Login successful");
        window.location.href = "ai.html";
    } else {
        alert("Login failed");
    }
}

// ======================== Generate AI Book ========================
async function generateBook() {
    const prompt = document.getElementById("prompt").value;
    const author = document.getElementById("author").value;

    if(!prompt || !author) return alert("Prompt & author required");

    const res = await fetch("/generate-book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, author })
    });
    const data = await res.json();
    if(data.text) {
        alert("Book generated & added to library!");
        document.getElementById("ai-output").innerText = data.text;
    } else {
        alert("Error generating book");
    }
}

// ======================== Get Library ========================
async function loadLibrary() {
    const res = await fetch("/library");
    const books = await res.json();
    const container = document.getElementById("book-list");
    container.innerHTML = "";
    books.forEach(book => {
        container.innerHTML += `
            <div class="card m-2" style="width: 200px;">
                <img src="${book.cover}" class="card-img-top">
                <div class="card-body">
                    <h5 class="card-title">${book.title}</h5>
                    <p class="card-text">${book.author}</p>
                </div>
            </div>
        `;
    });
}

// ======================== Event Listeners ========================
// مثال: لو عندك أزرار في HTML
// document.getElementById("registerBtn").addEventListener("click", registerUser);
// document.getElementById("loginBtn").addEventListener("click", loginUser);
// document.getElementById("generateBtn").addEventListener("click", generateBook);

// لو صفحة Library
// window.onload = loadLibrary;