function App() {

  const calculate = () => {
    const num1 = parseFloat(document.getElementById('number1').value);
    const num2 = parseFloat(document.getElementById('number2').value);
    const operation = document.getElementById('operation').value;
    const resultDiv = document.getElementById('result');

    // Validation des entrees : on verifie que les deux champs sont bien des nombres
    if (isNaN(num1) || isNaN(num2)) {
      resultDiv.textContent = "Veuillez entrer deux nombres valides.";
      return;
    }

    let result;
    switch (operation) {
      case 'add':
        result = num1 + num2;
        break;
      case 'subtract':
        result = num1 - num2;
        break;
      case 'multiply':
        result = num1 * num2;
        break;
      case 'divide':
        // on empeche la division par zero
        if (num2 === 0) {
          resultDiv.textContent = "Division par zero impossible.";
          return;
        }
        result = num1 / num2;
        break;
      default:
        result = 'Invalid operation';
    }

    resultDiv.textContent = `Resultat : ${result}`;

    // Bonus : on ajoute le calcul a l'historique
    const symboles = { add: '+', subtract: '-', multiply: '*', divide: '/' };
    const ligne = document.createElement('li');
    ligne.textContent = `${num1} ${symboles[operation]} ${num2} = ${result}`;
    document.getElementById('historique').appendChild(ligne);
  };

  return (
    <div id="calculator">
      <h1>Calculatrice</h1>
      <input type="number" id="number1" placeholder="Entrer un nombre" />
      <input type="number" id="number2" placeholder="Entrer un nombre" />
      <select id="operation">
        <option value="add">Addition</option>
        <option value="subtract">Soustraction</option>
        <option value="multiply">Multiplication</option>
        <option value="divide">Division</option>
      </select>
      <button onClick={calculate}>Calculer</button>
      <div id="result"></div>

      <h2>Historique</h2>
      <ul id="historique"></ul>
    </div>
  );
}

export default App
