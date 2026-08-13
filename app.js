// ==========================================
// NPK CHART
// ==========================================

let npkChart = null;

function analyzeSoil() {

    const nitrogen = Number(document.getElementById("nitrogen").value);
    const phosphorus = Number(document.getElementById("phosphorus").value);
    const potassium = Number(document.getElementById("potassium").value);
    const ph = Number(document.getElementById("ph").value);

    if (
        nitrogen === "" ||
        phosphorus === "" ||
        potassium === "" ||
        ph === ""
    ) {
        alert("Please enter all soil values.");
        return;
    }

    if (
        nitrogen < 0 ||
        phosphorus < 0 ||
        potassium < 0 ||
        ph < 0 ||
        ph > 14
    ) {
        alert("Please enter valid soil values.");
        return;
    }

    let recommendations = [];

    // Nitrogen

    if (nitrogen < 40) {
        recommendations.push(
            "Nitrogen is low. Consider using a nitrogen-rich fertilizer such as Urea."
        );
    } else if (nitrogen > 80) {
        recommendations.push(
            "Nitrogen is high. Avoid excessive nitrogen fertilizer."
        );
    } else {
        recommendations.push(
            "Nitrogen level is in a reasonable range."
        );
    }


    // Phosphorus

    if (phosphorus < 30) {
        recommendations.push(
            "Phosphorus is low. DAP or another phosphorus-rich fertilizer may help."
        );
    } else if (phosphorus > 60) {
        recommendations.push(
            "Phosphorus is high. Avoid unnecessary phosphorus fertilizer."
        );
    } else {
        recommendations.push(
            "Phosphorus level is in a reasonable range."
        );
    }


    // Potassium

    if (potassium < 30) {
        recommendations.push(
            "Potassium is low. Consider MOP or another potassium-rich fertilizer."
        );
    } else if (potassium > 60) {
        recommendations.push(
            "Potassium is high. Avoid excessive potassium fertilizer."
        );
    } else {
        recommendations.push(
            "Potassium level is in a reasonable range."
        );
    }


    // pH

    let phMessage = "";

    if (ph < 5.5) {

        phMessage =
            "Soil is acidic. Consider appropriate soil amendments after professional soil testing.";

    } else if (ph > 7.5) {

        phMessage =
            "Soil is alkaline. Consider suitable amendments based on soil testing.";

    } else {

        phMessage =
            "Soil pH is in a generally suitable range for many crops.";
    }


    recommendations.push(phMessage);


    // Display recommendation

    let html = `
        <div class="recommendation-box">

            <h3>🌱 Soil Analysis Result</h3>

            <ul>
    `;

    recommendations.forEach(function (item) {

        html += `<li>${item}</li>`;

    });

    html += `
            </ul>

            <br>

            <p>
                <strong>N:</strong> ${nitrogen}
                &nbsp;&nbsp;
                <strong>P:</strong> ${phosphorus}
                &nbsp;&nbsp;
                <strong>K:</strong> ${potassium}
                &nbsp;&nbsp;
                <strong>pH:</strong> ${ph}
            </p>

        </div>
    `;

    document.getElementById("recommendation").innerHTML = html;


    // Update chart

    updateNPKChart(
        nitrogen,
        phosphorus,
        potassium
    );
}


// ==========================================
// NPK CHART
// ==========================================

function updateNPKChart(n, p, k) {

    const ctx = document
        .getElementById("npkChart")
        .getContext("2d");

    if (npkChart !== null) {
        npkChart.destroy();
    }

    npkChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Nitrogen (N)",
                "Phosphorus (P)",
                "Potassium (K)"
            ],

            datasets: [{
                label: "Soil Nutrient Level",

                data: [n, p, k]
            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            scales: {

                y: {
                    beginAtZero: true
                }

            }

        }

    });
}


// ==========================================
// FERTILIZER CALCULATOR
// ==========================================

function calculateFertilizer() {

    const fertilizer =
        document.getElementById("fertilizerType").value;

    const area =
        Number(document.getElementById("fertilizerArea").value);


    if (area <= 0) {

        alert("Please enter a valid land area.");

        return;
    }


    let quantityPerAcre;


    /*
        These are example quantities for demonstration.
        Actual fertilizer requirements depend on crop,
        soil test and agricultural recommendations.
    */

    if (fertilizer === "urea") {

        quantityPerAcre = 45;

    } else if (fertilizer === "dap") {

        quantityPerAcre = 50;

    } else if (fertilizer === "mop") {

        quantityPerAcre = 30;

    }


    const totalQuantity =
        quantityPerAcre * area;


    let fertilizerName = "";

    if (fertilizer === "urea") {

        fertilizerName = "Urea";

    } else if (fertilizer === "dap") {

        fertilizerName = "DAP";

    } else {

        fertilizerName = "MOP";

    }


    document.getElementById("fertilizerResult").innerHTML = `

        <div class="recommendation-box">

            <h3>🧮 Calculation Result</h3>

            <p>
                Fertilizer:
                <strong>${fertilizerName}</strong>
            </p>

            <p>
                Land Area:
                <strong>${area} acre(s)</strong>
            </p>

            <p>
                Estimated Quantity:
                <strong>${totalQuantity.toFixed(2)} kg</strong>
            </p>

            <br>

            <p>
                ⚠️ This is an educational estimate.
                Actual fertilizer application should be based
                on crop requirements and soil-test recommendations.
            </p>

        </div>
    `;
}


// ==========================================
// WEATHER API
// ==========================================

// IMPORTANT:
// Do NOT put your real API key in a public GitHub repository.
//
// Replace this only for local testing.
// For a public project, use a backend/serverless function
// to keep the API key private.

const WEATHER_API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";


async function getWeather() {

    const city =
        document.getElementById("city").value.trim();


    if (city === "") {

        alert("Please enter a city.");

        return;
    }


    if (
        WEATHER_API_KEY ===
        "YOUR_OPENWEATHERMAP_API_KEY"
    ) {

        document.getElementById("weatherResult").innerHTML = `

            <div class="warning">

                <strong>Weather API key not added.</strong>

                <p>
                    Add your OpenWeatherMap API key
                    before using the weather feature.
                </p>

            </div>

        `;

        return;
    }


    const url =
        `https://api.openweathermap.org/data/2.5/weather?` +
        `q=${encodeURIComponent(city)}` +
        `&appid=${WEATHER_API_KEY}` +
        `&units=metric`;


    try {

        document.getElementById("weatherResult").innerHTML =
            "<p>Loading weather...</p>";


        const response = await fetch(url);


        if (!response.ok) {

            throw new Error(
                "City not found or weather service unavailable."
            );

        }


        const data = await response.json();


        const temperature =
            data.main.temp;

        const feelsLike =
            data.main.feels_like;

        const humidity =
            data.main.humidity;

        const wind =
            data.wind.speed;

        const description =
            data.weather[0].description;


        document.getElementById("weatherResult").innerHTML = `

            <div class="weather-box">

                <h3>🌦️ ${data.name}, ${data.sys.country}</h3>

                <div class="weather-info">

                    <p>
                        🌡️ Temperature:
                        <strong>${temperature}°C</strong>
                    </p>

                    <p>
                        🤗 Feels Like:
                        <strong>${feelsLike}°C</strong>
                    </p>

                    <p>
                        💧 Humidity:
                        <strong>${humidity}%</strong>
                    </p>

                    <p>
                        💨 Wind:
                        <strong>${wind} m/s</strong>
                    </p>

                    <p>
                        ☁️ Condition:
                        <strong>${description}</strong>
                    </p>

                </div>

            </div>

        `;

    } catch (error) {

        document.getElementById("weatherResult").innerHTML = `

            <div class="warning">

                ❌ ${error.message}

            </div>

        `;

    }

}