export interface Product {
  id: string;          // Identificador único (obligatorio)
  name: string;        // Nombre comercial
  description: string; // Detalle técnico
  price: number;       // Valor numérico para cálculos
  imageUrl: string;    // Ruta de la imagen
  category?: string;   // Propiedad opcional (uso de ?)
}