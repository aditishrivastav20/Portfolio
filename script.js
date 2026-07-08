const roles = [
  "Computer Science Engineer",
  "Data Science Enthusiast",
  "AI Learner",
  "Cybersecurity Enthusiast",
  "IEEE Vice Chair"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const text = roles[roleIndex];
    const typing = document.getElementById("typing");

    if(!deleting){
        typing.textContent = text.substring(0,charIndex++);
    }else{
        typing.textContent = text.substring(0,charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if(!deleting && charIndex === text.length + 1){
        deleting = true;
        speed = 1500;
    }

    if(deleting && charIndex === 0){
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect,speed);
}

typeEffect();