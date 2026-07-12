const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const encodeBtn = document.getElementById("encodeBtn");
const decodeBtn = document.getElementById("decodeBtn");
const clearBtn = document.getElementById("clearBtn");
const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const themeBtn = document.getElementById("themeBtn");
const toast = document.getElementById("toast");

// Toast Message
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

// Encode
encodeBtn.addEventListener("click", () => {

    if (inputText.value.trim() === "") {
        showToast("Please enter some text.");
        return;
    }

    try {

        outputText.value = btoa(unescape(encodeURIComponent(inputText.value)));

        showToast("Text Encoded Successfully");

    } catch {

        showToast("Encoding Failed");

    }

});

// Decode
decodeBtn.addEventListener("click", () => {

    if (inputText.value.trim() === "") {
        showToast("Please enter Base64 text.");
        return;
    }

    try {

        outputText.value = decodeURIComponent(escape(atob(inputText.value)));

        showToast("Text Decoded Successfully");

    } catch {

        showToast("Invalid Base64 String");

    }

});

// Clear
clearBtn.addEventListener("click", () => {

    inputText.value = "";
    outputText.value = "";

    showToast("Cleared");

});

// Swap
swapBtn.addEventListener("click", () => {

    inputText.value = outputText.value;
    outputText.value = "";

    showToast("Output moved to Input");

});

// Copy
copyBtn.addEventListener("click", async () => {

    if (outputText.value === "") {

        showToast("Nothing to Copy");

        return;

    }

    await navigator.clipboard.writeText(outputText.value);

    showToast("Copied");

});

// Download
downloadBtn.addEventListener("click", () => {

    if (outputText.value === "") {

        showToast("Nothing to Download");

        return;

    }

    const blob = new Blob([outputText.value], {
        type: "text/plain"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "base64-output.txt";

    a.click();

    URL.revokeObjectURL(url);

    showToast("Downloaded");

});

// Dark Mode
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.className = "fa-solid fa-sun";

        localStorage.setItem("theme", "dark");

    } else {

        icon.className = "fa-solid fa-moon";

        localStorage.setItem("theme", "light");

    }

});

// Load Theme
window.addEventListener("load", () => {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark");

        themeBtn.querySelector("i").className = "fa-solid fa-sun";

    }

});

// Keyboard Shortcuts
document.addEventListener("keydown", (e) => {

    if (e.ctrlKey && e.key === "e") {

        e.preventDefault();

        encodeBtn.click();

    }

    if (e.ctrlKey && e.key === "d") {

        e.preventDefault();

        decodeBtn.click();

    }

    if (e.ctrlKey && e.key === "l") {

        e.preventDefault();

        clearBtn.click();

    }

    if (e.ctrlKey && e.key === "c") {

        if (document.activeElement !== inputText) {

            e.preventDefault();

            copyBtn.click();

        }

    }

});