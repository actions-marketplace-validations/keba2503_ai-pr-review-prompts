# ai-pr-review-prompts

Español | **[English](README.md)**

Reviews automatizados de pull requests con IA. Añade una GitHub Action a tu repo y obtén feedback estructurado de code review en cada PR — solo necesitas un archivo de workflow y una API key.

Funciona con **Anthropic (Claude)**, **OpenAI (GPT)** y **Google (Gemini)**.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Como funciona

```
PR abierta → GitHub Action se dispara → La IA revisa el diff → Review posteado como comentario en la PR
```

## Inicio rapido

Añade este workflow a tu repo en `.github/workflows/pr-review.yml`:

```yaml
name: AI PR Review

on:
  pull_request:
    types: [opened, synchronize]

permissions:
  contents: read
  pull-requests: write

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: keba2503/ai-pr-review-prompts@v2
        with:
          provider: "anthropic"
          api-key: ${{ secrets.ANTHROPIC_API_KEY }}
          review-type: "full"
```

Luego añade tu API key como secreto del repositorio (`Settings → Secrets → Actions`).

Eso es todo. Cada PR recibe un review automatico con IA.

## Configuracion

| Input | Requerido | Default | Descripcion |
|-------|-----------|---------|-------------|
| `provider` | Si | — | Proveedor de IA: `anthropic`, `openai`, o `google` |
| `api-key` | Si | — | API key del proveedor seleccionado |
| `review-type` | No | `full` | Tipo de review a usar (ver tabla abajo) |
| `model` | No | Default del proveedor | Sobreescribir el modelo (ej: `gpt-4o`, `claude-sonnet-4-20250514`) |
| `max-diff-size` | No | `60000` | Caracteres maximos del diff antes de truncar |
| `post-as` | No | `comment` | `comment` (comentario en PR) o `review` (review de GitHub) |

### Modelos por defecto

| Proveedor | Modelo por defecto |
|-----------|-------------------|
| `anthropic` | `claude-sonnet-4-20250514` |
| `openai` | `gpt-4o` |
| `google` | `gemini-2.0-flash` |

## Tipos de review

### Combos

| Tipo | Que revisa |
|------|-----------|
| `full` | Tipos + seguridad + rendimiento + arquitectura + testing |
| `frontend` | TypeScript + rendimiento React + accesibilidad |
| `backend` | Seguridad + rendimiento DB + diseno de API |

### Calidad de codigo

| Tipo | Enfoque | Ideal para |
|------|---------|------------|
| `typescript` | Seguridad de tipos, deteccion de `any`, casts inseguros | TypeScript, React, Next.js |
| `python` | Type hints, modismos, defaults mutables | Python 3.10+ |
| `go` | Manejo de errores, goroutine leaks, propagacion de context | Go |
| `rust` | Bloques unsafe, ownership, unwrap en codigo no-test | Rust |
| `general` | Codigo muerto, duplicacion, naming, numeros magicos | Cualquier lenguaje |

### Seguridad

| Tipo | Enfoque | Ideal para |
|------|---------|------------|
| `security` | Secrets, inyeccion, CVEs, credenciales hardcodeadas | Cualquier stack |
| `security-auth` | Bypasses de auth, control de acceso roto, problemas JWT/sesion | Backend |
| `security-api` | Validacion de input, CORS, rate limiting, exposicion de datos | REST, GraphQL |

### Rendimiento

| Tipo | Enfoque | Ideal para |
|------|---------|------------|
| `performance` | Queries N+1, cuellos de botella sync, resource leaks | Cualquier stack |
| `performance-react` | Re-renders, memoizacion, tamano de bundle, lazy loading | React, Next.js |
| `performance-database` | Optimizacion de queries, indices, selects sin limite | SQL, ORMs |
| `performance-api` | Latencia, caching, paginacion, over-fetching | REST, GraphQL, gRPC |

### Arquitectura

| Tipo | Enfoque | Ideal para |
|------|---------|------------|
| `architecture` | Violaciones SOLID | Codebases OOP |
| `architecture-patterns` | Anti-patrones, patrones faltantes, abstracciones con fugas | Cualquier codebase |
| `architecture-complexity` | Complejidad ciclomatica, acoplamiento, carga cognitiva | Cualquier codebase |

### Testing

| Tipo | Enfoque | Ideal para |
|------|---------|------------|
| `testing` | Tests faltantes, paths sin cubrir, edge cases | Cualquier test suite |
| `testing-quality` | Tests flaky, assertions debiles, acoplamiento a implementacion | Cualquier test suite |

### Otros

| Tipo | Enfoque | Ideal para |
|------|---------|------------|
| `accessibility` | ARIA, HTML semantico, navegacion por teclado, contraste | Frontend |
| `naming` | Nombres ambiguos, convenciones inconsistentes | Cualquier codebase |
| `documentation` | Docs faltantes, referencias obsoletas, APIs sin documentar | Librerias, APIs |

## Ejemplos

### Multiples tipos de review en la misma PR

```yaml
jobs:
  review:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        review-type: [security, performance, typescript]
    steps:
      - uses: keba2503/ai-pr-review-prompts@v2
        with:
          provider: "openai"
          api-key: ${{ secrets.OPENAI_API_KEY }}
          review-type: ${{ matrix.review-type }}
```

### Diferentes proveedores por review

```yaml
jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: keba2503/ai-pr-review-prompts@v2
        with:
          provider: "anthropic"
          api-key: ${{ secrets.ANTHROPIC_API_KEY }}
          review-type: "security"

  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: keba2503/ai-pr-review-prompts@v2
        with:
          provider: "google"
          api-key: ${{ secrets.GOOGLE_AI_API_KEY }}
          review-type: "full"
```

## Uso manual

¿No quieres la Action? Puedes copiar y pegar los prompts manualmente en cualquier asistente de IA.

Explora el directorio [prompts/](prompts/) o los [combos/](combos/) para reviews multi-dimension. Mira [examples/](examples/) para ver outputs de ejemplo.

## Ejemplo de output

Mira lo que produce la IA:

- [TypeScript review](examples/typescript-review.md) — 5 problemas de tipos en un PR de Next.js
- [Security review](examples/security-review.md) — 4 vulnerabilidades en una API Express
- [Full review](examples/full-review.md) — Combo multi-dimension en un PR de feature

## Estructura del proyecto

```
src/                   Codigo fuente de la GitHub Action (TypeScript)
dist/                  Action compilada (auto-generada)
prompts/               Prompts individuales de review (Markdown)
  code-quality/        Seguridad de tipos e idiomas por lenguaje
  security/            Deteccion de vulnerabilidades y codigo seguro
  performance/         Latencia, throughput, optimizacion de recursos
  architecture/        SOLID, patrones, complejidad, acoplamiento
  testing/             Cobertura y calidad de tests
  accessibility/       WCAG, HTML semantico, screen readers
  dx/                  Naming, legibilidad, documentacion
combos/                Prompts de revision multi-dimension
examples/              Ejemplos reales de output
```

## Contribuir

Nuevos prompts y mejoras son bienvenidos. Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para ver la plantilla y las guias.

## Licencia

[MIT](LICENSE)

---

Creado por [Karen Borrero](https://karenborrero.dev) · [@karenborrerodev](https://x.com/karenborrerodev)
