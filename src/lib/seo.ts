import { SITE_CONFIG } from "@/lib/constants";

// <title> de ≤60 caracteres (§7 B0.16): con la marca completa si cabe, si no
// con la corta, y si tampoco, solo el título. Evita la plantilla del layout
// ("%s | Clínica Hispana Cruz #3 Houston"), que llevaba casi todos a 61-106.
// La home y las landings de Google Ads conservan su título (regla 5).
export function seoTitle(title: string): string {
  for (const brand of [SITE_CONFIG.name, "Clínica Cruz"]) {
    const full = `${title} | ${brand}`;
    if (full.length <= 60) return full;
  }
  return title;
}

export const OG_IMAGE = `${SITE_CONFIG.baseUrl}/images/clinic-interior.webp`;

// openGraph y twitter completos: el openGraph de una página reemplaza entero al
// del layout, así que cada página tiene que llevar su imagen.
export function social(title: string, description: string, url: string, image: string = OG_IMAGE) {
  return {
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.name,
      type: "website" as const,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image],
    },
  };
}

// Servicios que son landing de Google Ads (RED.md): título, H1 y meta solo con
// aprobación del usuario.
export const ADS_LANDING_SLUGS = ["ginecologia", "condiciones-cronicas"];

// Título y meta aprobados para las landings de Ads ("procede cruz-3", 2026-10-10).
// Solo cambian el <title> y la meta; el H1 y el texto visible siguen siendo service.title/description.
export const ADS_LANDING_META: Record<string, Partial<Record<"es" | "en", { title?: string; description?: string }>>> = {
  "condiciones-cronicas": {
    "es": {
      "title": "Control de Diabetes, Presión y Colesterol | Cruz #3",
      "description": "Control de diabetes, presión alta y colesterol en Houston, TX: laboratorio con A1C, ajuste de medicamentos y receta electrónica. Sin cita, en español."
    },
    "en": {
      "title": "Diabetes, Blood Pressure & Cholesterol Care | Cruz #3",
      "description": "Diabetes, high blood pressure and cholesterol care on S Braeswood Blvd, Houston: A1C lab work, medication adjustment and e-prescriptions. Walk-in."
    }
  },
  "ginecologia": {
    "es": {
      "title": "Clínica para la Mujer y Ginecología en Houston | Cruz #3",
      "description": "Ginecología cerca de Meyerland y Bellaire: papanicolaou, cultivos, ultrasonido pélvico e inyección anticonceptiva. Primera consulta gratis, con o sin cita."
    },
    "en": {
      "title": "Women's Clinic & Gynecology in Houston | Cruz #3",
      "description": "Gynecology near Meyerland and Bellaire: Pap tests, cultures, pelvic ultrasound and contraceptive injection. First visit free; book ahead or walk in."
    }
  }
};

// <title> y meta de servicios que no son landing de Ads (análisis diario 2026-10-16):
// solo cambia lo que muestra Google; el H1 y el texto visible siguen igual.
export const SERVICE_META: Record<string, Partial<Record<"es" | "en", { title?: string; description?: string }>>> = {
  "examen-dot": {
    "es": {
      "title": "Exámenes Médicos DOT en Houston: Examen Físico CDL | Cruz #3",
      "description": "Exámenes médicos DOT para conductores CDL en Houston, TX: examen físico sin cita, en español, con certificado médico DOT si apruebas y precios accesibles."
    },
    "en": {
      "title": "DOT Medical Exams in Houston: CDL Physical Exam | Cruz #3",
      "description": "DOT physical and CDL medical exam for truck drivers in Houston, TX: walk in, care in Spanish, DOT medical certificate if you pass, and affordable pricing."
    }
  },
  "examenes-sangre": {
    // Análisis diario 2026-12-06: «análisis/exámenes de sangre cerca de mi» (152 impr., pos. 20-25) y el anuncio «Examen de Sangre Cerca de Mi».
    "es": {
      "title": "Exámenes de Sangre Cerca de Mí: Laboratorio en Houston | Cruz #3",
      "description": "Exámenes y análisis de sangre cerca de ti en el suroeste de Houston: biometría, glucosa, colesterol, tiroides, A1C y más. Laboratorio en español, sin cita y sin seguro."
    },
    "en": { "title": "Blood Tests and Lab Work in Houston | Cruz #3" }
  },
  // 2026-11-03: promoción del flyer (50%, $149). Análisis diario 2026-11-02: "sueros vitaminados houston" (pos. 19) y 608 impr. sin clics.
  "sueros-vitaminados": {
    "es": { "title": "Sueros Vitaminados con 50% de Descuento en Houston | Cruz #3" },
    "en": { "title": "Vitamin IV Drips 50% Off in Houston (B12) | Cruz #3" }
  }
};
