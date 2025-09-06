-- Vista para análisis de evaluaciones con promedios
CREATE OR REPLACE VIEW evaluaciones_resumen AS
SELECT 
  COUNT(*) as total_evaluaciones,
  ROUND(AVG(dominio_tema::numeric), 2) as promedio_dominio_tema,
  ROUND(AVG(organizacion_tiempo::numeric), 2) as promedio_organizacion_tiempo,
  ROUND(AVG(claridad_exposicion::numeric), 2) as promedio_claridad_exposicion,
  ROUND(AVG(uso_recursos::numeric), 2) as promedio_uso_recursos,
  ROUND(AVG(habilidades_comunicacion::numeric), 2) as promedio_habilidades_comunicacion,
  ROUND(AVG(presentacion_personal::numeric), 2) as promedio_presentacion_personal,
  ROUND(AVG(relevancia_contenido::numeric), 2) as promedio_relevancia_contenido,
  ROUND(
    (AVG(dominio_tema::numeric) + 
     AVG(organizacion_tiempo::numeric) + 
     AVG(claridad_exposicion::numeric) + 
     AVG(uso_recursos::numeric) + 
     AVG(habilidades_comunicacion::numeric) + 
     AVG(presentacion_personal::numeric) + 
     AVG(relevancia_contenido::numeric)) / 7, 2
  ) as promedio_general
FROM evaluaciones;
