const button = document.getElementById("button");
const container = document.querySelector(".container");


window.onload = () => {
    document.cookie = "AhtashamCookie=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    console.log("Window refreshed: Cookie cleared, UI reset.");
};

// This check will now always be false on a fresh reload because of the logic above
if (document.cookie.includes("AhtashamCookie=true")) {
    container.style.display = "none";
}

button.addEventListener("click", () => {
    const date = new Date();
    // We set it for just a few minutes since it only needs to last for the current session
    date.setTime(date.getTime() + (5 * 60 * 1000)); 
    const expires = "expires=" + date.toUTCString();

    document.cookie = `AhtashamCookie=true; ${expires}; path=/; SameSite=Lax`;

    if (document.cookie.includes("AhtashamCookie=true")) {
        // Add the professional hide animation
        container.classList.add("hide");
        
        // Remove from DOM after animation completes (500ms matches CSS transition)
        setTimeout(() => {
            container.style.display = "none";
        }, 500);
        
        console.log("Success: Button clicked, div hidden for this session.");
    } else {
        alert("Cookie could not be set.");
    }
});