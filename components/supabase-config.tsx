// Archivo de configuración para Supabase
// Instrucciones de configuración:

/*
PASOS PARA CONFIGURAR SUPABASE:

1. Crea una cuenta en https://supabase.com
2. Crea un nuevo proyecto
3. Ve a Settings > API en tu dashboard de Supabase
4. Copia tu Project URL y anon/public key
5. Añade las siguientes variables de entorno a tu proyecto:

En tu archivo .env.local (para desarrollo local):
NEXT_PUBLIC_SUPABASE_URL=tu_project_url_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui

En Vercel (para producción):
- Ve a tu proyecto en Vercel
- Settings > Environment Variables
- Añade las mismas variables

6. Ejecuta los scripts SQL en el SQL Editor de Supabase:
   - scripts/create-evaluaciones-table.sql
   - scripts/create-admin-view.sql

7. La aplicación estará lista para recibir y almacenar evaluaciones!

FUNCIONALIDADES INCLUIDAS:
✅ Formulario completo con validación
✅ Integración con Supabase
✅ Diseño moderno y responsivo
✅ Estados de carga y éxito
✅ Tabla de base de datos con validaciones
✅ Vista de resumen para análisis
✅ Seguridad con Row Level Security (RLS)
*/

export const supabaseInstructions = `
Para configurar Supabase:
1. Reemplaza YOUR_SUPABASE_URL y YOUR_SUPABASE_ANON_KEY en app/page.tsx
2. O mejor aún, usa variables de entorno:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
3. Ejecuta los scripts SQL incluidos en la carpeta scripts/
`
