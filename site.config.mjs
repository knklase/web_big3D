/** Cambia SITE_URL por el dominio real antes de publicar. */
export const SITE_URL = "https://big3d.es";

export const business = {
  name: "Big3D",
  country: "ES",
  phoneDisplay: "+34 624 21 31 27",
  phoneE164: "+34624213127",
  description:
    "Impresión 3D de gran formato en España. Figuras y piezas a tamaño real, de una sola pieza, para escaparates y negocios.",
};

export const whatsappText =
  "Hola, quiero información sobre una figura 3D a tamaño real.";

export const whatsappUrl = `https://wa.me/${business.phoneE164.replace("+", "")}?text=${encodeURIComponent(whatsappText)}`;
