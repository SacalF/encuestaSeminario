# 🚀 Configuración de la Encuesta de Evaluación

## Requisitos previos
- Cuenta de Supabase con una tabla `evaluaciones` creada
- Proyecto Next.js configurado

## 📋 Estructura de la tabla requerida

Tu tabla de Supabase debe tener las siguientes columnas:

\`\`\`sql
CREATE TABLE evaluaciones (
  id BIGSERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  correo TEXT NOT NULL,
  dominio_tema INTEGER NOT NULL CHECK (dominio_tema >= 1 AND dominio_tema <= 5),
  organizacion_tiempo INTEGER NOT NULL CHECK (organizacion_tiempo >= 1 AND organizacion_tiempo <= 5),
  claridad_exposicion INTEGER NOT NULL CHECK (claridad_exposicion >= 1 AND claridad_exposicion <= 5),
  uso_recursos INTEGER NOT NULL CHECK (uso_recursos >= 1 AND uso_recursos <= 5),
  habilidades_comunicacion INTEGER NOT NULL CHECK (habilidades_comunicacion >= 1 AND habilidades_comunicacion <= 5),
  presentacion_personal INTEGER NOT NULL CHECK (presentacion_personal >= 1 AND presentacion_personal <= 7),
  relevancia_contenido INTEGER NOT NULL CHECK (relevancia_contenido >= 1 AND relevancia_contenido <= 5),
  comentarios TEXT,
  fecha_evaluacion TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

## ⚙️ Configuración paso a paso

### 1. Variables de entorno
1. Copia el archivo `.env.local.example` como `.env.local`
2. Completa las variables con tus credenciales de Supabase:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
\`\`\`

### 2. Encontrar tus credenciales en Supabase
1. Ve a tu proyecto en [supabase.com](https://supabase.com)
2. En el panel lateral, ve a **Settings** → **API**
3. Copia:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Configurar permisos (RLS)
En el SQL Editor de Supabase, ejecuta:

\`\`\`sql
-- Habilitar RLS
ALTER TABLE evaluaciones ENABLE ROW LEVEL SECURITY;

-- Permitir inserción pública (solo para esta tabla de evaluaciones)
CREATE POLICY "Permitir inserción de evaluaciones" ON evaluaciones
  FOR INSERT WITH CHECK (true);

-- Opcional: Permitir lectura solo a usuarios autenticados
CREATE POLICY "Permitir lectura a autenticados" ON evaluaciones
  FOR SELECT USING (auth.role() = 'authenticated');
\`\`\`

## 🎯 Funcionalidades incluidas

- ✅ Validación completa de formularios
- ✅ Integración directa con Supabase
- ✅ Diseño responsive y moderno
- ✅ Manejo de errores robusto
- ✅ Animaciones y feedback visual
- ✅ TypeScript para mayor seguridad
- ✅ Escalas de calificación personalizadas (1-5 y 1-7)

## 🔧 Personalización

Para modificar los criterios de evaluación, edita el array `evaluationCriteria` en `app/page.tsx`.

## 📊 Ver resultados

Puedes consultar las evaluaciones directamente en tu dashboard de Supabase o crear una página de administración personalizada.
