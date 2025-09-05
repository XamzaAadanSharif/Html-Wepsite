let votes = [0, 0, 0, 0, 0]; // 5 musharax

function vote(candidate) {
  // kordhi codka musharaxa
  votes[candidate - 1]++;
  document.getElementById("votes" + candidate).innerText = votes[candidate - 1];

  // animation effect
  let box = document.querySelectorAll(".candidate")[candidate - 1];
  box.classList.add("voted");
  setTimeout(() => box.classList.remove("voted"), 600);

  // fariin kooban
  alert("Waad u codeysay Musharax " + candidate + " ✅");
}

// muuji musharaxa ugu guuleystay
function showWinner() {
  let maxVotes = Math.max(...votes);
  let winnerIndex = votes.indexOf(maxVotes) + 1;
  document.getElementById("winner").innerText =
    "🏆 Musharaxa ugu codka badan waa: Musharax " + winnerIndex + 
    " oo helay " + maxVotes + " cod";
}