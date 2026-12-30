/* LISTA DE PROYECTOS
   El menú y la portada se crean a partir de esta lista.
   Para añadir un proyecto:
     1. Copia proyectos/_plantilla.html con otro nombre, por ejemplo proyectos/mi-proyecto.html
     2. Añade aquí un bloque { ... } con su título, resumen, página y área
   Áreas disponibles: "contenedores", "redes" y "nube" */

const AREAS = {
  contenedores: { nombre: "Contenedores y web", color: "naranja" },
  redes:        { nombre: "Redes y sistemas",   color: "verde" },
  nube:         { nombre: "Nube y automatización", color: "azul" }
};

const PROYECTOS = [
  {
    titulo: "FD Expres",
    resumen: "WordPress con IA local en Docker",
    pagina: "fd-expres.html",
    area: "contenedores"
  },
  {
    titulo: "Infraestructura en capas",
    resumen: "Router, DMZ e intranet",
    pagina: "infraestructura.html",
    area: "redes"
  },
  {
    titulo: "Ansible en AWS",
    resumen: "Servidores web automatizados",
    pagina: "ansible-aws.html",
    area: "nube"
  }
];
