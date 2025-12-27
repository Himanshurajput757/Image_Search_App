let currentPage = 1;

function searchImage (){
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value;

    if(query.trim() == ''){
        alert("Please enter a search Term.");
        return;
    }
        
const apiKey = "wSrtjRD61_TFqK0OTs1QRteumPfUPf1rVJvEGxJMS10";   //unsplash api key
const apiUrl = `https://api.unsplash.com/search/photos?query=${query}&page=${currentPage}&client_id=${apiKey}`;

fetch(apiUrl)
.then((response)=> response.json())
.then(data => {
    displayImages(data.results);
    console.log(data.results);
    

    const buttonContainer = document.querySelector('.btn-container');
    buttonContainer.style.display = "block";
})
.catch((error)=> console.error("Error fetching images:", error));
}

function displayImages(images){
    const imageContainer = document.getElementById("imageContainer");

    if(currentPage === 1){
        imageContainer.innerHTML = "";
    }

    images.forEach( image => {
        const imgElement = document.createElement('img');
        imgElement.src = image.urls.regular;
        imgElement.alt = image.alt_description;

        const cardElement = document.createElement("div");
        cardElement.classList.add('image-card');
        cardElement.appendChild(imgElement);

        imageContainer.appendChild(cardElement);

    });
    currentPage++;
}

document.addEventListener('DOMContentLoaded', function () {
    const buttonContainer =  document.querySelector('.btn-container');
    buttonContainer.style.display = 'none';
})

function showMore(){
    searchImage();
}
