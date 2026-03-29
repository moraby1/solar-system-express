import express from 'express';
import fetch from 'node-fetch';
const planets = (await import('npm-solarsystem')).default;
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

// Home Route with Random Background
app.get('/', async (req, res) => {
    try {
        let apiKey = "7756a1e81f817c186cf57294e1c19b37b49c54b8f34e7c499ee0ce5cd86cd16e";
        let url = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&featured=true&query=galaxy,stars`;
        let response = await fetch(url);
        let data = await response.json();
        let randomImage = data.urls.full;
        res.render("index", { "image": randomImage });
    } catch (error) {
        res.render("index", { "image": "https://images.unsplash.com/photo-1464802686167-b939a6910659" });
    }
});

// Dynamic Planet Route (Handles all planets)
app.get('/planet', (req, res) => {
    let planetName = req.query.planetName;
    try {
        // Dynamically call the getter from the package (e.g., planets.getEarth())
        let planetInfo = planets[`get${planetName}`]();
        res.render('planet', { planetInfo, planetName });
    } catch (e) {
        res.status(404).send("Planet not found");
    }
});

// NASA APOD Route
app.get('/nasa', async (req, res) => {
    const nasaKey = "9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD";
    // Using the current date as requested (2026-03-29 based on system time)
    const url = `https://api.nasa.gov/planetary/apod?api_key=${nasaKey}`;
    
    try {
        let response = await fetch(url);
        let data = await response.json();
        res.render('nasa', { data });
    } catch (error) {
        res.send("Error fetching NASA data.");
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});