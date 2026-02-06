const botones = document.querySelectorAll(".inscribirse");

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        alert("¡Inscripción abierta próximamente! 🚀");
    });
});
