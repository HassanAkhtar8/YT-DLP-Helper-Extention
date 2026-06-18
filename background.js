const segmentPattern = /https:\/\/edge[12]-[\w-]+\.[\w]+\.com\/hls2\/\d{1,2}\/\d{4,5}\/[\w]+\/(index-v1-a1\.m3u8|seg-\d+-v1-a1\.ts)\?t=.+/i;

let lastToken = null;
let lastUrl = null;

chrome.webRequest.onBeforeRequest.addListener(
    (details) => {
        const url = details.url;

        if(segmentPattern.test(url)){
            try {
                const parsedUrl = new URL(url);
                const token = parsedUrl.searchParams.get("t");

                if(token && token !== lastToken){
                    lastToken = token;
                    lastUrl = url;
                    console.log("✅ New token captured:", token);

                    // Store for popup to read
                    chrome.storage.session.set({lastToken: token, lastUrl: url});

                    // Badge on extension icon so user knows token is ready
                    chrome.action.setBadgeText({text: "✓"});
                    chrome.action.setBadgeBackgroundColor({color: "#00aa00"});
                }
            } catch(e) {
                console.error("Failed to parse URL", e);
            }
        }
    },
    {urls: ["<all_urls>"]}
);