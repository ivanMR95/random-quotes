const quotes = [
    "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
    "El único modo de hacer un gran trabajo es amar lo que haces.",
    "No cuentes los días, haz que los días cuenten.",
    "Si puedes soñarlo, puedes hacerlo.",
    "Hazlo, y si tienes miedo, hazlo con miedo.",
    "No hay nada nuevo, salvo lo que se ha ovidado.",
    "El tamaño de su éxito se mide por la fuerza de su deseo; el tamaño de tu sueño; y cómo manejas la decepción en el camino.",
    "La parte difícil es dejar ir tus sueños... la fácil es soñar otra vez.",
    "He aquí mi secreto: no se ve bien más que con el corazón. Lo esencial es invisible a los ojos.",
    "Merecemos la vida, dándola",
    "Elija a su mujer por la oreja mucho más que por los ojos.",
    "Madre eres la estrella de mi vida que hace brillar mis días más oscuros, que hace que mi corazón se caliente en el frío. ¡Eres la pureza del amor!"
  ];
  
  const btn = document.getElementById("btn");
  const quote = document.getElementById("quote");
  
  btn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quote.textContent = quotes[randomIndex];
  });
  