const songs = [
  // POP
  {
    id: 1,
    name: "Sugar",
    artist: "Maroon 5",
    img: "assets/images/Sugar.webp",
    genre: "Pop",
    source: "assets/Audio/Suger.mp3"
  },
  {
    id: 2,
    name: "Shape of You",
    artist: "Ed Sheeran",
    img: "assets/images/Shape-of-You.jpg",
    genre: "Pop",
    source: "assets/Audio/Shape-of-You.mp3"
  },

  // HIP HOP
  {
    id: 3,
    name: "Locked Away",
    artist: "R. City",
    img: "assets/images/locked-away.webp",
    genre: "Hip Hop",
    source: "assets/Audio/locked-away.mp3"
  },
  {
    id: 4,
    name: "Lose Yourself",
    artist: "Eminem",
    img: "assets/images/Lose_Yourself.jpg",
    genre: "Hip Hop",
    source: "assets/Audio/Lose_Yourself.mp3"
  },

  // ROCK
  {
    id: 5,
    name: "Believer",
    artist: "Imagine Dragons",
    img: "assets/images/Believer.jpg",
    genre: "Rock",
    source: "assets/Audio/Believer.mp3"
  },
  {
    id: 6,
  name: "Radioactive",
  artist: "Imagine Dragons",
  img: "assets/images/Radioactive.jpg",
  genre: "Rock",
  source: "assets/Audio/Radioactive.mp3"
  }
];

const toggle = document.getElementById("toggleBtn");
const icon = toggle.querySelector("i");
toggle.addEventListener("click",toggleTheme);

document.body.setAttribute("data-theme","light");

function toggleTheme(){
  const curTheme = document.body.getAttribute("data-theme");


  if(curTheme==="light"){
    document.body.setAttribute("data-theme","dark");
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
    toggle.classList.add("active");
  }else{
    document.body.setAttribute("data-theme","light");
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    toggle.classList.remove("active");
  }
}


let currentSongIndex =0 ;
let filteredSongs = [] ;



const selGenre = document.getElementById("genreSelect");
const listContainer = document.getElementById("songList");
showSongs(selGenre.value);
renderingSong();

function renderingSong(){
const song = filteredSongs[currentSongIndex];
 document.getElementById("songImg").src = song.img;
 document.getElementById("songName").textContent = song.name;
 document.getElementById("songArtist").textContent = song.artist;




const au = document.getElementById("audioPlayer");
au.src=song.source;

au.load();

}




function showSongs(genre){


  listContainer.innerHTML = "";

  

  if(genre=="All"){
    filteredSongs=songs;
  }else{
     filteredSongs = songs.filter((song)=>(song.genre == genre));
  }
 
  filteredSongs.forEach((song,index)=>{
    const item = document.createElement("div");
    item.classList.add("song-item"); 
    item.textContent = `${song.name} - ${song.artist}`


    item.addEventListener("click",()=>{
      currentSongIndex =  index;
      renderingSong();
      au.play();
    })
    listContainer.appendChild(item);


  })
}
selGenre.addEventListener("change", () => {
    showSongs(selGenre.value);
});


const prev = document.getElementById("prev");
prev.addEventListener("click",()=>{
  currentSongIndex = (currentSongIndex -1 +filteredSongs.length) % filteredSongs.length;
 renderingSong();
});

const next = document.getElementById("nxt");
next.addEventListener("click",()=>{
  currentSongIndex = (currentSongIndex + 1) % filteredSongs.length;
  renderingSong();
});

let playLists = [];
let selectedPlayListIndex = null;

const playListName = document.getElementById("playlistName");
const pCreateBtn = document.querySelector(".create-playlist");
const allPlayListContainer = document.getElementById("all-playlist");

pCreateBtn.addEventListener("click",()=>{
  const name = playListName.value.trim();

  if(!name){return;}

  playLists.push({
    name:name,
    songs:[]
  })

  selectedPlayListIndex = selectedPlayListIndex+1;

  playListName.value="";
  renderingPlayList();
});

function renderingPlayList(){
  allPlayListContainer.innerHTML="";
  playLists.forEach((playList,index)=>{
    const pItem = document.createElement("div");
    pItem.classList.add("Item");
    pItem.textContent = playList.name;
    pItem.addEventListener("click",()=>{
      selectedPlayListIndex = index;
      renderingCurrentPLayList();
    });
    allPlayListContainer.appendChild(pItem);

  });
}

function renderingCurrentPLayList(){
  CurPlayListContainer.innerHTML="";
  


  const playlist = playLists[selectedPlayListIndex];

  if (playlist.songs.length === 0) {
    CurPlayListContainer.textContent = "No songs in this playlist";
    return;
  }


  playlist.songs.forEach( id =>{

     const song = songs.find(s => s.id === id);

    const curItem = document.createElement("div");
    curItem.classList.add("Item");
    curItem.textContent = `${song.name} - ${song.artist}`

    CurPlayListContainer.appendChild(curItem);

  });

}
const CurPlayListContainer = document.getElementById("current-playlist");
const plAddBtn = document.getElementById("playListAddBtn");


plAddBtn.addEventListener("click",()=>{
   
if(selectedPlayListIndex==null){
  alert("Select a playList First");
  return;
}
 
const songId = filteredSongs[currentSongIndex].id;
const playlist = playLists[selectedPlayListIndex];

if(!playlist.songs.includes(songId)){
  playlist.songs.push(songId);
}

renderingCurrentPLayList();

});

const searchPlayList = document.getElementById("playlistNameSearch");
const SearchPlBtn = document.querySelector(".search-playlist");

SearchPlBtn.addEventListener("click",()=>{
 
 

  const reqPlayList = playLists.find(pl => pl.name.toLowerCase() === searchPlayList.value.trim().toLowerCase());

  if(!reqPlayList){
    alert("Enter valid Playlist ");
    return;
  }
     selectedPlayListIndex = playLists.indexOf(reqPlayList);
 
    renderingCurrentPLayList();
  


});

const searchSong = document.getElementById("SongNameSearch");
const SearchSongBtn = document.querySelector(".search-song");

SearchSongBtn.addEventListener("click",()=>{

  const sname = searchSong.value;
  const songObj = songs.find((s)=>s.name.toLowerCase()==sname.toLowerCase());

  if(!songObj){
    alert("Song not found");
    return;
  }

  const sid = songObj.id;

  const index = filteredSongs.findIndex((fs)=> fs.id== sid);


  if(index==-1){
    alert("Enter valid Playlist ");
    return;
  }
    
  currentSongIndex = index;
  renderingSong();
  


});

const delBtn = document.querySelector(".del");
delBtn.addEventListener("click",deletePlayList);

function deletePlayList(){

  if( selectedPlayListIndex == null){
    alert("No playlist is selected");
    return;
  }


 playLists.splice(selectedPlayListIndex,1);
 selectedPlayListIndex = null;

 renderingPlayList();
   

}

















