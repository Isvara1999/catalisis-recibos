// Los datos reales se leen de variables de entorno (.env.local, no versionado).
// Si no existen, se usan datos de ejemplo. Ver .env.example.
const env = import.meta.env;
export const MARCA = {
  logo_url: "/logotipo-cropped.svg",
  favicon_url: "/isotipo.svg",
  emisor: {
    razon_social: env.VITE_EMISOR_RAZON_SOCIAL || "Tu Marca",
    email: env.VITE_EMISOR_EMAIL || "contacto@ejemplo.com",
    telefono: env.VITE_EMISOR_TELEFONO || "000 000-0000",
    whatsapp: env.VITE_EMISOR_WHATSAPP || "5490000000000",
    cuit: env.VITE_EMISOR_CUIT || "20000000000",
    titular: env.VITE_EMISOR_TITULAR || "Nombre Apellido",
    cbu: env.VITE_EMISOR_CBU || "0000000000000000000000",
    alias_pago: env.VITE_EMISOR_ALIAS || "tu.alias",
    caja_ahorro: env.VITE_EMISOR_CAJA_AHORRO || "0000000000",
    banco: env.VITE_EMISOR_BANCO || "Tu Banco",
  },
  web: env.VITE_WEB || "https://ejemplo.com/",
};
