{
  const mensagem = "Olá, Débora! Gostaria de agendar uma sessão.";
  const linkWhatsapp = `https://wa.me/5537991195134?text=${encodeURIComponent(mensagem)}`;

  for (const link of document.querySelectorAll("a.whatsapp")) {
    link.href = linkWhatsapp;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    },
    { threshold: 0.3 },
  );

  document.documentElement.classList.add("animar");
  for (const elemento of document.querySelectorAll(".revelar")) {
    observador.observe(elemento);
  }
}
