const loadBtn = document.getElementById("loadBtn");
const resultBox = document.getElementById("result");

loadBtn.addEventListener("click", async () => {
    resultBox.innerHTML = "Loading news...";

    // fallback news in case API fails
    const fallbackNews = [
        { title: "Global markets show steady growth today.", desc: "Analysts say the rise is due to strong international performance." },
        { title: "New tech innovation presented at world summit.", desc: "Experts believe it could change the future of AI." },
        { title: "International sports event brings nations together.", desc: "Thousands gathered to celebrate unity and competition." }
    ];

    try {
        const res = await fetch("https://gnews.io/api/v4/top-headlines?category=world&apikey=demo");

        if (!res.ok) throw new Error("API error");

        const data = await res.json();

        if (!data.articles || data.articles.length === 0) {
            throw new Error("No news found");
        }

        // pick one random news article
        const news = data.articles[Math.floor(Math.random() * data.articles.length)];

        resultBox.innerHTML = `
            <h3>${news.title}</h3>
            <p>${news.description ? news.description : "No description available."}</p>
            <small><strong>Source:</strong> ${news.source.name}</small>
        `;
    } catch (error) {
        console.log("Using fallback news. Error:", error);

        const randomFallback = fallbackNews[Math.floor(Math.random() * fallbackNews.length)];

        resultBox.innerHTML = `
            <h3>${randomFallback.title}</h3>
            <p>${randomFallback.desc}</p>
            <small><strong>Source:</strong> Local Sample</small>
        `;
    }
});