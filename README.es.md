# ai-pr-review-prompts

Español | **[English](README.md)**

Prompts listos para copiar y pegar que convierten cualquier asistente de IA en un revisor de pull requests. Sin instalacion, sin dependencias, sin configuracion. Copia el prompt, pegalo junto con tu diff y obtén feedback accionable en segundos.

Funciona con **Cursor**, **Claude Code**, **GitHub Copilot**, **ChatGPT**, o cualquier asistente de IA que acepte texto.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Inicio rapido

1. Abre el diff de tu PR (GitHub → Files changed)
2. Copia un prompt de la tabla de abajo
3. Pegalo en tu asistente de IA junto con el diff
4. Obtén feedback estructurado: `archivo → problema → solucion`

Eso es todo. Sin CLI, sin extension, sin API key.

## Prompts

### Calidad de codigo

| Prompt | Enfoque | Ideal para |
|--------|---------|------------|
| [TypeScript](prompts/code-quality/typescript.md) | Seguridad de tipos, deteccion de `any`, casts inseguros | TypeScript, React, Next.js |
| [Python](prompts/code-quality/python.md) | Type hints, modismos, defaults mutables | Python 3.10+ |
| [Go](prompts/code-quality/go.md) | Manejo de errores, goroutine leaks, propagacion de context | Go |
| [Rust](prompts/code-quality/rust.md) | Bloques unsafe, ownership, unwrap en codigo no-test | Rust |
| [General](prompts/code-quality/general.md) | Codigo muerto, duplicacion, naming, numeros magicos | Cualquier lenguaje |

### Seguridad

| Prompt | Enfoque | Ideal para |
|--------|---------|------------|
| [General](prompts/security/general.md) | Secrets, inyeccion, CVEs, credenciales hardcodeadas | Cualquier stack |
| [Auth](prompts/security/auth.md) | Bypasses de auth, control de acceso roto, problemas JWT/sesion | Backend |
| [API](prompts/security/api.md) | Validacion de input, CORS, rate limiting, exposicion de datos | REST, GraphQL |

### Rendimiento

| Prompt | Enfoque | Ideal para |
|--------|---------|------------|
| [General](prompts/performance/general.md) | Queries N+1, cuellos de botella sync, resource leaks | Cualquier stack |
| [React](prompts/performance/react.md) | Re-renders, memoizacion, tamano de bundle, lazy loading | React, Next.js |
| [Database](prompts/performance/database.md) | Optimizacion de queries, indices, selects sin limite | SQL, ORMs |
| [API](prompts/performance/api.md) | Latencia, caching, paginacion, over-fetching | REST, GraphQL, gRPC |

### Arquitectura

| Prompt | Enfoque | Ideal para |
|--------|---------|------------|
| [SOLID](prompts/architecture/solid.md) | Violaciones de SRP, OCP, LSP, ISP, DIP | Codebases OOP |
| [Patterns](prompts/architecture/patterns.md) | Anti-patrones, patrones faltantes, abstracciones con fugas | Cualquier codebase |
| [Complexity](prompts/architecture/complexity.md) | Complejidad ciclomatica, acoplamiento, carga cognitiva | Cualquier codebase |

### Testing

| Prompt | Enfoque | Ideal para |
|--------|---------|------------|
| [Coverage](prompts/testing/coverage.md) | Tests faltantes, paths sin cubrir, edge cases | Cualquier test suite |
| [Quality](prompts/testing/quality.md) | Tests flaky, assertions debiles, acoplamiento a implementacion | Cualquier test suite |

### Accesibilidad

| Prompt | Enfoque | Ideal para |
|--------|---------|------------|
| [Web](prompts/accessibility/web.md) | ARIA, HTML semantico, navegacion por teclado, contraste | Frontend |

### Experiencia de desarrollo

| Prompt | Enfoque | Ideal para |
|--------|---------|------------|
| [Naming](prompts/dx/naming.md) | Nombres ambiguos, convenciones inconsistentes | Cualquier codebase |
| [Documentation](prompts/dx/documentation.md) | Docs faltantes, referencias obsoletas, APIs sin documentar | Librerias, APIs |

## Combos

Prompts multi-dimension que revisan varios aspectos a la vez.

| Combo | Que cubre |
|-------|-----------|
| [Full Review](combos/full-review.md) | Tipos + seguridad + rendimiento + arquitectura + testing |
| [Frontend Review](combos/frontend-review.md) | TypeScript + rendimiento React + accesibilidad |
| [Backend Review](combos/backend-review.md) | Seguridad + rendimiento DB + diseno de API |

## Ejemplo de output

Mira lo que produce la IA cuando usas estos prompts:

- [TypeScript review](examples/typescript-review.md) — 5 problemas de tipos en un PR de Next.js
- [Security review](examples/security-review.md) — 4 vulnerabilidades en una API Express
- [Full review](examples/full-review.md) — Combo multi-dimension en un PR de feature

## Por que existe esto

Los asistentes de IA son buenos revisando codigo, pero solo si haces las preguntas correctas. Prompts vagos producen feedback vago. Estos prompts son especificos, estructurados y probados para producir resultados accionables.

Cada prompt:
- Apunta a una preocupacion especifica (seguridad, tipos, rendimiento, etc.)
- Pide un formato estructurado (`archivo → problema → solucion`)
- Elimina el relleno con "No preamble"
- Funciona igual en todos los asistentes de IA principales

## Estructura del proyecto

```
prompts/
  code-quality/    Seguridad de tipos e idiomas por lenguaje
  security/        Deteccion de vulnerabilidades y codigo seguro
  performance/     Latencia, throughput, optimizacion de recursos
  architecture/    SOLID, patrones, complejidad, acoplamiento
  testing/         Cobertura y calidad de tests
  accessibility/   WCAG, HTML semantico, screen readers
  dx/              Naming, legibilidad, documentacion
combos/            Prompts de revision multi-dimension
examples/          Ejemplos reales de output
```

## Contribuir

Nuevos prompts son bienvenidos. Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para ver la plantilla y las guias.

## Licencia

[MIT](LICENSE)

---

Creado por [Karen Borrero](https://karenborrero.dev) · [@karenborrerodev](https://x.com/karenborrerodev)
