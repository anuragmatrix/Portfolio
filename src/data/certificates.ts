import { CertificateItem } from "@/types/portfolio";

/**
 * CERTIFICATES & CREDENTIALS VAULT
 * --------------------------------
 * Intentionally empty by default — never add placeholder or fake certificates.
 *
 * HOW TO ADD A REAL CERTIFICATE:
 * 1. Put your certificate image (.png/.jpg/.webp) or PDF (.pdf) inside:
 *    /public/certificates/
 * 2. Add an entry to the array below following this template:
 *
 * {
 *   id: "cert-unique-id",
 *   title: "Certificate Title",
 *   issuer: "Issuing Organization",
 *   issueDate: "Month Year",
 *   category: "Hackathon", // "Technical" | "Hackathon" | "Startup & Entrepreneurship" | "Coursework" | "Other"
 *   description: "Short verified description of what this credential represents.",
 *   fileUrl: "/certificates/your-certificate.pdf",
 *   fileType: "pdf", // "image" or "pdf"
 *   credentialId: "OPTIONAL-ID",
 *   verificationUrl: "https://optional-official-verification-link",
 * }
 */
export const certificatesData: CertificateItem[] = [];
