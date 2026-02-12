function goPage2() {
  window.location.href = "page2.html";
}

function goPage3() {
  window.location.href = "page3.html";
}

function goPage4() {
  window.location.href = "page4.html";
}

function unlock() {
  const pass = document.getElementById("pass").value;
  if (pass === "345") {   // change password here
    document.getElementById("lockBox").style.display = "none";
    document.getElementById("letterBox").classList.remove("hidden");
  } else {
    alert("Wrong passkey 💔");
  }
}

/* Tiny floating hearts */
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}, 400);
