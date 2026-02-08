function updateCounters(){
  const likeDate = new Date("2025-09-02");
  const usDate = new Date("2025-10-10");
  const now = new Date();

  document.getElementById("likeCounter").innerText =
    "Loving you for " + Math.floor((now-likeDate)/86400000) + " days";

  document.getElementById("usCounter").innerText =
    "Us for " + Math.floor((now-usDate)/86400000) + " days";
}
setInterval(updateCounters,3600000);
updateCounters();

function checkAnswers(){
  const a1=document.getElementById("q1").value.toLowerCase();
  const a2=document.getElementById("q2").value.toLowerCase();
  const a3=document.getElementById("q3").value.toLowerCase();
  const a4=document.getElementById("q4").value.toLowerCase();

  if(
    (a1.includes("10")||a1.includes("oct")) &&
    (a3.includes("2")||a3.includes("sep")) &&
    a2.includes("house") &&
    a4.includes("infinity")
  ){
    document.getElementById("gallery").classList.remove("hidden");
    document.getElementById("essay").classList.remove("hidden");
  } else {
    alert("Try again 💭");
  }
}

const no=document.getElementById("no");
no.addEventListener("mouseover",()=>{
  no.style.left=Math.random()*200+"px";
  no.style.top=Math.random()*200+"px";
});

document.getElementById("yes").onclick=()=>{
  document.getElementById("finalMsg").classList.remove("hidden");
};
