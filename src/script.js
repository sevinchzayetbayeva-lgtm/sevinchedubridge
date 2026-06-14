let joinBtn = document.querySelector(".card button");

let startBtn = document.getElementById("startBtn");

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let result = document.getElementById("result");

// Join Now
joinBtn.onclick = function() {
  if (!nameInput || !emailInput || !result) {
    alert("HTML elementlar topilmadi!");
    return;
  }

  if (nameInput.value === "" || emailInput.value === "") {
    result.innerHTML = "Iltimos, ism va email kiriting!";
    return;
  }

  result.innerHTML =
    "Rahmat, " + nameInput.value + "! Siz EduBridge ga qo‘shildingiz.";
}

// Start Free scroll
if (startBtn) {
  startBtn.onclick = function() {
    document.querySelector(".card").scrollIntoView({
      behavior: "smooth"
    });
  }
}