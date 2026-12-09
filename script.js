const riders = [
    {
        name: "James Salamatin",
        age: 18,
        role: "Point Guard/PG",
        experience: "Meron na",
        photo: "pictures/jems.jpg"
    },
    {
        name: "Henry Infante",
        age: 69,
        role: "Security Guard/SG",
        photo: "pictures/hens.jpg"
    },
    {
        name: "Ralph Pineda",
        age: 18,
        role: "Small Forward/SF",
        photo: "pictures/raprap.jpg"
    },
  {
    name: "Andrew Abner",
    age: 18,
    role: "Center/C",
    photo: "pictures/ane.jpg"
},
    {
        name: "Jymn Malinao",
        age: 27,
        role: "Power Forward/PF",
        photo: "pictures/jms.jpg"
    }
];

const passengers = [
    {
        name: "Emmer Ablero",
        age: 18,
        photo: "pictures/mes.jpg"
    },
    {
        name: "Ken Pineda",
        age: 18,
        photo: "pictures/ks.jpg"
    },
    {
        name: "Jacob Fuentes",
        age: 16,
        photo: "pictures/cobcb.jpg"
    },
    {
        name: "RA Jamela",
        age: 18,
        photo: "pictures/ralp.jpg"
    },
    {
        name: "Junmar Fajardo",
        age: 36,
        photo: "pictures/mar.jpg"
    }
];

const motorcycles = [
    {
        brand: "Honda Click v3",
        color: "Red",
        type: "Scooter Motorcycle",
        photo: "pictures/clek.jpg"
    },
    {
        brand: "Honda Smash",
        color: "Black",
        type: "Manual Motorcycle",
        photo: "pictures/mash.jpg"
    },
    {
       brand: "Honda Click v2",
        color: "Orange",
        type: "Scooter Motorcycle",
        photo: "pictures/bakal.jpg"
    },
    {
        brand: "Honda Click v4",
        color: "Black",
        type: "Scooter Motorcycle",
        photo: "pictures/clik.jpg"
    },
    {
       brand: "Honda Click v4",
        color: "Black",
        type: "Scooter Motorcycle",
        photo: "pictures/lik.jpg"
    }
];

// Escape information before displaying it.
function safe(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Display people
function displayPeople(data, subtitle) {

    return `
        <div class="page-title">
            <h1>${subtitle}</h1>
            <p>Meet the members of our Gala Trip.</p>
        </div>

        <div class="card-grid">
            ${data.map(person => `
                <div class="card">

                    <img
                        src="${safe(person.photo)}"
                        alt="${safe(person.name)}"
                        onerror="this.src='https://placehold.co/600x450?text=Profile+Photo'"
                    >

                    <div class="card-info">

                        <h3>${safe(person.name)}</h3>

                        <p>Age: ${safe(person.age)}</p>

                        ${person.experience ?
                            `<p>${safe(person.experience)}</p>` : ""
                        }

                    </div>
                </div>
            `).join("")}
        </div>
    `;
}

// Display motorcycles
function displayMotorcycles() {

    return `
        <div class="page-title">
            <h1>Our Motorcycles</h1>
            <p>Meet the five motorcycles joining our journey.</p>
        </div>

        <div class="card-grid motor-grid">

            ${motorcycles.map(motor => `
                <div class="card">

                    <img
                        src="${safe(motor.photo)}"
                        alt="${safe(motor.brand)} ${safe(motor.model)}"
                        onerror="this.src='https://placehold.co/700x450?text=Motorcycle'"
                    >

                    <div class="card-info">

                        <h3>${safe(motor.brand)} ${safe(motor.model)}</h3>

                        <p>Type: ${safe(motor.type)}</p>

                        <p>Color: ${safe(motor.color)}</p>

                        <span class="motor-label">
                            Registered Motorcycle
                        </span>

                    </div>
                </div>
            `).join("")}

        </div>
    `;
}

// Home page
function displayHome() {

    return `
        <section class="hero">

            <h1>Gala Trip</h1>

            <p>Ride Together, Create Memories!</p>

            <a href="destination.html" class="btn">
                Explore Destination
            </a>

        </section>

        <div class="stats">

            <div class="stat-card">
                <p>Total Riders</p>
                <h2>${riders.length}</h2>
            </div>

            <div class="stat-card">
                <p>Total Motorcycles</p>
                <h2>${motorcycles.length}</h2>
            </div>

            <div class="stat-card">
                <p>Total Passengers</p>
                <h2>${passengers.length}</h2>
            </div>

            <div class="stat-card">
                <p>Destination</p>
                <h2>Tagaytay</h2>
            </div>

        </div>

        <div class="page-title">
            <h1>Welcome to Gala Trip!</h1>

            <p>
                Experience adventure, friendship, and unforgettable
                memories with our motorcycle group.
            </p>
        </div>

        <a href="riders.html" class="btn">Meet Our Riders</a>
        <a href="motorcycles.html" class="btn">View Motorcycles</a>
        <a href="passengers.html" class="btn">Meet Passengers</a>
    `;
}

// Destination page
function displayDestination() {

    return `
        <div class="page-title">
            <h1>Our Destination</h1>
            <p>Discover our planned travel destination.</p>
        </div>

        <div class="destination-box">

            <img
                src="pictures/grup.jpg"
                alt="Group Picture"
            >

            <div class="destination-info">

                <h2>Laguna or Batangas</h2>

                <p>
                    Laguna and Batangas are popular destinations known for
                    their cool weather, beautiful landscapes,
                    and scenic views.
                </p>

                <ul>
                    <li>Beautiful mountain views</li>
                    <li>Cool weather</li>
                    <li>Restaurants and food trips</li>
                    <li>Relaxing tourist attractions</li>
                </ul>

                <a
                    href="https://maps.app.goo.gl/ENeSqVkNQTvoaSWm6"
                    target="_blank"
                    class="btn"
                >
                    Meetup ng mga Pogi
                </a>

            </div>
        </div>
    `;
}

// Trip details page
function displayTrip() {

    return `
        <div class="page-title">
            <h1>Trip Details</h1>
            <p>Important information about our motorcycle gala trip.</p>
        </div>

        <div class="trip-box">

            <h2>Travel Information</h2>

            <div class="trip-item">
                <strong>📅 Date:</strong>
                To be announced
            </div>

            <div class="trip-item">
                <strong>⏰ Departure:</strong>
                6:00 AM
            </div>

            <div class="trip-item">
                <strong>📍 Meeting Point:</strong>
                Road 1 Pembo
            </div>

            <div class="trip-item">
                <strong>🏁 Destination:</strong>
               Laguna or Batangas
            </div>

            <div class="trip-item">
                <strong>🏍 Motorcycles:</strong>
                5 Motorcycles
            </div>

            <div class="trip-item">
                <strong>👥 Participants:</strong>
                5 Riders and 5 Passengers
            </div>

        </div>

        <div class="trip-box">

            <h2>Travel Itinerary</h2>

            <div class="itinerary">
                <time>6:00 AM</time>
                <span>Meet-up and attendance</span>
            </div>

            <div class="itinerary">
                <time>6:30 AM</time>
                <span>Safety check and departure</span>
            </div>

            <div class="itinerary">
                <time>8:30 AM</time>
                <span>Breakfast and rest stop</span>
            </div>

            <div class="itinerary">
                <time>10:00 AM</time>
                <span>Arrival in Batangas/Laguna</span>
            </div>

            <div class="itinerary">
                <time>12:00 PM</time>
                <span>Lunch and group activities</span>
            </div>

            <div class="itinerary">
                <time>3:00 PM</time>
                <span>Prepare for return trip</span>
            </div>

        </div>
    `;
}

// Determine which page is currently open.
const page = document.body.dataset.page;
const content = document.getElementById("content");

// Display the correct page.
switch (page) {

    case "home":
    content.innerHTML = displayHome();
    break;

    case "riders":
        content.innerHTML = displayPeople(riders, "Our Riders");
        break;

    case "motorcycles":
        content.innerHTML = displayMotorcycles();
        break;

    case "passengers":
        content.innerHTML = displayPeople(passengers, "Our Passengers");
        break;

    case "destination":
        content.innerHTML = displayDestination();
        break;

    case "trip":
        content.innerHTML = displayTrip();
        break;

    default:
        content.innerHTML = "<h1>Page Not Found</h1>";
}
