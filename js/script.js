// Лабораторна робота №5: Робота із вводом користувача у JavaScript. Частина 1
// Обробка подій DOM та опрацювання вводу користувача.

document.addEventListener("DOMContentLoaded", function (event) {
    console.log("DOM повністю завантажений та побудований. Запуск скрипта...");

    // 1. Обробка динамічного привітання (Аналог Lecture 53-54 JHU)
    const nameInput = document.getElementById("name");
    const sayHelloBtn = document.getElementById("say-hello-btn");
    const contentDiv = document.getElementById("content");
    const titleElement = document.getElementById("title");

    const originalTitle = titleElement.textContent;

    sayHelloBtn.addEventListener("click", function (clickEvent) {
        const name = nameInput.value.trim();

        if (name === "") {
            contentDiv.innerHTML = `<p class="error-text">⚠️ Будь ласка, введіть ім'я перед натисканням кнопки.</p>`;
            return;
        }

        // Динамічна зміна вмісту (innerHTML)
        const message = `<h3 class="greeting-message">Привіт, ${name}! Раді вітати вас.</h3>`;
        contentDiv.innerHTML = message;

        // Перевірка секретного значення "student" (зміна текстового вмісту textContent)
        if (name.toLowerCase() === "student") {
            titleElement.textContent = originalTitle + " & Lovin' it!";
            console.log("Секретне слово активовано! Заголовок змінено на: " + titleElement.textContent);
        } else {
            // Скидання заголовка до початкового стану
            titleElement.textContent = originalTitle;
        }
    });

    // Дозволяємо натискання Enter у полі вводу для зручності
    nameInput.addEventListener("keypress", function (keyEvent) {
        if (keyEvent.key === "Enter") {
            sayHelloBtn.click();
        }
    });

    // 2. Відстеження координат миші за умови затиснутого Shift (Аналог Lecture 55 JHU)
    const bodyElement = document.querySelector("body");
    const coordXElement = document.getElementById("coord-x");
    const coordYElement = document.getElementById("coord-y");
    const shiftDot = document.getElementById("shift-status-dot");
    const shiftText = document.getElementById("shift-status-text");

    bodyElement.addEventListener("mousemove", function (mouseEvent) {
        if (mouseEvent.shiftKey === true) {
            // Візуальне оновлення координат в UI
            coordXElement.textContent = mouseEvent.clientX + " px";
            coordYElement.textContent = mouseEvent.clientY + " px";

            // Оновлення статусу Shift
            shiftDot.classList.add("active");
            shiftText.textContent = "Shift затиснуто (Відстеження координат)";

            // Виведення координат у консоль (як у лекції 55 JHU)
            console.log("Category: " + mouseEvent.clientX + ", " + mouseEvent.clientY);
        } else {
            // Візуальний стан при відпущеному Shift
            shiftDot.classList.remove("active");
            shiftText.textContent = "Shift не натиснуто";
        }
    });

    // Скидаємо значення координат, коли Shift відпускають
    window.addEventListener("keyup", function (keyEvent) {
        if (keyEvent.key === "Shift") {
            coordXElement.textContent = "--";
            coordYElement.textContent = "--";
            shiftDot.classList.remove("active");
            shiftText.textContent = "Shift не натиснуто";
        }
    });
});
