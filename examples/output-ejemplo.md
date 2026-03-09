# Ejemplo de output: revisión TypeScript (Next.js)

Respuesta típica del agente al usar `prompts/typescript-review.md` en un PR con cambios en componentes y API.

---

**components/UserCard.tsx**

- **Línea 12** – `user` está como `any` implícito porque `getUser()` no tiene tipo de retorno.  
  *Sugerencia:* Definir `type User = { id: string; name: string; avatar?: string }` y tipar el retorno de `getUser(): Promise<User>`.

- **Línea 18** – `onClick` en el botón no está tipado en las props del componente.  
  *Sugerencia:* Añadir `onClick?: () => void` a la interfaz de props.

**app/api/users/route.ts**

- **Línea 5** – `searchParams` se usa como objeto genérico; `get('q')` puede ser `string | null`.  
  *Sugerencia:* Validar antes de usar, p. ej. `const q = searchParams.get('q') ?? ''`, o tipar con `NextRequest` y extraer `searchParams` con tipo.

- **Línea 22** – La respuesta devuelve `any` porque `fetchUsers()` no tiene tipo.  
  *Sugerencia:* Tipar el retorno de `fetchUsers()` (p. ej. `User[]` o `{ users: User[] }`) y usar ese tipo en el `Response.json()`.

**lib/auth.ts**

- **Línea 8** – `session` se asigna a un tipo que permite `undefined`, pero luego se usa sin comprobación.  
  *Sugerencia:* Hacer `if (!session) return null` (o early return) antes de usar `session`.

---

## Resumen

| Archivo              | Issues |
|----------------------|--------|
| `UserCard.tsx`       | 2 (any implícito, props sin tipar) |
| `api/users/route.ts` | 2 (searchParams, retorno any) |
| `lib/auth.ts`        | 1 (session posible undefined) |

**Total: 5.** Priorizar tipar `getUser`/`fetchUsers` y las props de `UserCard`; el resto son arreglos rápidos.
