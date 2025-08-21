// Générer un nombre aléatoire entre 1 et 100
const target = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const userGuess = parseInt(document.getElementById('userGuess').value);
  const message = document.getElementById('message');
  attempts++;

  if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    message.textContent = " Entrez un nombre valide entre 1 et 100.";
    message.style.color = "orange";
    return;
  }

  if (userGuess < target) {
    message.textContent = " C'est plus !";
    message.style.color = "blue";
  } else if (userGuess > target) {
    message.textContent = " C'est moins !";
    message.style.color = "red";
  } else {
    message.textContent = ` Bravo ! Vous avez trouvé en ${attempts} essai(s) !`;
    message.style.color = "green";
    document.getElementById('userGuess').disabled = true;
  }
}   
