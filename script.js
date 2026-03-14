
let images = ["https://picsum.photos/id/1015/800/400", "https://picsum.photos/id/1016/800/400", "https://picsum.photos/id/1018/800/400"];

let index = 0;

function showImage() {
    document.getElementById("carouselImage").src = images[index];
}

function nextImage() {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    showImage();
}

function prevImage() {
    index--;
    if (index < 0) {
        index = images.length - 1;
    }
    showImage();
}


async function getJoke() {
    let response = await fetch("https://official-joke-api.appspot.com/random_joke");

    let data = await response.json();

    document.getElementById("joke").innerText = data.setup + " - " + data.punchline;
}
