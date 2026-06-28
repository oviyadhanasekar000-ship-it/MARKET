/* ==========================================
   MARKETMIND v3.0
   Frontend Controller
========================================== */

let recentSearches = [];
let stockChart = null;

/* -----------------------------
   Load Recent Searches
------------------------------*/

window.onload = function () {

    const stored = localStorage.getItem("marketmind_history");

    if (stored) {

        recentSearches = JSON.parse(stored);

        displayHistory();

    }

};


/* -----------------------------
   Save Search
------------------------------*/

function saveSearch(company) {

    if (!company) return;

    recentSearches = recentSearches.filter(item => item !== company);

    recentSearches.unshift(company);

    if (recentSearches.length > 5) {

        recentSearches.pop();

    }

    localStorage.setItem(

        "marketmind_history",

        JSON.stringify(recentSearches)

    );

    displayHistory();

}


/* -----------------------------
   Display Search History
------------------------------*/

function displayHistory() {

    const history = document.getElementById("history");

    if (!history) return;

    history.innerHTML = "";

    recentSearches.forEach(company => {

        history.innerHTML += `

        <li onclick="selectCompany('${company}')">

            ${company}

        </li>

        `;

    });

}


/* -----------------------------
   Select Company
------------------------------*/

function selectCompany(company) {

    document.getElementById("company").value = company;

}


/* -----------------------------
   Draw Stock Chart
------------------------------*/

function drawChart(company) {

    const ctx = document.getElementById("stockChart").getContext("2d");

    if (stockChart) {

        stockChart.destroy();

    }

    stockChart = new Chart(ctx, {

        type: "line",

        data: {

            labels: [

                "Mon",

                "Tue",

                "Wed",

                "Thu",

                "Fri",

                "Today"

            ],

            datasets: [{

                label: company + " Stock Trend",

                data: [

                    210 + Math.random() * 20,

                    220 + Math.random() * 20,

                    218 + Math.random() * 20,

                    232 + Math.random() * 20,

                    240 + Math.random() * 20,

                    245 + Math.random() * 20

                ],

                borderColor: "#38bdf8",

                backgroundColor: "rgba(56,189,248,0.25)",

                fill: true,

                tension: 0.4,

                borderWidth: 3

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    labels: {

                        color: "white"

                    }

                }

            },

            scales: {

                x: {

                    ticks: {

                        color: "white"

                    }

                },

                y: {

                    ticks: {

                        color: "white"

                    }

                }

            }

        }

    });

}


/* -----------------------------
   MAIN ANALYZE FUNCTION
------------------------------*/

async function analyze() {

    const company = document
        .getElementById("company")
        .value
        .trim();

    if (company === "") {

        alert("Please enter a company.");

        return;

    }

    saveSearch(company);

    document.getElementById("price").innerHTML = "Loading...";
    document.getElementById("change").innerHTML = "Loading...";
    document.getElementById("marketcap").innerHTML = "Loading...";
    document.getElementById("confidence").innerHTML = "Loading...";

    document.getElementById("summary").innerHTML =
        "<h3>Loading Market Summary...</h3>";

    document.getElementById("report").innerHTML =
        "<h3>Generating AI Investment Brief...</h3>";

    try {

        const agent = await runAgents(company);

        const market = await getMarketData(company);


                /* -----------------------------
           Update Metric Cards
        ------------------------------*/

        document.getElementById("price").innerHTML =
            market.price;

        document.getElementById("change").innerHTML =
            market.change;

        document.getElementById("marketcap").innerHTML =
            market.marketCap;

        document.getElementById("confidence").innerHTML =
            agent.confidence;


        /* -----------------------------
           Market Summary
        ------------------------------*/

        document.getElementById("summary").innerHTML = `

        <h3>${company.toUpperCase()}</h3>

        <p><b>💰 Current Price:</b> ${market.price}</p>

        <p><b>📈 Day Change:</b> ${market.change}</p>

        <p><b>🏢 Market Cap:</b> ${market.marketCap}</p>

        <p><b>📊 Trading Volume:</b> ${market.volume}</p>

        <p><b>📉 P/E Ratio:</b> ${market.pe}</p>

        <p><b>📈 52 Week High:</b> ${market.high52}</p>

        <p><b>📉 52 Week Low:</b> ${market.low52}</p>

        <p><b>📊 Trend:</b> ${market.trend}</p>

        <p><b>🎯 AI Confidence:</b> ${agent.confidence}</p>

        <p><b>😊 Market Sentiment:</b> ${agent.sentiment}</p>

        <p><b>⚠ Risk Level:</b> ${agent.risk}</p>

        `;


        /* -----------------------------
           AI Investment Brief
        ------------------------------*/

        const report = await generateAIReport({

            ...market,

            ...agent

        });

        document.getElementById("report").innerHTML =
            report;


        /* -----------------------------
           Draw Stock Chart
        ------------------------------*/

        drawChart(company);


        /* -----------------------------
           Color Indicators
        ------------------------------*/

        const change = document.getElementById("change");

        if (market.change.includes("-")) {

            change.style.color = "#ef4444";

        } else {

            change.style.color = "#22c55e";

        }

        document.getElementById("confidence").style.color =
            "#38bdf8";

    }

    catch (error) {

        console.error(error);

        document.getElementById("summary").innerHTML = `

        <h3>⚠ Error</h3>

        <p>

        Unable to retrieve live market data.

        </p>

        <p>

        Please try another stock symbol.

        </p>

        `;

        document.getElementById("report").innerHTML = `

        <h3>System Error</h3>

        <p>

        AI Report could not be generated.

        </p>

        `;

    }

}