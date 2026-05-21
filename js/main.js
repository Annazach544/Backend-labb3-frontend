const url = "https://backend-labb3.onrender.com/api/experiences";
const experienceList = document.getElementById("experience-list");

async function getExperiences() {
    try {
        const response = await fetch(url);
        const data = await response.json();

        experienceList.innerHTML = "";

        data.forEach(experience => {
            experienceList.innerHTML += `
                <article>
                    <h2>${experience.jobtitle}</h2>
                    <p><strong>Företag:</strong> ${experience.companyname}</p>
                    <p><strong>Plats:</strong> ${experience.location}</p>
                    <p><strong>Period:</strong> ${experience.startdate} - ${experience.enddate}</p>
                    <p>${experience.description}</p>
                    <button onclick="deleteExperience('${experience._id}')">Radera</button>
                </article>
            `;
        });
    } catch (error) {
        experienceList.innerHTML = "<p>Något gick fel vid hämtning av data.</p>";
    }
}

getExperiences();

async function deleteExperience(id) {
    try {
        const response = await fetch(`${url}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Kunde inte radera posten.");
        }

        getExperiences();

    } catch (error) {
        experienceList.innerHTML += "<p>Kunde inte radera posten.</p>";
    }
}