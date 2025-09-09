import { Document,Types } from "mongoose"
export interface IOffre extends Document{
 readonly titre: string
 readonly description: string
 readonly exigences: string
 readonly salaire: number
 readonly localisation: string
 readonly dateFin: Date
 readonly statut: string
 category:Types.ObjectId[]
 condidature:Types.ObjectId[]
 recruteur:Types.ObjectId[]

 
}