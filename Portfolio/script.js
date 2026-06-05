// TYPE ANIMATION
var typed = new Typed("#typed", {
  strings: [
    "Frontend Developer",
    "UI/UX Designer",
    "Java Swing Developer",
    "Web Enthusiast"
  ],
  typeSpeed:50,
  backSpeed:30,
  loop:true
});

// PARTICLES BACKGROUND
particlesJS("particles", {
  particles: {
    number: { value: 60 },
    size: { value: 3 },
    color: { value: "#00d4ff" },
    line_linked: {
      enable: true,
      color: "#00d4ff"
    }
  }
});

// PROJECT MODAL
function openProject(type){

  let data = "";

  if(type=="calc"){
    data = "<h2>Calculator App</h2><p>HTML, CSS, JS based calculator with full operations.</p>";
  }

  if(type=="portfolio"){
    data = "<h2>Portfolio Website</h2><p>Modern responsive portfolio with animations and glass UI.</p>";
  }

  if(type=="quiz"){
    data = "<h2>Java Quiz App</h2><p>Java Swing OOP based quiz application with timer system.</p>";
  }

  if(type=="travel"){
    data = "<h2>Travel Booking UI</h2><p>Frontend travel booking system UI with modern design.</p>";
  }

  document.getElementById("modal-content").innerHTML = data;
  document.getElementById("modal").style.display = "block";
}

function closeProject(){
  document.getElementById("modal").style.display = "none";
}