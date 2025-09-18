document.getElementById("startBtn").addEventListener("click", function(e) {
  e.preventDefault();
  document.querySelector("#solutions").scrollIntoView({
    behavior: "smooth"
  });
});
