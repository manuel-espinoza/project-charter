"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  CalendarDays,
  Users,
  Building2,
  MapPin,
  Clock,
  DollarSign,
  FileText,
  AlertCircle,
  CheckCircle2,
  Plus,
  Contact,
} from "lucide-react"

interface TeamMember {
  name: string
  role: string
}

interface ProjectData {
  name: string
  id: string
  startDate: string
  endDate: string
  serviceManager: string
  practice: string
  client: string
  finalId: string
  country: string
  cells: string
  serviceType: string
  industryType: string
  scope: string
  risks: string
  deliverables: string
  actionStatus: string
  projectRecurrence: string
  paymentConditions: string
  contractedAmount: string
  localCurrency: string
  teamMembers: TeamMember[]
}

const defaultProjectData: ProjectData = {
  name: "WALMART COSTA RICA - 101939 - MORPHO FAMILIA",
  id: "101939",
  startDate: "01/04/2022",
  endDate: "31/07/2022",
  serviceManager: "DAVID ANDRES LOPEZ CAMPOS",
  practice: "PRACTICE DEVELOPMENT",
  client: "WALMART COSTA RICA",
  finalId: "1002",
  country: "CAM",
  cells: "697",
  serviceType: "NA | No Aplica",
  industryType: "",
  scope: "Descripción del alcance No definida",
  risks: "Riesgos No definidos",
  deliverables: "Entregables No definidos",
  actionStatus: "Estatus de Acciones No definidas",
  projectRecurrence: "NO RECURRENTE",
  paymentConditions: "45 días",
  contractedAmount: "N/D",
  localCurrency: "N/D",
  teamMembers: [
    { name: "MARTA EVELYN BARRIENTOS DE CENTENO", role: "Team member" },
    { name: "RICHARD JESUS FERNANDEZ CRUZ", role: "Team member" },
    { name: "RAFAEL ARMANDO IBANEZ DIEGO", role: "Team member" },
    { name: "DAVID ANDRES LOPEZ CAMPOS", role: "Gestor Principal" },
    { name: "RIGOBERTO CAMPOS VEGA", role: "Team member" },
    { name: "KEVIN LUIS MEZA CASTILLO", role: "Team member" },
    { name: "EDWIN ANTONIO MEJIA ALFARO", role: "Team member" },
    { name: "LUIS ERNESTO NAVARRO CASTANEDA", role: "Team member" },
    { name: "JOSUE SAMUEL CASTILLO GETINO", role: "Team member" },
    { name: "IVIS YAMILET VALLADARES ALFARO", role: "Team member" },
  ],
}

export function ProjectCharter() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h5 className="font-bold text-primary-stf">Project Charter</h5>
           
          </div>
          <Badge variant="outline" className="bg-primary-stf text-white border-0 px-4 py-2">
            <FileText className="w-4 h-4 mr-2" />
            Editar
          </Badge>
        </div>

        {/* Project Information */}
        <Card className="border-l-4 border-l-primary-stf shadow-lg">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-white">
            <CardTitle className="flex items-center gap-2 text-primary-stf">
              <Building2 className="w-5 h-5" />
              Información del Proyecto
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Nombre del proyecto</Label>
                <Input
                  value={defaultProjectData.name}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">ID Servicio</Label>
                <Input
                  value={defaultProjectData.id}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">ID Final</Label>
                <Input
                  value={defaultProjectData.finalId}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf flex items-center gap-1">
                  <CalendarDays className="w-4 h-4" />
                  Fecha Inicio
                </Label>
                <Input
                  value={defaultProjectData.startDate}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf flex items-center gap-1">
                  <CalendarDays className="w-4 h-4" />
                  Fecha Fin
                </Label>
                <Input
                  value={defaultProjectData.endDate}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Cliente</Label>
                <Input
                  value={defaultProjectData.client}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
            </div>

            <Separator className="my-6" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  País
                </Label>
                <Input
                  value={defaultProjectData.country}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Células</Label>
                <Input
                  value={defaultProjectData.cells}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Tipo de Servicio</Label>
                <Input
                  value={defaultProjectData.serviceType}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Tipo de Industria</Label>
                <Input
                  value={defaultProjectData.industryType || "No especificado"}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
            </div>

            <Separator className="my-6" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Alcances del Servicio</Label>
                <Textarea
                  value={defaultProjectData.scope}
                  className="min-h-[100px] border-primary-stf/20 focus:border-primary-stf resize-none"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 text-warning-stf" />
                  Riesgos
                </Label>
                <Textarea
                  value={defaultProjectData.risks}
                  className="min-h-[100px] border-primary-stf/20 focus:border-primary-stf resize-none"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Entregables del Proyecto</Label>
                <Textarea
                  value={defaultProjectData.deliverables}
                  className="min-h-[100px] border-primary-stf/20 focus:border-primary-stf resize-none"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-info-stf" />
                  Estatus de Acciones
                </Label>
                <Textarea
                  value={defaultProjectData.actionStatus}
                  className="min-h-[100px] border-primary-stf/20 focus:border-primary-stf resize-none"
                  readOnly
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Information */}
        <Card className="border-l-4 border-l-teal-stf shadow-lg">
          <CardHeader className="bg-gradient-to-r from-teal-50 to-white">
            <CardTitle className="flex items-center gap-2 text-info-stf">
              <DollarSign className="w-5 h-5" />
              Información Financiera
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Recurrencia del Proyecto</Label>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="bg-light-blue-stf text-white">
                    {defaultProjectData.projectRecurrence}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Condiciones de Pago
                </Label>
                <Input
                  value={defaultProjectData.paymentConditions}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Monto Contratado (USD)</Label>
                <Input
                  value={defaultProjectData.contractedAmount}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-secondary-stf">Monto Contratado (Moneda Local)</Label>
                <Input
                  value={defaultProjectData.localCurrency}
                  className="font-medium border-primary-stf/20 focus:border-primary-stf"
                  readOnly
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team and Contacts */}
        <Card className="border-l-4 border-l-green shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-50 to-white">
            <CardTitle className="flex items-center gap-2" style={{ color: "var(--green)" }}>
              <Users className="w-5 h-5" />
              Información de Equipo y Contactos
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Service Manager */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-primary-stf">Gestor de Servicio</h3>
                  <Badge variant="outline" className="border-primary-stf text-primary-stf">
                    Gestor Principal
                  </Badge>
                </div>
                <div className="p-4 bg-gradient-to-r from-blue-50 to-slate-50 rounded-lg border border-primary-stf/20">
                  <p className="font-medium text-primary-stf">{defaultProjectData.serviceManager}</p>
                  <p className="text-sm text-secondary-stf">Practice: {defaultProjectData.practice}</p>
                </div>
              </div>

              {/* Client Contacts */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-primary-stf">Contactos del Cliente</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary-stf text-primary-stf hover:bg-primary-stf hover:text-white bg-transparent"
                  >
                    <Contact className="w-4 h-4 mr-2" />
                    +Contactos
                  </Button>
                </div>
                <div className="p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg border border-primary-stf/20">
                  <p className="text-secondary-stf text-sm">No hay contactos definidos</p>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Team Members */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-primary-stf">Team del Proyecto</h3>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-primary-stf text-primary-stf hover:bg-primary-stf hover:text-white bg-transparent"
                >
                  <Plus className="w-4 h-4 mr-2" />+ Mi Equipo
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {defaultProjectData.teamMembers.map((member, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white rounded-lg border border-slate-200 hover:border-primary-stf/50 transition-colors shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-sm text-primary-stf leading-tight">{member.name}</p>
                        <Badge
                          variant="secondary"
                          className={`mt-2 text-xs ${
                            member.role === "Gestor Principal"
                              ? "bg-primary-stf text-white"
                              : "bg-slate-100 text-secondary-stf"
                          }`}
                        >
                          {member.role}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
