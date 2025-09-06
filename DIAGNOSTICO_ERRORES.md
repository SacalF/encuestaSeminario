# 🔍 Diagnóstico de Errores - Encuesta de Evaluación

## ❌ Problema: Error al insertar datos

### 🔧 Soluciones Paso a Paso

#### 1. **Verificar Variables de Entorno**
```bash
# Crea el archivo .env.local en la raíz del proyecto
touch .env.local
```

Añade al archivo `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
```

#### 2. **Obtener Credenciales de Supabase**
1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta o inicia sesión
3. Crea un nuevo proyecto
4. Ve a **Settings** → **API**
5. Copia:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

#### 3. **Crear la Tabla en Supabase**
Ejecuta este SQL en el **SQL Editor** de Supabase:

```sql
-- Crear tabla para almacenar las evaluaciones
CREATE TABLE IF NOT EXISTS evaluaciones (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  correo VARCHAR(255) NOT NULL,
  dominio_tema INTEGER NOT NULL CHECK (dominio_tema >= 1 AND dominio_tema <= 5),
  organizacion_tiempo INTEGER NOT NULL CHECK (organizacion_tiempo >= 1 AND organizacion_tiempo <= 5),
  claridad_exposicion INTEGER NOT NULL CHECK (claridad_exposicion >= 1 AND claridad_exposicion <= 5),
  uso_recursos INTEGER NOT NULL CHECK (uso_recursos >= 1 AND uso_recursos <= 5),
  habilidades_comunicacion INTEGER NOT NULL CHECK (habilidades_comunicacion >= 1 AND habilidades_comunicacion <= 5),
  presentacion_personal INTEGER NOT NULL CHECK (presentacion_personal >= 1 AND presentacion_personal <= 7),
  relevancia_contenido INTEGER NOT NULL CHECK (relevancia_contenido >= 1 AND relevancia_contenido <= 5),
  comentarios TEXT,
  fecha_evaluacion TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE evaluaciones ENABLE ROW LEVEL SECURITY;

-- Política para permitir insertar evaluaciones (cualquier usuario puede enviar)
CREATE POLICY "Permitir insertar evaluaciones" ON evaluaciones
  FOR INSERT WITH CHECK (true);
```

#### 4. **Reiniciar el Servidor**
```bash
# Detén el servidor (Ctrl+C)
# Luego reinicia
npm run dev
```

### 🚨 Errores Comunes y Soluciones

| Error | Causa | Solución |
|-------|-------|----------|
| `Missing Supabase environment variables` | Variables no configuradas | Crear `.env.local` con credenciales |
| `relation "evaluaciones" does not exist` | Tabla no existe | Ejecutar script SQL en Supabase |
| `permission denied` | Políticas RLS | Crear política de inserción |
| `duplicate key value` | Email duplicado | Cambiar email o permitir duplicados |
| `network error` | Sin conexión | Verificar internet |

### 🔍 Verificar Configuración

1. **Abrir consola del navegador** (F12)
2. **Intentar enviar una evaluación**
3. **Revisar los mensajes de error** en la consola
4. **Los mensajes ahora son más específicos** y te dirán exactamente qué está mal

### 📞 Si el problema persiste

1. **Revisa la consola del navegador** para mensajes de error específicos
2. **Verifica que la tabla existe** en el dashboard de Supabase
3. **Confirma que las políticas RLS están configuradas**
4. **Asegúrate de que las variables de entorno están correctas**

### ✅ Código Mejorado

He actualizado el código para:
- ✅ **Mejor detección de errores**
- ✅ **Mensajes más específicos**
- ✅ **Verificación de configuración**
- ✅ **Logs detallados en consola**

¡Ahora deberías ver mensajes de error mucho más claros que te dirán exactamente qué necesitas configurar!
