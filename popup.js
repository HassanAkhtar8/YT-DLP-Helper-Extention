chrome.storage.session.get(["lastToken", "lastUrl"], (data) => {
    if(data.lastToken){
        document.getElementById("empty").style.display = "none";
        document.getElementById("content").style.display = "block";
        document.getElementById("token").textContent = data.lastToken;
        document.getElementById("url").textContent = data.lastUrl;
    }
});

document.getElementById("copyBtn").addEventListener("click", () => {
    chrome.storage.session.get("lastToken", (data) => {
        if(data.lastToken){
            navigator.clipboard.writeText(data.lastToken).then(() => {
                document.getElementById("status").textContent = "Copied to clipboard!";
                setTimeout(() => document.getElementById("status").textContent = "", 2000);
            });
        }
    });
});