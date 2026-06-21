# EPIRSA — Rediseño conceptual 2026

Maqueta de rediseño de la web de **EPIRSA** ([epirsa.com](https://epirsa.com)), distribuidor de
componentes y soluciones para telecomunicación, electrónica industrial y protección
electrostática (ESD) — fundada en 1983 en Alcorcón (Madrid).

Preparada por **Vexelar** como propuesta visual de modernización.

## Qué es

Sitio **estático** (HTML + CSS + JS sin frameworks ni build) pensado para desplegarse en
GitHub Pages. Moderniza la cara pública de la web con un sistema de diseño propio
(tema "señal / conectividad"), tipografía Space Grotesk + Inter, hero con gradientes,
scroll-reveal y diseño totalmente responsive.

## Páginas

| Archivo | Página |
|---|---|
| `index.html` | Inicio (hero, mercados, catálogo, servicios, CTA) |
| `mercados.html` | Los 11 mercados que cubre EPIRSA |
| `catalogo.html` | Vitrina de las 9 familias de producto + referencias destacadas |
| `nosotros.html` | Quiénes somos (historia, valores, timeline, certificaciones) |
| `contacto.html` | Contacto con formulario (mailto) y mapa |

## Alcance y limitaciones

Es una **maqueta de la cara pública**, no un reemplazo de la tienda online. La tienda real
(catálogo con miles de referencias, precios en vivo, carrito y cuenta de cliente) requiere un
backend de e-commerce que **GitHub Pages no puede ejecutar** (solo sirve archivos estáticos).
Las referencias mostradas son reales del catálogo de EPIRSA, a modo de vitrina.

## Contenido

Textos, datos de contacto, mercados, familias de producto y marcas (Andrew, CommScope,
Rosenberger, TE Connectivity, Binder) provienen del sitio actual de EPIRSA. El diseño,
la identidad visual y la redacción comercial son nuevos.

## Desarrollo local

No requiere build. Abrir `index.html` o servir la carpeta:

```bash
python -m http.server 8000
```

---
© EPIRSA. Concepto de rediseño preparado por Vexelar.
