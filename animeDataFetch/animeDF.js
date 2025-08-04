let globalAnimeList = [];

async function fetchData() {
    
    try{
        document.getElementById("loader").style.display = "block";
        const animeName = document.getElementById("animeName").value.toLowerCase();
        const response = await fetch(`https://api.jikan.moe/v4/anime?q=${animeName}`);

        if(!response.ok){
            throw new Error("failed to fetch data");
            
        }
        const data = await response.json();
        globalAnimeList = data.data;
        console.log(data);
        const dataLength= data.data.length;
        const animeSet = document.getElementById("animeSet");
        animeSet.innerHTML = "";

        for(let i=0; i < dataLength; i++){
            const li = document.createElement("li");
            li.textContent = data.data[i].title;
            li.onclick = () => fetchMoreData(i);
            animeSet.appendChild(li);
        }
        document.getElementById("loader").style.display = "none";
    }
    catch(error){
        document.getElementById("loader").style.display = "none";
        console.error(error);
    }
    
}

function fetchMoreData(index) {
    try {
        const anime = globalAnimeList[index];
        selectedAnime = anime; 

        document.getElementById("animeSet").innerHTML = "";

        const animeLabelEng = anime.title;
        const animeImages = anime.images.jpg.image_url;

        const animeNameLabel = document.getElementById("animeNameLabel");
        const animeNameImage = document.getElementById("animeNameImage");

        animeNameLabel.textContent = animeLabelEng;
        animeNameImage.src = animeImages;
        animeNameLabel.classList.add("fade-in");
        animeNameImage.classList.add("fade-in");
        animeNameImage.style.display = "block";
        

        // Hide synopsis and trailer until image is clicked
        document.getElementById("animeSynopsis").style.display = "none";
        document.getElementById("animeTrailer").style.display = "none";
        document.getElementById("animeTrailer").src = "";

    } catch (error) {
        console.error(error);
    }
}

function fetchSandT() {
    if (!selectedAnime) return;

    const synopsis = selectedAnime.synopsis || "Synopsis not available.";
    const trailerUrl = selectedAnime.trailer?.url;
    const numberofEpisode = selectedAnime.episodes;
    const status = selectedAnime.status;

    const imagesData = document.getElementById("animeSynopsis");
    const animeTrailer = document.getElementById("animeTrailer");
    const trailerLabel = document.getElementById("trailerLabel");
    

    imagesData.innerHTML = `<label><strong>Number of Episodes : </strong></label>${numberofEpisode} <br>
                            <label id="animeStatus"><strong> Status : </strong></label>${status}<br> <br>
                            <label><strong>Synopsis :</strong></label><br>${synopsis}`;
    imagesData.style.display = "block";

    imagesData.classList.add("fade-in");
    if (trailerUrl) {
        animeTrailer.classList.add("fade-in");
        trailerLabel.classList.add("fade-in");
    }

    if (trailerUrl) {
        trailerLabel.style.display = "block";
        animeTrailer.src = trailerUrl;
        animeTrailer.style.display = "block";
    } else {
        trailerLabel.style.display = "none";
        animeTrailer.style.display = "none";
    }
}