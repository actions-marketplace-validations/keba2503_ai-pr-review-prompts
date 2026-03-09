# cursor-pr-review-prompts

Prompts para revisar PRs con el agente de Cursor. Copias el diff, pegas el prompt, obtienes feedback en segundos.

## Requisitos

- **Cursor Pro** ($20/mes). El agente está en plan de pago.
- Cualquier repo (GitHub, GitLab, etc.).

## Cómo usarlo

1. Abre el diff del PR (en GitHub: "Files changed" → ver el patch o copiar archivos relevantes).
2. Copia el contenido del prompt que quieras usar (desde `prompts/`).
3. Pega en el chat del agente de Cursor junto con el diff o con los archivos en contexto. El agente analiza y devuelve la revisión.

## Prompts disponibles

| Archivo | Cuándo usarlo |
|---------|----------------|
| `prompts/typescript-review.md` | PR con cambios en TypeScript/React: tipos, `any`, props sin tipar. |
| `prompts/security-review.md` | Cambios en API, env, formularios o dependencias: secrets, validación, auth. |
| `prompts/performance-review.md` | Cambios en datos, UI o imports: N+1, re-renders, lazy loading, async. |

## Ejemplo de output

Al usar el prompt de TypeScript en un PR de Next.js, el agente puede devolver algo como [este ejemplo](examples/output-ejemplo.md): comentarios por archivo y un resumen al final.

---

Créditos: [@karenborrerodev](https://github.com/karenborrerodev)
