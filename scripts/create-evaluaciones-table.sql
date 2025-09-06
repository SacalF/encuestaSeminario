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

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_evaluaciones_fecha ON evaluaciones(fecha_evaluacion);
CREATE INDEX IF NOT EXISTS idx_evaluaciones_correo ON evaluaciones(correo);

-- Habilitar Row Level Security (RLS)
ALTER TABLE evaluaciones ENABLE ROW LEVEL SECURITY;

-- Política para permitir insertar evaluaciones (cualquier usuario puede enviar)
CREATE POLICY "Permitir insertar evaluaciones" ON evaluaciones
  FOR INSERT WITH CHECK (true);

-- Política para permitir leer evaluaciones (solo administradores)
CREATE POLICY "Permitir leer evaluaciones a administradores" ON evaluaciones
  FOR SELECT USING (auth.role() = 'authenticated');
