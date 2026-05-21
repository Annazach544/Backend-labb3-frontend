const url = "https://backend-labb3.onrender.com/api/experiences";

const form = document.getElementById("experience-form");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const companyname = document.getElementById("companyname").value.trim();
    const jobtitle = document.getElementById("jobtitle").value.trim();
    const location = document.getElementById("location").value.trim();
    const startdate = document.getElementById("startdate").value.trim();
    const enddate = document.getElementById("enddate").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!companyname || !jobtitle || !location || !startdate || !enddate || !description) {
        message.textContent = "Alla fält måste fyllas i.";
        return;
    }

    const newExperience = {
        companyname,
        jobtitle,
        location,
        startdate,
        enddate,
        description
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newExperience)
        });

        if (!response.ok) {
            throw new Error("Något gick fel vid lagring.");
        }

        message.textContent = "Arbetserfarenheten har lagts till.";
        form.reset();

    } catch (error) {
        message.textContent = "Kunde inte lägga till arbetserfarenheten.";
    }
});