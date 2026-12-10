// Hoja de estilos de la web. Los colores viven en variables CSS (:root)
// para poder ajustar la paleta en un único sitio.
export const ESTILOS = `
:root {
  --fondo: #faf5ee;
  --superficie: #ffffff;
  --superficie-suave: #f1e6d8;
  --texto: #3b2f2a;
  --texto-suave: #6b584d;
  --acento: #9c4a2f;
  --acento-hover: #7f3a22;
  --sobre-acento: #ffffff;
  --borde: #e2d3c1;
  --aviso: #9a2f1f;
  --aviso-fondo: #fbe9e4;
  --foco: #1f5f8b;
  --sombra: 0 1px 2px rgba(59, 47, 42, 0.06), 0 4px 12px rgba(59, 47, 42, 0.06);
  --fuente-titulos: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  --fuente-cuerpo: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --espacio: 1.5rem;
  --radio: 12px;
}

*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  font-family: var(--fuente-cuerpo);
  font-size: 1rem;
  line-height: 1.6;
  color: var(--texto);
  background: var(--fondo);
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3 {
  font-family: var(--fuente-titulos);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
  margin: 0 0 1rem;
  overflow-wrap: anywhere;
}
h1 { font-size: 2.25rem; }
h2 { font-size: 1.5rem; }
h3 { font-size: 1.2rem; }
p { margin: 0 0 1rem; }

a { color: var(--acento); text-underline-offset: 3px; }
a:hover { color: var(--acento-hover); }
a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, .boton:focus-visible {
  outline: 3px solid var(--foco);
  outline-offset: 2px;
}

.cabecera, .pie {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  padding: 1.25rem var(--espacio);
}
.cabecera {
  background: var(--superficie);
  border-bottom: 1px solid var(--borde);
}
.cabecera nav { display: flex; gap: 1.25rem; }
.cabecera nav a { color: var(--texto); text-decoration: none; font-weight: 500; }
.cabecera nav a:hover { color: var(--acento); text-decoration: underline; }
.pie {
  margin-top: 3rem;
  background: var(--superficie-suave);
  border-top: 1px solid var(--borde);
  color: var(--texto-suave);
  font-size: 0.9rem;
}
.marca {
  font-family: var(--fuente-titulos);
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  text-decoration: none;
  color: var(--texto);
}
.marca:hover { color: var(--acento); }

main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem var(--espacio);
}

.rejilla {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--espacio);
}
.tarjeta {
  background: var(--superficie);
  padding: 1.25rem;
  border: 1px solid var(--borde);
  border-radius: var(--radio);
  box-shadow: var(--sombra);
  overflow-wrap: anywhere;
}
.tarjeta h2, .tarjeta h3 { font-size: 1.2rem; margin-bottom: 0.5rem; }
.tarjeta p:last-child { margin-bottom: 0; }

.precio { font-weight: 700; color: var(--acento); font-variant-numeric: tabular-nums; }
.agotado {
  display: inline-block;
  padding: 0.15rem 0.7rem;
  border-radius: 999px;
  background: var(--aviso-fondo);
  color: var(--aviso);
  font-size: 0.9rem;
  font-weight: 600;
}

button, .boton {
  display: inline-block;
  padding: 0.7rem 1.4rem;
  border: 0;
  border-radius: 999px;
  background: var(--acento);
  color: var(--sobre-acento);
  font: inherit;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
button:hover, .boton:hover { background: var(--acento-hover); color: var(--sobre-acento); }

input, select, textarea {
  font: inherit;
  color: var(--texto);
  background: var(--superficie);
  padding: 0.55rem 0.75rem;
  border: 1px solid var(--texto-suave);
  border-radius: 8px;
}
input[type="number"] { width: 5rem; }
label { font-weight: 500; }

table { width: 100%; border-collapse: collapse; margin-bottom: var(--espacio); }
th, td { padding: 0.75rem 0.5rem; text-align: left; border-bottom: 1px solid var(--borde); }
th { color: var(--texto-suave); font-size: 0.85rem; font-weight: 600; }

.totales {
  margin: 0;
  padding: 1.25rem;
  background: var(--superficie);
  border: 1px solid var(--borde);
  border-radius: var(--radio);
}
`;
