import type { Candidate } from "../types";

export const CANDIDATE_LIST: Candidate[] = [
  {
    id: 1,
    name: "Diego Pérez",
  },
  {
    id: 2,
    name: "Sanny Garcia",
  },
  {
    id: 3,
    name: "Michael Rodríguez",
  },
  {
    id: 4,
    name: "Cecilia Martínez",
  },
  {
    id: 5,
    name: "Kevin Sánchez",
  }
]

export const TEMPLATE_CONTENT = {
  invitacion: {
    sms: " Hola [Nombre], te invitamos a participar en el proceso de [nombre del proceso/actividad] que se llevará a cabo el [fecha] a las [hora]. Por favor, confirma tu asistencia respondiendo a este mensaje. ¡Te esperamos!",
    emailSubject: "Invitación al proceso de [nombre del proceso]",
    emailBody: "Estimado/a [Nombre],\n que te encuentres bien. A través de este medio, queremos invitarte a participar en el proceso de [nombre del proceso], que se llevará a cabo el [fecha] a las [hora]. El lugar del encuentro será [dirección/sala virtual].\nTu participación es muy importante para nosotros. Agradeceríamos que confirmes tu asistencia respondiendo a este correo.\nQuedamos atentos a cualquier consulta que puedas tener.\nCordialmente,\n[Nombre del remitente]\n[Puesto]\n[Empresa/Organización]",
  },
  recordatorio: {
    sms: "Hola [Nombre], te recordamos que el proceso de [nombre del proceso/actividad] al que confirmaste tu asistencia se realizará el [fecha] a las [hora]. ¡Te esperamos puntual!",
    emailSubject: "Recordatorio del proceso de [nombre del proceso]",
    emailBody: "Estimado/a [Nombre],\nQueremos recordarte que el proceso de [nombre del proceso], al que amablemente confirmaste tu asistencia, se realizará el [fecha] a las [hora].\nEl evento tendrá lugar en [dirección/sala virtual]. Si tienes alguna duda o necesitas asistencia previa, no dudes en contactarnos.\nTe esperamos puntual.Saludos cordiales,\n[Nombre del remitente]\n[Puesto]\n[Empresa/Organización]",
  },
  personalizado: {
    sms: "",
    emailSubject: "",
    emailBody: "",
  }
};