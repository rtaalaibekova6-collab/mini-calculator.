const display = document.getElementById('display');

// Экранга сан же белги кошуу (add / input control)
function appendValue(val) {
    // Катар келген операторлордун ката болуп калбашын көзөмөлдөө
    const lastChar = display.value.slice(-1);
    const operators = ['+', '-', '*', '/'];

    if (operators.includes(val) && operators.includes(lastChar)) {
        // Эгер акыркы белги да оператор болсо, аны жаңысына алмаштырат
        display.value = display.value.slice(0, -1) + val;
    } else {
        display.value += val;
    }
}

// Экранды толук тазалоо (Clear)
function clearDisplay() {
    display.value = "";
}

// Акыркы бир эле санды өчүрүү (delete)
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Эсептөө функциясы (event handling жыйынтыгы)
function calculate() {
    try {
        // input control: бош болсо эсептебейт
        if (display.value === "") return;

        // eval() функциясы жазылган математикалык текстти эсептейт
        const result = eval(display.value);
        
        // Жыйынтык бүтүн санбы же бөлчөкпү текшерип чыгаруу
        display.value = Number.isInteger(result) ? result : result.toFixed(4);
    } catch (error) {
        // Калпыс же туура эмес мисал жазылып калса "Ката" деп чыгарат
        display.value = "Ката";
        setTimeout(clearDisplay, 1500); // 1.5 секунддан кийин экранды тазалайт
    }
}