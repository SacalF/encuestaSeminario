"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import {
  GraduationCap,
  Users,
  Clock,
  MessageSquare,
  Presentation,
  User,
  Target,
  Send,
  Star,
  Loader2,
  CheckCircle,
  Sparkles,
  Award,
} from "lucide-react"
import { supabase, type EvaluacionData } from "@/lib/supabase"

interface FormData {
  nombre: string
  correo: string
  dominioTema: string
  organizacionTiempo: string
  claridadExposicion: string
  usoRecursos: string
  habilidadesComunicacion: string
  presentacionPersonal: string
  relevanciaContenido: string
  comentarios: string
}

const evaluationCriteria = [
  {
    id: "dominioTema",
    title: "Dominio del tema",
    description: "El grupo demostró conocimiento y seguridad en el tema",
    icon: GraduationCap,
    scale: 5,
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    id: "organizacionTiempo",
    title: "Organización del tiempo",
    description: "El grupo utilizó adecuadamente el tiempo asignado",
    icon: Clock,
    scale: 5,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "claridadExposicion",
    title: "Claridad de la exposición",
    description: "Las ideas se presentaron de manera clara y comprensible",
    icon: MessageSquare,
    scale: 5,
    gradient: "from-purple-500 to-pink-600",
  },
  {
    id: "usoRecursos",
    title: "Uso de recursos de apoyo",
    description: "Se utilizaron adecuadamente diapositivas, material visual, etc. y apoyaron la comprensión",
    icon: Presentation,
    scale: 5,
    gradient: "from-orange-500 to-red-600",
  },
  {
    id: "habilidadesComunicacion",
    title: "Habilidades de comunicación",
    description: "El grupo se expresó con fluidez, buena dicción y volumen adecuado",
    icon: Users,
    scale: 5,
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    id: "presentacionPersonal",
    title: "Presentación personal",
    description: "El grupo mostró seguridad, lenguaje corporal apropiado y formalidad",
    icon: User,
    scale: 7,
    gradient: "from-rose-500 to-pink-600",
  },
  {
    id: "relevanciaContenido",
    title: "Relevancia del contenido",
    description: "La información presentada fue pertinente y relacionada con el tema central",
    icon: Target,
    scale: 5,
    gradient: "from-green-500 to-emerald-600",
  },
]

export default function EncuestaEvaluacion() {
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    correo: "",
    dominioTema: "",
    organizacionTiempo: "",
    claridadExposicion: "",
    usoRecursos: "",
    habilidadesComunicacion: "",
    presentacionPersonal: "",
    relevanciaContenido: "",
    comentarios: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const { toast } = useToast()

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    if (!formData.nombre.trim() || !formData.correo.trim()) {
      toast({
        title: "⚠️ Campos requeridos",
        description: "Por favor completa tu nombre y correo electrónico.",
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.correo)) {
      toast({
        title: "⚠️ Email inválido",
        description: "Por favor ingresa un correo electrónico válido.",
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    // Validar que todas las calificaciones estén completas
    const evaluationFields = evaluationCriteria.map((criteria) => criteria.id as keyof FormData)
    const missingEvaluations = evaluationFields.filter((field) => !formData[field])

    if (missingEvaluations.length > 0) {
      toast({
        title: "Evaluación incompleta",
        description: "Por favor completa todas las calificaciones antes de enviar.",
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    try {
      // Verificar si Supabase está configurado
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      
      if (!supabaseUrl || !supabaseKey || supabaseUrl.includes("placeholder") || supabaseKey.includes("placeholder")) {
        throw new Error("CONFIGURATION_ERROR")
      }

      const evaluacionData: Omit<EvaluacionData, "id" | "created_at"> = {
        nombre: formData.nombre.trim(),
        correo: formData.correo.trim().toLowerCase(),
        dominio_tema: Number.parseInt(formData.dominioTema),
        organizacion_tiempo: Number.parseInt(formData.organizacionTiempo),
        claridad_exposicion: Number.parseInt(formData.claridadExposicion),
        uso_recursos: Number.parseInt(formData.usoRecursos),
        habilidades_comunicacion: Number.parseInt(formData.habilidadesComunicacion),
        presentacion_personal: Number.parseInt(formData.presentacionPersonal),
        relevancia_contenido: Number.parseInt(formData.relevanciaContenido),
        comentarios: formData.comentarios.trim() || null,
        fecha_evaluacion: new Date().toISOString(),
      }

      console.log("📤 Enviando datos:", evaluacionData)

      const { data, error } = await supabase.from("evaluaciones").insert([evaluacionData]).select()

      if (error) {
        console.error("❌ Error de Supabase:", error)
        throw error
      }

      console.log("✅ Datos insertados exitosamente:", data)

      setIsSubmitted(true)
      toast({
        title: "🎉 ¡Evaluación enviada exitosamente!",
        description: "Gracias por tu evaluación. Ha sido registrada correctamente.",
      })

      // Limpiar formulario después de 2 segundos
      setTimeout(() => {
        setFormData({
          nombre: "",
          correo: "",
          dominioTema: "",
          organizacionTiempo: "",
          claridadExposicion: "",
          usoRecursos: "",
          habilidadesComunicacion: "",
          presentacionPersonal: "",
          relevanciaContenido: "",
          comentarios: "",
        })
        setIsSubmitted(false)
      }, 3000)
    } catch (error: any) {
      console.error("❌ Error al enviar evaluación:", error)

      let errorMessage = "Hubo un problema al guardar tu evaluación. Por favor intenta nuevamente."
      let errorTitle = "❌ Error al enviar"

      if (error.message === "CONFIGURATION_ERROR") {
        errorTitle = "⚠️ Configuración requerida"
        errorMessage = "Supabase no está configurado. Crea un archivo .env.local con tus credenciales de Supabase."
      } else if (error.message?.includes("duplicate") || error.message?.includes("unique")) {
        errorMessage = "Ya existe una evaluación con este correo electrónico."
      } else if (error.message?.includes("network") || error.message?.includes("fetch")) {
        errorMessage = "Error de conexión. Verifica tu internet e intenta nuevamente."
      } else if (error.message?.includes("relation") || error.message?.includes("table")) {
        errorMessage = "La tabla 'evaluaciones' no existe. Ejecuta los scripts SQL en Supabase."
      } else if (error.message?.includes("permission") || error.message?.includes("policy")) {
        errorMessage = "Error de permisos. Verifica las políticas RLS en Supabase."
      } else if (error.message?.includes("invalid") || error.message?.includes("constraint")) {
        errorMessage = "Datos inválidos. Verifica que todos los campos estén completos."
      }

      toast({
        title: errorTitle,
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const getScaleLabel = (value: string, maxScale: number) => {
    const num = Number.parseInt(value)
    if (maxScale === 5) {
      switch (num) {
        case 1:
          return "Muy deficiente"
        case 2:
          return "Deficiente"
        case 3:
          return "Regular"
        case 4:
          return "Bueno"
        case 5:
          return "Excelente"
        default:
          return ""
      }
    } else if (maxScale === 7) {
      switch (num) {
        case 1:
          return "Muy deficiente"
        case 2:
          return "Deficiente"
        case 3:
          return "Insuficiente"
        case 4:
          return "Regular"
        case 5:
          return "Bueno"
        case 6:
          return "Muy bueno"
        case 7:
          return "Excelente"
        default:
          return ""
      }
    }
    return ""
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-top duration-1000">
          <div className="relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-3xl mb-8 shadow-2xl shadow-blue-500/25">
            <GraduationCap className="h-12 w-12 text-white" />
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-pulse">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-6 text-balance">
            Encuesta de Evaluación
          </h1>

          <div className="max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl text-slate-600 mb-6 text-pretty leading-relaxed">
              Evaluación de la presentación:{" "}
            </p>
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-lg opacity-30 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-xl shadow-xl">
                &ldquo;Desarrollo web Moderno&rdquo;
              </div>
            </div>
            <p className="text-sm text-slate-500 mt-6 font-medium flex items-center justify-center gap-2">
              <Award className="h-4 w-4" />
              Seminario 2025
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-10">
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-md hover:shadow-3xl transition-all duration-300 animate-in fade-in slide-in-from-left">
            <CardHeader className="pb-8 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-t-xl">
              <CardTitle className="flex items-center gap-4 text-3xl">
                <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg">
                  <User className="h-7 w-7 text-white" />
                </div>
                <span className="bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent">
                  Información Personal
                </span>
              </CardTitle>
              <CardDescription className="text-lg text-slate-600">
                Completa tus datos para identificar tu evaluación
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4 group">
                  <Label htmlFor="nombre" className="text-base font-bold text-slate-800 flex items-center gap-2">
                    Nombre completo *<span className="text-red-500">●</span>
                  </Label>
                  <Input
                    id="nombre"
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => handleInputChange("nombre", e.target.value)}
                    placeholder="Ingresa tu nombre completo"
                    className="h-14 text-lg border-2 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 rounded-xl transition-all duration-200 group-hover:border-slate-300"
                    required
                  />
                </div>
                <div className="space-y-4 group">
                  <Label htmlFor="correo" className="text-base font-bold text-slate-800 flex items-center gap-2">
                    Correo electrónico *<span className="text-red-500">●</span>
                  </Label>
                  <Input
                    id="correo"
                    type="email"
                    value={formData.correo}
                    onChange={(e) => handleInputChange("correo", e.target.value)}
                    placeholder="tu.correo@ejemplo.com"
                    className="h-14 text-lg border-2 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 rounded-xl transition-all duration-200 group-hover:border-slate-300"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-md hover:shadow-3xl transition-all duration-300 animate-in fade-in slide-in-from-right">
            <CardHeader className="pb-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-xl">
              <CardTitle className="flex items-center gap-4 text-3xl">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-lg">
                  <Star className="h-7 w-7 text-white" />
                </div>
                <span className="bg-gradient-to-r from-purple-700 to-pink-700 bg-clip-text text-transparent">
                  Criterios de Evaluación
                </span>
              </CardTitle>
              <CardDescription className="text-lg text-slate-600">
                Califica cada aspecto de la presentación del 1 al 5 (o 7 para presentación personal)
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-12">
              {evaluationCriteria.map((criteria, index) => {
                const Icon = criteria.icon
                const fieldValue = formData[criteria.id as keyof FormData]

                return (
                  <div
                    key={criteria.id}
                    className="group animate-in fade-in slide-in-from-bottom"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start gap-6 mb-8">
                      <div
                        className={`p-4 rounded-2xl shadow-lg bg-gradient-to-br ${criteria.gradient} group-hover:scale-110 transition-transform duration-200`}
                      >
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-2xl text-slate-900 mb-3">{criteria.title}</h3>
                        <p className="text-slate-600 text-lg leading-relaxed">{criteria.description}</p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-3xl p-8 border-2 border-slate-100 hover:border-slate-200 transition-all duration-200">
                      <RadioGroup
                        value={fieldValue}
                        onValueChange={(value) => handleInputChange(criteria.id as keyof FormData, value)}
                        className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4"
                      >
                        {Array.from({ length: criteria.scale }, (_, i) => i + 1).map((value) => (
                          <div key={value} className="relative">
                            <RadioGroupItem
                              value={value.toString()}
                              id={`${criteria.id}-${value}`}
                              className="peer sr-only"
                            />
                            <Label
                              htmlFor={`${criteria.id}-${value}`}
                              className={`
                                flex flex-col items-center justify-center p-6 rounded-2xl border-3 cursor-pointer
                                transition-all duration-300 hover:scale-110 hover:shadow-xl
                                ${
                                  fieldValue === value.toString()
                                    ? `border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-700 shadow-xl scale-105 ${criteria.gradient.includes("blue") ? "ring-4 ring-blue-200" : "ring-4 ring-indigo-200"}`
                                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 hover:shadow-lg"
                                }
                              `}
                            >
                              <span className="text-3xl font-bold mb-2">{value}</span>
                              {fieldValue === value.toString() && (
                                <span className="text-xs font-bold text-center leading-tight px-2 py-1 bg-blue-100 rounded-full">
                                  {getScaleLabel(value.toString(), criteria.scale)}
                                </span>
                              )}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-md hover:shadow-3xl transition-all duration-300 animate-in fade-in slide-in-from-bottom">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 rounded-t-xl">
              <CardTitle className="flex items-center gap-4 text-3xl">
                <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-lg">
                  <MessageSquare className="h-7 w-7 text-white" />
                </div>
                <span className="bg-gradient-to-r from-orange-700 to-red-700 bg-clip-text text-transparent">
                  Comentarios Adicionales
                </span>
              </CardTitle>
              <CardDescription className="text-lg text-slate-600">
                Comparte cualquier observación, sugerencia o comentario adicional (opcional)
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <Textarea
                value={formData.comentarios}
                onChange={(e) => handleInputChange("comentarios", e.target.value)}
                placeholder="Escribe tus comentarios, sugerencias o observaciones adicionales aquí..."
                className="min-h-[160px] text-lg border-2 border-slate-200 focus:border-orange-500 focus:ring-orange-500/20 resize-none rounded-xl transition-all duration-200"
              />
            </CardContent>
          </Card>

          <div className="flex justify-center pt-12">
            {isSubmitted ? (
              <div className="flex items-center gap-4 px-16 py-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-3xl shadow-2xl animate-in zoom-in scale-110">
                <CheckCircle className="h-8 w-8" />
                <span className="text-2xl font-bold">¡Evaluación Enviada!</span>
                <Sparkles className="h-6 w-6 animate-pulse" />
              </div>
            ) : (
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="relative px-20 py-8 text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 rounded-3xl disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-7 w-7 mr-4 animate-spin" />
                    Enviando evaluación...
                  </>
                ) : (
                  <>
                    <Send className="h-7 w-7 mr-4" />
                    Enviar Evaluación
                  </>
                )}
              </Button>
            )}
          </div>
        </form>

        <Toaster />
      </div>
    </div>
  )
}
