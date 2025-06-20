const channelId = 'UC4PooiX37Pld1T8J5SYT-SQ';
const url = `https://video-getter.vercel.app/api/latest-video?channelId=${channelId}`;
const loadingText = ["Dinking it and sinking it",
                     "Boiling for safety",
                     "Boopity-boop-boop! researching",
                     "Asking the age old question",
                     "Checking if we're still good",
                     "Checking if it's real hawt",
                     "Remembering nicknames in highschool"]

document.getElementById("video-title").innerHTML = loadingText[Math.floor(Math.random() * loadingText.length)] + "..."
fetch(url)
  .then(res => res.json())
  .then(data => {
    if (data.error) {
        console.error(data.error);
    } else {
        //document.getElementById("video-title").innerHTML = `<a href="${data.videoUrl}">${data.title}</a>`
        window.location.href = data.videoUrl;
      console.log('Most recent weekday video:', data.title, data.videoUrl);
    }
  });