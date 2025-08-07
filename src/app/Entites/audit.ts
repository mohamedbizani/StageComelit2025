// src/app/logs/audit.model.ts
export interface Audit {
  id: number;
  Userid: number;
  User?: { id: number; username: string }; // Optional, adjust based on your User model
  Mouvementid: number;
  Mouvement?: { id: number; destination: string }; // Optional, adjust based on your Mouvement model
  Fournisseurid: number;
  Fournisseur?: { id: number; name: string }; // Optional, adjust based on your Fournisseur model
  Articleid: number;
  Article?: { id: number; name: string }; // Optional, adjust based on your Article model
  actionType: string; // e.g., "Add", "Update", "Delete", "Login", "ExportExcel", "SendEmail"
  actionDate: Date;   // Date of the action
}