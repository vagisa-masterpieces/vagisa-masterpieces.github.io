const songs = [
  ["Hum Tere Saath Hain","An anthem for every Indian household.","Hindi â€¢ Anthem","uHxSTNPEw9s"],
  ["Vaapsi","The comeback anthemâ€”more than a song, a mindset.","Hindi â€¢ Comeback","aI11I8jaZho"],
  ["Na Safar Ka Shor Hai","A gentle Hindi song made for calm and sukoon.","Hindi â€¢ Lofi","eOYVycaKpJA"],
  ["Hadon Ke Paar Jaa","A call to move beyond the limits that hold us back.","Hindi â€¢ Motivation","nQjOk7_5BHU"],
  ["Ram Ram Phonk","Divine energy meets a contemporary phonk sound.","Hindi â€¢ Divine Phonk","-tqqzXgZwjI"],
  ["The Unbroken Spirit","An English anthem for those who keep going.","English â€¢ Resilience","eJRIDl0eIG8"],
  ["Wo Aisa Insaan Bane","A parentâ€™s wish for a child of character and truth.","Hindi â€¢ Family","QkMSrsKThKk"],
  ["Apna Saccha Dham","A soulful tribute to home, family, and parents.","Hindi â€¢ Devotional","9Q2V8nZUbUU"],
  ["Still Here, Still Trying","For nights when simply continuing is courage.","English â€¢ Reflection","vkyG4tuMozw"],
  ["Main Jaan Gaya Main Kaun Hoon","A song about self-discovery and truth within.","Hindi â€¢ Self-discovery","ovtskb57DLM"]
];

document.querySelector("#songGrid").innerHTML = songs.map((song, index) => {
  const [title, note, tag, id, type] = song;
  const url = `https://www.youtube.com/${type === "shorts" ? "shorts/" : "watch?v="}${id}`;
  return `<article class="song-card">
    <div class="song-number">${String(index + 1).padStart(2,"0")}</div>
    <div class="song-wallpaper" style="background-image:url('https://i.ytimg.com/vi/${id}/hqdefault.jpg')">
      <img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="${title} official YouTube thumbnail" onerror="this.style.display='none'">
      <span class="vagisa-badge">âœº Vagisa Original</span><span class="youtube-badge">YouTube</span>
    </div><p class="song-tag">${tag}</p><h3>${title}</h3><p>${note}</p>
    <a href="${url}" target="_blank">Watch on YouTube <span>â†—</span></a>
  </article>`;
}).join("");

document.querySelector(".menu-button").addEventListener("click", function () {
  const nav = document.querySelector("nav"); nav.classList.toggle("open");
  this.textContent = nav.classList.contains("open") ? "Close" : "Menu";
});
document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => document.querySelector("nav").classList.remove("open")));
document.querySelector(".play").addEventListener("click", e => window.open(e.currentTarget.dataset.url, "_blank"));
document.querySelector(".wave").innerHTML = Array.from({length:34}, (_,i) => `<i style="height:${10+(i*13)%24}px"></i>`).join("");