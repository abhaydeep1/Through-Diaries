let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

function displayReviews(data = reviews) {
    let container = document.getElementById("reviews");
    container.innerHTML = "";

    data.forEach((r, index) => {
        let shortText = r.text.length > 100 
            ? r.text.substring(0, 100) + "..." 
            : r.text;

        container.innerHTML += `
        <div class="card">
            <img src="${r.image}">
            <h3>${r.title}</h3>
            <p>${r.rating}</p>

            <p id="text-${index}">
                ${shortText}
            </p>

            ${r.text.length > 100 ? `<span class="read-more" onclick="toggleText(${index}, \`${r.text}\`, \`${shortText}\`)">Read More</span>` : ""}

            <button onclick="deleteReview(${index})">Delete</button>
        </div>
        `;
    });
}

function addReview() {
    let title = document.getElementById("title").value;
    let file = document.getElementById("image").files[0];
    let rating = document.getElementById("rating").value;
    let text = document.getElementById("review").value;

    let reader = new FileReader();

    reader.onload = function () {
        reviews.push({
            title,
            image: reader.result,
            rating,
            text
        });

        localStorage.setItem("reviews", JSON.stringify(reviews));
        displayReviews();
    };

    if (file) reader.readAsDataURL(file);
}

function deleteReview(index) {
    reviews.splice(index, 1);
    localStorage.setItem("reviews", JSON.stringify(reviews));
    displayReviews();
}

function searchReview() {
    let val = document.getElementById("search").value.toLowerCase();

    let filtered = reviews.filter(r =>
        r.title.toLowerCase().includes(val)
    );

    displayReviews(filtered);
}

displayReviews();
function displayReviews(data = reviews) {
    let container = document.getElementById("reviews");
    container.innerHTML = "";

    data.forEach((r, index) => {
        let shortText = r.text.length > 100 
            ? r.text.substring(0, 100) + "..." 
            : r.text;

        container.innerHTML += `
        <div class="card">
            <img src="${r.image}">
            <h3>${r.title}</h3>
            <p>${r.rating}</p>

            <p id="text-${index}">
                ${shortText}
            </p>

            ${r.text.length > 100 ? `<span class="read-more" onclick="toggleText(${index}, \`${r.text}\`, \`${shortText}\`)">Read More</span>` : ""}

            <button onclick="deleteReview(${index})">Delete</button>
        </div>
        `;
    });
}