export const references = {
  pathways: { title: 'Circulatory Pathways', byline: 'OpenStax · Anatomy and Physiology 2e · 2022 · Texto académico', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways' },
  whitesides: { title: 'A Simple Method for Tissue Pressure Determination', byline: 'Whitesides et al. · 1975 · Descripción del método', url: 'https://pubmed.ncbi.nlm.nih.gov/1191023/', id: 'PMID 1191023' },
  brazilTrauma: { title: 'Brazilian guidelines on diagnosis and management of traumatic vascular injuries', byline: 'Sociedades brasileñas de angiología y trauma · 2023 · Guía de práctica clínica', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10647898/' },
  trauma: { title: 'Guía sobre manejo del trauma vascular', byline: 'Wahlgren et al. · ESVS · 2025 · Guía de práctica clínica', url: 'https://pubmed.ncbi.nlm.nih.gov/39809666/', id: 'DOI 10.1016/j.ejvs.2024.12.018' },
  compartment: { title: 'Diagnóstico y manejo del síndrome compartimental de extremidades', byline: 'British Orthopaedic Association · Revisión 2025 · Estándar clínico', url: 'https://www.boa.ac.uk/resource/boast-10-pdf.html' },
  pad: { title: 'Guía sobre enfermedad arterial periférica de extremidades inferiores', byline: 'Gornik et al. · ACC/AHA y sociedades colaboradoras · 2024 · Guía de práctica clínica', url: 'https://pubmed.ncbi.nlm.nih.gov/38743805/', id: 'DOI 10.1161/CIR.0000000000001251' },
  ischemia: { title: 'Guía sobre manejo de la isquemia aguda de extremidad', byline: 'Björck et al. · ESVS · 2020 · Guía de práctica clínica', url: 'https://pubmed.ncbi.nlm.nih.gov/31899099/', id: 'DOI 10.1016/j.ejvs.2019.09.006' },
  anatomy: { title: 'Anatomía arterial de pelvis y miembro inferior', byline: 'StatPearls · NCBI Bookshelf · Revisión narrativa', url: 'https://www.ncbi.nlm.nih.gov/books/NBK544319/' },
  duplex: { title: 'Estándares de exploración ecográfica vascular', byline: 'Society for Vascular Ultrasound · Estándares profesionales', url: 'https://www.svu.org/practice-resources/professional-performance-guidelines/' },
}

export type ReferenceId = keyof typeof references
