import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Verificar si las variables de entorno están configuradas
if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Variables de entorno de Supabase no configuradas:")
  console.error("- NEXT_PUBLIC_SUPABASE_URL:", supabaseUrl ? "✅ Configurada" : "❌ Faltante")
  console.error("- NEXT_PUBLIC_SUPABASE_ANON_KEY:", supabaseAnonKey ? "✅ Configurada" : "❌ Faltante")
  console.error("\n📝 Para configurar:")
  console.error("1. Crea un archivo .env.local en la raíz del proyecto")
  console.error("2. Añade las variables:")
  console.error("   NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co")
  console.error("   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima")
  console.error("3. Reinicia el servidor de desarrollo")
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co", 
  supabaseAnonKey || "placeholder-key"
)

export interface EvaluacionData {
  id?: number
  nombre: string
  correo: string
  dominio_tema: number
  organizacion_tiempo: number
  claridad_exposicion: number
  uso_recursos: number
  habilidades_comunicacion: number
  presentacion_personal: number
  relevancia_contenido: number
  comentarios?: string
  fecha_evaluacion: string
  created_at?: string
}
