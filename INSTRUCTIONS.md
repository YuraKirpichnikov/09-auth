# README
Скопіюйте вміст папки у свій проєкт. Файли з INSTRUCTIONS нижче змініть вручну.

## 0. Підготовка
1. `npm i axios zustand cookie`
2. Скопіюйте папку `api` в `app/api`: https://github.com/goitacademy/react-notehub-styles/tree/hw-09-api-files (нічого в ній не змінюйте).
3. Стилі: https://github.com/goitacademy/react-notehub-styles/tree/hw-09-styles. Покладіть кожен `.module.css` поруч зі своєю сторінкою або компонентом.
4. Перенесіть `app/notes` в `app/(private routes)/notes`. `@modal` залиште в `app`.
5. Видаліть старий `lib/api.ts` та старий токен з `.env`.


## `.env`
На Vercel вкажіть адресу свого сайту (без `/` в кінці).
```
NEXT_PUBLIC_API_URL=http://localhost:3000
```


## `next.config.ts` (додайте `images` до свого конфігу)
```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: 'https', hostname: 'ac.goit.global' }] },
};

export default nextConfig;
```


## `app/layout.tsx` (лише зміни в body, решту залиште)
```tsx
import AuthProvider from '@/components/AuthProvider/AuthProvider';

<TanStackProvider>
  <AuthProvider>
    <Header />
    {children}
    {modal}
    <Footer />
  </AuthProvider>
</TanStackProvider>
```


## Останнє: імпорти у ваших старих файлах
- Серверні `page.tsx` (список нотаток, деталі, `generateMetadata`): `from '@/lib/api/serverApi'`.
- Клієнтські компоненти (`*.client.tsx`, `NoteForm`, `NoteList`, модалка): `from '@/lib/api/clientApi'`.
- Перевірте порядок аргументів `fetchNotes(search, page, tag)` і що `id` має тип `string`.
- Запустіть `npx prettier --write .` та `npm run build`.
