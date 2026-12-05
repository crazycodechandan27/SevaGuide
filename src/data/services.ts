import type { GovernmentService } from "@/types/service";
import { getCategoryById } from "@/data/categories";

// IMPORTANT: The information below is DEMONSTRATION CONTENT ONLY.
// It has not been verified against official Karnataka government sources.
// Do not rely on this content for actual government service applications.
// Always visit official government portals for accurate and current information.

export const SERVICES: GovernmentService[] = [
  {
    id: "1",
    slug: "income-certificate",
    title: {
      en: "Income Certificate",
      kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ",
    },
    category: "identity",
    shortDescription: {
      en: "An official document certifying the annual income of an individual or family, issued by the Revenue Department.",
      kn: "ಕಂದಾಯ ಇಲಾಖೆಯಿಂದ ನೀಡಲಾಗುವ, ವ್ಯಕ್ತಿ ಅಥವಾ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯವನ್ನು ದೃಢೀಕರಿಸುವ ಅಧಿಕೃತ ಪ್ರಮಾಣಪತ್ರ.",
    },
    fullDescription: {
      en: "An Income Certificate is an official document issued by the Karnataka Revenue Department that certifies the annual income of an individual or their family. This certificate is widely required for availing welfare schemes, scholarships, reservations, and various government benefits. It is issued through the Nadakacheri (AJSK) portal.",
      kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರವು ಕರ್ನಾಟಕ ಕಂದಾಯ ಇಲಾಖೆಯು ನೀಡುವ ಅಧಿಕೃತ ದಾಖಲೆಯಾಗಿದ್ದು, ವ್ಯಕ್ತಿ ಅಥವಾ ಅವರ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯವನ್ನು ದೃಢೀಕರಿಸುತ್ತದೆ. ಸರ್ಕಾರದ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು, ಮೀಸಲಾತಿ ಮತ್ತು ವಿವಿಧ ಸವಲತ್ತುಗಳನ್ನು ಪಡೆಯಲು ಈ ಪ್ರಮಾಣಪತ್ರ ಅತ್ಯಗತ್ಯ. ಇದನ್ನು ನಾಡಕಚೇರಿ (AJSK) ಪೋರ್ಟಲ್ ಮೂಲಕ ವಿತರಿಸಲಾಗುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Residency",
          kn: "ನಿವಾಸ ಅರ್ಹತೆ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Applicant must be a resident of Karnataka.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Income Source",
          kn: "ಆದಾಯದ ಮೂಲ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Income from all sources is considered. The applicable limits vary by scheme.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಎಲ್ಲಾ ಮೂಲಗಳಿಂದ ಬರುವ ಒಟ್ಟು ಆದಾಯವನ್ನು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ. ಆದಾಯದ ಮಿತಿಯು ವಿವಿಧ ಯೋಜನೆಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತದೆ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Aadhaar Card",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್ (Aadhaar Card)",
        },
        notes: {
          en: "[Demonstration content] Self-attested copy may be required.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಸ್ವಯಂ ದೃಢೀಕರಿಸಿದ ಪ್ರತಿ ಅಗತ್ಯವಿರಬಹುದು.",
        },
      },
      {
        name: {
          en: "Ration Card",
          kn: "ರೇಷನ್ ಕಾರ್ಡ್ (ಪಡಿತರ ಚೀಟಿ)",
        },
        notes: {
          en: "[Demonstration content] As proof of family composition.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಕುಟುಂಬ ಸದಸ್ಯರ ವಿವರಗಳ ಪುರಾವೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Recent payslip or income declaration",
          kn: "ಇತ್ತೀಚಿನ ವೇತನ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ಆದಾಯ ಘೋಷಣಾಪತ್ರ",
        },
        notes: {
          en: "[Demonstration content] For salaried applicants.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ವೇತನ ಪಡೆಯುವ ನೌಕರರಿಗೆ.",
        },
      },
      {
        name: {
          en: "Self-declaration affidavit",
          kn: "ಸ್ವಯಂ ಘೋಷಣಾ ಪ್ರಮಾಣಪತ್ರ (ಅಫಿಡವಿಟ್)",
        },
        notes: {
          en: "[Demonstration content] For self-employed individuals.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳಿಗೆ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit the Nadakacheri portal",
          kn: "ನಾಡಕಚೇರಿ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "[Demonstration content] Go to the official Nadakacheri (AJSK) website or visit your nearest Atalji Janasnehi Kendra.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅಧಿಕೃತ ನಾಡಕಚೇರಿ (AJSK) ಜಾಲತಾಣಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಹತ್ತಿರದ ಅಟಲ್ ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Register or log in",
          kn: "ನೋಂದಣಿ ಮಾಡಿ ಅಥವಾ ಲಾಗಿನ್ ಆಗಿ",
        },
        description: {
          en: "[Demonstration content] Create an account using your mobile number or log in if you already have one.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಬಳಸಿ ಹೊಸ ಖಾತೆ ರಚಿಸಿ ಅಥವಾ ಈಗಾಗಲೇ ಖಾತೆ ಇದ್ದರೆ ಲಾಗಿನ್ ಆಗಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Select Income Certificate",
          kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Navigate to Revenue Department services and choose Income Certificate.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಕಂದಾಯ ಇಲಾಖೆಯ ಸೇವೆಗಳ ಪಟ್ಟಿಯಲ್ಲಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Fill the application form",
          kn: "ಅರ್ಜಿ ನಮೂನೆಯನ್ನು ಭರ್ತಿ ಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Enter your personal and income details accurately.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ವಿವರಗಳು ಮತ್ತು ಆದಾಯದ ಮಾಹಿತಿಯನ್ನು ನಿಖರವಾಗಿ ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 5,
        title: {
          en: "Upload documents",
          kn: "ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Attach scanned copies of the required documents.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅಗತ್ಯ ದಾಖಲೆಗಳ ಸ್ಕ್ಯಾನ್ ಪ್ರತಿಗಳನ್ನು ಲಗತ್ತಿಸಿ.",
        },
      },
      {
        step: 6,
        title: {
          en: "Submit and track",
          kn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "[Demonstration content] Submit the application and note your acknowledgement number. Track your application status online.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು (Acknowledgment Number) ಪಡೆದುಕೊಳ್ಳಿ. ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿಯ ಪ್ರಗತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
        },
      },
    ],
    officialPortalUrl: "https://nadakacheri.karnataka.gov.in",
    officialPortalName: {
      en: "Nadakacheri (AJSK) Portal",
      kn: "ನಾಡಕಚೇರಿ (AJSK) ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Karnataka Revenue Department — Nadakacheri",
        kn: "ಕರ್ನಾಟಕ ಕಂದಾಯ ಇಲಾಖೆ — ನಾಡಕಚೇರಿ",
      },
      url: "https://nadakacheri.karnataka.gov.in",
    },
    lastVerifiedDate: "2024-01-15",
    isVerified: false,
    isFeatured: true,
    tags: {
      en: ["income", "certificate", "revenue", "nadakacheri", "AJSK"],
      kn: ["ಆದಾಯ", "ಪ್ರಮಾಣಪತ್ರ", "ಕಂದಾಯ", "ನಾಡಕಚೇರಿ", "ಎಜೆಎಸ್‌ಕೆ"],
    },
  },
  {
    id: "2",
    slug: "caste-certificate",
    title: {
      en: "Caste Certificate",
      kn: "ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ",
    },
    category: "identity",
    shortDescription: {
      en: "An official document certifying the caste or community of an individual, required for reservations and welfare schemes.",
      kn: "ವ್ಯಕ್ತಿಯ ಜಾತಿ ಅಥವಾ ಸಮುದಾಯವನ್ನು ದೃಢೀಕರಿಸುವ ಅಧಿಕೃತ ಪ್ರಮಾಣಪತ್ರವಾಗಿದ್ದು, ಮೀಸಲಾತಿ ಮತ್ತು ಕಲ್ಯಾಣ ಯೋಜನೆಗಳಿಗೆ ಅಗತ್ಯವಾಗಿರುತ್ತದೆ.",
    },
    fullDescription: {
      en: "A Caste Certificate is issued by the Karnataka Revenue Department to certify a person's caste or tribe. It is essential for availing educational reservations, government job quotas, and welfare schemes specifically designed for Scheduled Castes, Scheduled Tribes, and Other Backward Classes. The certificate is issued through the Nadakacheri (AJSK) portal.",
      kn: "ಜಾತಿ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಕರ್ನಾಟಕ ಕಂದಾಯ ಇಲಾಖೆಯು ವ್ಯಕ್ತಿಯ ಜಾತಿ ಅಥವಾ ಪಂಗಡವನ್ನು ದೃಢೀಕರಿಸಲು ನೀಡುತ್ತದೆ. ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC), ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST) ಮತ್ತು ಇತರೆ ಹಿಂದುಳಿದ ವರ್ಗಗಳಿಗೆ (OBC) ಮೀಸಲಾದ ಶೈಕ್ಷಣಿಕ ಮೀಸಲಾತಿ, ಸರ್ಕಾರಿ ಉದ್ಯೋಗ ಸವಲತ್ತುಗಳು ಮತ್ತು ಕಲ್ಯಾಣ ಯೋಜನೆಗಳನ್ನು ಪಡೆಯಲು ಇದು ಅತ್ಯಗತ್ಯ. ಇದನ್ನು ನಾಡಕಚೇರಿ (AJSK) ಪೋರ್ಟಲ್ ಮೂಲಕ ನೀಡಲಾಗುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Caste Classification",
          kn: "ಜಾತಿ ವರ್ಗೀಕರಣ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Applicant must belong to a caste recognised under SC, ST, OBC or other notified categories in Karnataka.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕದಲ್ಲಿ ಅಧಿಸೂಚಿತವಾದ SC, ST, OBC ಅಥವಾ ಇತರೆ ಮೀಸಲಾತಿ ವರ್ಗಗಳಿಗೆ ಸೇರಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Residency",
          kn: "ನಿವಾಸ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] The applicant must be a Karnataka resident.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕ ರಾಜ್ಯದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Aadhaar Card",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್ (Aadhaar Card)",
        },
        notes: {
          en: "[Demonstration content] Identity proof.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಗುರುತಿನ ಪುರಾವೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Ration Card or family document",
          kn: "ರೇಷನ್ ಕಾರ್ಡ್ ಅಥವಾ ಕುಟುಂಬದ ದಾಖಲೆ",
        },
        notes: {
          en: "[Demonstration content] Showing caste of parents.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಪೋಷಕರ ಜಾತಿ ದೃಢೀಕರಣಕ್ಕಾಗಿ.",
        },
      },
      {
        name: {
          en: "Previous caste certificate (if available)",
          kn: "ಹಿಂದಿನ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಲಭ್ಯವಿದ್ದರೆ)",
        },
        notes: {
          en: "[Demonstration content] From parent or grandparent, for reference.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಪೋಷಕರ ಅಥವಾ ಅಜ್ಜ-ಅಜ್ಜಿಯರ ಪ್ರಮಾಣಪತ್ರ, ಉಲ್ಲೇಖಕ್ಕಾಗಿ.",
        },
      },
      {
        name: {
          en: "School Transfer Certificate",
          kn: "ಶಾಲಾ ವರ್ಗಾವಣೆ ಪ್ರಮಾಣಪತ್ರ (TC)",
        },
        notes: {
          en: "[Demonstration content] May be required as supporting evidence.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಪೂರಕ ಪುರಾವೆಯಾಗಿ ಅಗತ್ಯವಿರಬಹುದು.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit Nadakacheri or Atalji Janasnehi Kendra",
          kn: "ನಾಡಕಚೇರಿ ಅಥವಾ ಅಟಲ್ ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "[Demonstration content] Access the online portal or visit your nearest service centre.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ಅಥವಾ ನಿಮ್ಮ ಹತ್ತಿರದ ಸೇವಾ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Select Caste Certificate application",
          kn: "ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Choose the appropriate caste category (SC/ST/OBC/Others).",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಸೂಕ್ತವಾದ ಜಾತಿ ವರ್ಗವನ್ನು (SC/ST/OBC/ಇತರ) ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Complete the application form",
          kn: "ಅರ್ಜಿ ನಮೂನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ",
        },
        description: {
          en: "[Demonstration content] Provide personal details and caste information accurately.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ವೈಯಕ್ತಿಕ ವಿವರಗಳು ಮತ್ತು ಜಾತಿಯ ಮಾಹಿತಿಯನ್ನು ನಿಖರವಾಗಿ ಭರ್ತಿ ಮಾಡಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Submit documents",
          kn: "ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "[Demonstration content] Upload or submit all required documents.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಸಲ್ಲಿಸಿ.",
        },
      },
      {
        step: 5,
        title: {
          en: "Verification and collection",
          kn: "ಪರಿಶೀಲನೆ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ಸ್ವೀಕಾರ",
        },
        description: {
          en: "[Demonstration content] An officer may verify the information. Collect the certificate once approved.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಕಂದಾಯ ಅಧಿಕಾರಿಗಳು ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ. ಅನುಮೋದನೆಯ ನಂತರ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಕಚೇರಿಯಲ್ಲಿ ಪಡೆಯಿರಿ.",
        },
      },
    ],
    officialPortalUrl: "https://nadakacheri.karnataka.gov.in",
    officialPortalName: {
      en: "Nadakacheri (AJSK) Portal",
      kn: "ನಾಡಕಚೇರಿ (AJSK) ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Karnataka Revenue Department — Nadakacheri",
        kn: "ಕರ್ನಾಟಕ ಕಂದಾಯ ಇಲಾಖೆ — ನಾಡಕಚೇರಿ",
      },
      url: "https://nadakacheri.karnataka.gov.in",
    },
    lastVerifiedDate: "2024-01-15",
    isVerified: false,
    isFeatured: true,
    tags: {
      en: ["caste", "SC", "ST", "OBC", "certificate", "reservation"],
      kn: ["ಜಾತಿ", "ಎಸ್‍ಸಿ", "ಎಸ್‍ಟಿ", "ಒಬಿಸಿ", "ಪ್ರಮಾಣಪತ್ರ", "ಮೀಸಲಾತಿ"],
    },
  },
  {
    id: "3",
    slug: "bhoomi-rtc",
    title: {
      en: "Bhoomi RTC (Land Records)",
      kn: "ಭೂಮಿ ಆರ್‌ಟಿಸಿ (ಪಹಣಿ ಪತ್ರ)",
    },
    category: "land-revenue",
    shortDescription: {
      en: "View and download official land records (Record of Rights, Tenancy and Crops) for any land parcel in Karnataka.",
      kn: "ಕರ್ನಾಟಕದ ಯಾವುದೇ ಕೃಷಿ ಜಮೀನಿನ ಅಧಿಕೃತ ಪಹಣಿ ಪತ್ರವನ್ನು (RTC - ಹಕ್ಕು ದಾಖಲೆ ಮತ್ತು ಬೆಳೆ ವಿವರ) ವೀಕ್ಷಿಸಿ ಮತ್ತು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
    },
    fullDescription: {
      en: "Bhoomi is Karnataka's online land records management system. It provides access to the Record of Rights, Tenancy and Crops (RTC) for all agricultural land parcels in the state. Citizens can view land ownership details, survey numbers, extent, and crop information. This is a key document for land transactions, loans, and legal purposes.",
      kn: "ಭೂಮಿ (Bhoomi) ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಆನ್‌ಲೈನ್ ಜಮೀನು ದಾಖಲೆಗಳ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆಯಾಗಿದೆ. ಇದು ರಾಜ್ಯದ ಎಲ್ಲಾ ಕೃಷಿ ಭೂಮಿಗಳ ಪಹಣಿ (RTC - ಹಕ್ಕು, ಗೇಣಿ ಮತ್ತು ಬೆಳೆ ದಾಖಲೆ) ವಿವರಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ಜಮೀನಿನ ಮಾಲೀಕತ್ವ, ಸರ್ವೇ ನಂಬರ್, ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಬೆಳೆ ವಿವರಗಳನ್ನು ನಾಗರಿಕರು ವೀಕ್ಷಿಸಬಹುದು. ಇದು ಜಮೀನು ಖರೀದಿ, ಮಾರಾಟ, ಬ್ಯಾಂಕ್ ಸಾಲ ಮತ್ತು ಕಾನೂನು ಪ್ರಕ್ರಿಯೆಗಳಿಗೆ ಅತ್ಯಗತ್ಯ ದಾಖಲೆಯಾಗಿದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Access",
          kn: "ಸಾರ್ವಜನಿಕ ಪ್ರವೇಶ",
        },
        description: {
          en: "Any citizen can view and download RTC records. No specific eligibility criteria for viewing records.",
          kn: "ಯಾವುದೇ ನಾಗರಿಕರು ಪಹಣಿ (RTC) ದಾಖಲೆಗಳನ್ನು ವೀಕ್ಷಿಸಬಹುದು ಮತ್ತು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು. ದಾಖಲೆಗಳನ್ನು ವೀಕ್ಷಿಸಲು ಯಾವುದೇ ವಿಶೇಷ ಅರ್ಹತೆ ಅಗತ್ಯವಿಲ್ಲ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Survey number or owner name",
          kn: "ಸರ್ವೇ ನಂಬರ್ ಅಥವಾ ಮಾಲೀಕರ ಹೆಸರು",
        },
        notes: {
          en: "Required to search for the specific land record.",
          kn: "ನಿರ್ದಿಷ್ಟ ಜಮೀನಿನ ಪಹಣಿ ಹುಡುಕಲು ಅಗತ್ಯವಿರುತ್ತದೆ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit the Bhoomi portal",
          kn: "ಭೂಮಿ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "[Demonstration content] Go to bhoomi.karnataka.gov.in and select the RTC option.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅಧಿಕೃತ bhoomi.karnataka.gov.in ಜಾಲತಾಣಕ್ಕೆ ತೆರಳಿ RTC ವೀಕ್ಷಣೆ ಆಯ್ಕೆಯನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Select district, taluk and village",
          kn: "ಜಿಲ್ಲೆ, ತಾಲೂಕು ಮತ್ತು ಗ್ರಾಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Use the dropdown menus to navigate to the correct location.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಡ್ರಾಪ್‌ಡೌನ್ ಮೆನುಗಳಿಂದ ನಿಮ್ಮ ಜಮೀನು ಇರುವ ಸರಿಯಾದ ಸ್ಥಳವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Enter survey number or owner name",
          kn: "ಸರ್ವೇ ನಂಬರ್ ನಮೂದಿಸಿ",
        },
        description: {
          en: "[Demonstration content] Search using the land survey number or the owner's name.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಜಮೀನಿನ ಸರ್ವೇ ನಂಬರ್, ಹಿಸ್ಸಾ ನಂಬರ್ ನಮೂದಿಸಿ ಹುಡುಕಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "View and download",
          kn: "ಪಹಣಿ ವೀಕ್ಷಿಸಿ ಮತ್ತು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] The RTC will be displayed. Download and print as required.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಪರದೆಯ ಮೇಲೆ ಪಹಣಿ ಪ್ರದರ್ಶನಗೊಳ್ಳುತ್ತದೆ. ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಪ್ರಿಂಟ್ ತೆಗೆದುಕೊಳ್ಳಿ.",
        },
      },
    ],
    officialPortalUrl: "https://bhoomi.karnataka.gov.in",
    officialPortalName: {
      en: "Bhoomi Karnataka",
      kn: "ಭೂಮಿ ಕರ್ನಾಟಕ (Bhoomi Portal)",
    },
    source: {
      name: {
        en: "Department of Stamps and Registration / Revenue, Karnataka",
        kn: "ಕರ್ನಾಟಕ ಕಂದಾಯ ಇಲಾಖೆ — ಭೂಮಿ ಯೋಜನೆ",
      },
      url: "https://bhoomi.karnataka.gov.in",
    },
    lastVerifiedDate: "2024-02-01",
    isVerified: false,
    isFeatured: true,
    tags: {
      en: ["land", "RTC", "bhoomi", "survey", "records", "agriculture"],
      kn: ["ಭೂಮಿ", "ಆರ್‌ಟಿಸಿ", "ಪಹಣಿ", "ಸರ್ವೇ", "ಜಮೀನು ದಾಖಲೆ", "ಕೃಷಿ"],
    },
  },
  {
    id: "4",
    slug: "sandhya-suraksha-pension",
    title: {
      en: "Sandhya Suraksha Pension",
      kn: "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಪಿಂಚಣಿ ಯೋಜನೆ",
    },
    category: "social-welfare",
    shortDescription: {
      en: "Monthly pension scheme for elderly citizens from Below Poverty Line (BPL) families in Karnataka.",
      kn: "ಕರ್ನಾಟಕದ ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿರುವ (BPL) ಕುಟುಂಬಗಳ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾಸಿಕ ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಪಿಂಚಣಿ ಯೋಜನೆ.",
    },
    fullDescription: {
      en: "The Sandhya Suraksha Yojane is a monthly pension scheme run by the Karnataka Government for elderly persons (aged 60 and above) belonging to Below Poverty Line (BPL) families. The scheme provides financial support to help senior citizens meet basic living expenses. Applications are processed through the Department of Social Welfare.",
      kn: "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆಯು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಮಾಸಿಕ ಪಿಂಚಣಿ ಯೋಜನೆಯಾಗಿದ್ದು, ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿರುವ (BPL) ಕುಟುಂಬಗಳ 60 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಆರ್ಥಿಕ ನೆರವು ನೀಡುತ್ತದೆ. ಹಿರಿಯರು ತಮ್ಮ ದೈನಂದಿನ ಜೀವನ ವೆಚ್ಚಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಇದು ನೆರವಾಗುತ್ತದೆ. ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆಯ ಮೂಲಕ ಈ ಅರ್ಜಿಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Age",
          kn: "ವಯೋಮಿತಿ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Applicant must be aged 60 years or above.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಅರ್ಜಿದಾರರಿಗೆ 60 ವರ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ವಯಸ್ಸಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "BPL Status",
          kn: "ಬಿಪಿಎಲ್ ಸ್ಥಿತಿ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] The applicant must belong to a family listed in the BPL (Below Poverty Line) category.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಅರ್ಜಿದಾರರು ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿರುವ (BPL) ಕುಟುಂಬಕ್ಕೆ ಸೇರಿದವರಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Residency",
          kn: "ನಿವಾಸ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Must be a permanent resident of Karnataka.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Aadhaar Card",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "[Demonstration content] For identity and age verification.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಗುರುತು ಮತ್ತು ವಯಸ್ಸಿನ ಪುರಾವೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "BPL Ration Card",
          kn: "ಬಿಪಿಎಲ್ ರೇಷನ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "[Demonstration content] As proof of BPL status.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಬಿಪಿಎಲ್ ಕುಟುಂಬದ ಪುರಾವೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Bank account details",
          kn: "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು",
        },
        notes: {
          en: "[Demonstration content] Pension is transferred directly to the bank account.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಪಿಂಚಣಿ ಹಣವನ್ನು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮಾ ಮಾಡಲು.",
        },
      },
      {
        name: {
          en: "Age proof",
          kn: "ವಯಸ್ಸಿನ ಪುರಾವೆ",
        },
        notes: {
          en: "[Demonstration content] Birth certificate or school certificate.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಜನನ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ಶಾಲಾ ದಾಖಲೆ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit the Seva Sindhu portal or local office",
          kn: "ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ ಅಥವಾ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "[Demonstration content] Access sevasindhu.karnataka.gov.in or visit your Gram Panchayat or Taluk Social Welfare Office.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅಧಿಕೃತ sevasindhu.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ / ತಾಲೂಕು ಸಮಾಜ ಕಲ್ಯಾಣ ಕಚೇರಿಗೆ ತೆರಳಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Complete the application form",
          kn: "ಅರ್ಜಿ ನಮೂನೆಯನ್ನು ಭರ್ತಿ ಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Fill in personal, family, and bank account details.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ವೈಯಕ್ತಿಕ, ಕುಟುಂಬ ಹಾಗೂ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Attach required documents",
          kn: "ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಲಗತ್ತಿಸಿ",
        },
        description: {
          en: "[Demonstration content] Submit copies of the required documents.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ದಾಖಲೆಗಳ ಪ್ರತಿಗಳನ್ನು ಸಲ್ಲಿಸಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Submission and verification",
          kn: "ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಮತ್ತು ಪರಿಶೀಲನೆ",
        },
        description: {
          en: "[Demonstration content] The application is verified by the Social Welfare Department.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆಯ ಅಧಿಕಾರಿಗಳು ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.",
        },
      },
      {
        step: 5,
        title: {
          en: "Approval and disbursement",
          kn: "ಅನುಮೋದನೆ ಮತ್ತು ಪಿಂಚಣಿ ಜಮೆ",
        },
        description: {
          en: "[Demonstration content] Once approved, the pension is disbursed directly to the bank account monthly.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅನುಮೋದನೆ ದೊರೆತ ನಂತರ ಪ್ರತಿ ತಿಂಗಳು ಪಿಂಚಣಿ ಹಣ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.",
        },
      },
    ],
    officialPortalUrl: "https://sevasindhu.karnataka.gov.in",
    officialPortalName: {
      en: "Seva Sindhu Karnataka",
      kn: "ಸೇವಾ ಸಿಂಧು ಕರ್ನಾಟಕ (Seva Sindhu)",
    },
    source: {
      name: {
        en: "Karnataka Department of Social Welfare",
        kn: "ಕರ್ನಾಟಕ ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆ",
      },
      url: "https://dsw.karnataka.gov.in",
    },
    lastVerifiedDate: "2024-01-20",
    isVerified: false,
    isFeatured: true,
    tags: {
      en: ["pension", "elderly", "BPL", "senior citizen", "social welfare"],
      kn: ["ಪಿಂಚಣಿ", "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ", "ಹಿರಿಯ ನಾಗರಿಕರು", "ಬಿಪಿಎಲ್", "ಸಮಾಜ ಕಲ್ಯಾಣ"],
    },
  },
  {
    id: "5",
    slug: "pm-kisan-samman-nidhi",
    title: {
      en: "PM-KISAN Samman Nidhi",
      kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN)",
    },
    category: "agriculture",
    shortDescription: {
      en: "Central government income support scheme providing ₹6,000 per year to eligible farmer families in three equal instalments.",
      kn: "ಅರ್ಹ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 ಮೊತ್ತವನ್ನು ಮೂರು ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ ಒದಗಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಆದಾಯ ಬೆಂಬಲ ಯೋಜನೆ.",
    },
    fullDescription: {
      en: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi) is a central government scheme that provides income support of ₹6,000 per year to small and marginal farmer families across India. The amount is paid in three equal instalments of ₹2,000 each directly into the farmer's bank account. Karnataka farmers can apply and check their status through the official PM-KISAN portal.",
      kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN) ಯೋಜನೆಯು ಭಾರತದ ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ₹6,000 ಆದಾಯ ಬೆಂಬಲವನ್ನು ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆಯಾಗಿದೆ. ಈ ಹಣವನ್ನು ತಲಾ ₹2,000 ದಂತೆ ಮೂರು ಕಂತುಗಳಲ್ಲಿ ನೇರವಾಗಿ ರೈತರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮಾ ಮಾಡಲಾಗುತ್ತದೆ. ಕರ್ನಾಟಕದ ರೈತರು ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು ಮತ್ತು ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಬಹುದು.",
    },
    eligibility: [
      {
        label: {
          en: "Farmer Category",
          kn: "ರೈತರ ವರ್ಗ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Small and marginal farmer families with combined landholding of up to 2 hectares.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] 2 ಹೆಕ್ಟೇರ್‌ವರೆಗೆ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತ ಕುಟುಂಬಗಳು.",
        },
      },
      {
        label: {
          en: "Land Ownership",
          kn: "ಜಮೀನಿನ ಮಾಲೀಕತ್ವ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] The farmer's name should appear in land records.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಜಮೀನಿನ ಪಹಣಿ ಅಥವಾ ಕಂದಾಯ ದಾಖಲೆಗಳಲ್ಲಿ ರೈತರ ಹೆಸರು ಇರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Exclusions",
          kn: "ಅನರ್ಹತೆಯ ನಿಯಮಗಳು",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Families with income tax payers, government employees, or institutional land holders may be excluded. Refer to official guidelines.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು, ಸರ್ಕಾರಿ ನೌಕರರು ಹಾಗೂ ಸಾಂಸ್ಥಿಕ ಭೂ ಮಾಲೀಕರು ಈ ಯೋಜನೆಗೆ ಅರ್ಹರಾಗಿರುವುದಿಲ್ಲ. ಅಧಿಕೃತ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಗಮನಿಸಿ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Aadhaar Card",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "[Demonstration content] Mandatory for Aadhaar-linked payment.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಆಧಾರ್ ಆಧಾರಿತ ಪಾವತಿಗಾಗಿ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Land records / RTC",
          kn: "ಜಮೀನಿನ ಪಹಣಿ (RTC)",
        },
        notes: {
          en: "[Demonstration content] As proof of agricultural landholding.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ಪುರಾವೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Bank account passbook",
          kn: "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಪಾಸ್‌ಬುಕ್",
        },
        notes: {
          en: "[Demonstration content] For direct benefit transfer.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ನೇರ ನಗದು ವರ್ಗಾವಣೆಗಾಗಿ (DBT).",
        },
      },
      {
        name: {
          en: "Mobile number",
          kn: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "[Demonstration content] Registered mobile number for OTP verification.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಒಟಿಪಿ ಪರಿಶೀಲನೆಗಾಗಿ ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit the PM-KISAN portal",
          kn: "ಪಿಎಂ-ಕಿಸಾನ್ ಅಧಿಕೃತ ಜಾಲತಾಣಕ್ಕೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "[Demonstration content] Go to pmkisan.gov.in and choose 'New Farmer Registration'.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] pmkisan.gov.in ಗೆ ತೆರಳಿ 'New Farmer Registration' (ಹೊಸ ರೈತರ ನೋಂದಣಿ) ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Enter Aadhaar details",
          kn: "ಆಧಾರ್ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ",
        },
        description: {
          en: "[Demonstration content] Provide your Aadhaar number and mobile number for verification.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಪರಿಶೀಲನೆಗಾಗಿ ನಿಮ್ಮ ಆಧಾರ್ ಸಂಖ್ಯೆ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Fill the registration form",
          kn: "ನೋಂದಣಿ ನಮೂನೆಯನ್ನು ಭರ್ತಿ ಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Enter personal, bank, and land details as required.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ, ಬ್ಯಾಂಕ್ ಖಾತೆ ಹಾಗೂ ಜಮೀನಿನ ಸರ್ವೇ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Submit for verification",
          kn: "ಪರಿಶೀಲನೆಗಾಗಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "[Demonstration content] The state government verifies the land records and eligibility.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ರಾಜ್ಯ ಸರ್ಕಾರವು ಕೃಷಿ ಭೂಮಿಯ ವಿವರ ಮತ್ತು ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.",
        },
      },
      {
        step: 5,
        title: {
          en: "Receive instalments",
          kn: "ಕಂತುಗಳ ಹಣ ಸ್ವೀಕರಿಸಿ",
        },
        description: {
          en: "[Demonstration content] Once approved, instalments are transferred directly to the linked bank account.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅನುಮೋದನೆ ದೊರೆತ ನಂತರ ಹಣವು ನೇರವಾಗಿ ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.",
        },
      },
    ],
    officialPortalUrl: "https://pmkisan.gov.in",
    officialPortalName: {
      en: "PM-KISAN Official Portal",
      kn: "ಪಿಎಂ-ಕಿಸಾನ್ ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Ministry of Agriculture & Farmers Welfare, Government of India",
        kn: "ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ",
      },
      url: "https://pmkisan.gov.in",
    },
    lastVerifiedDate: "2024-02-10",
    isVerified: false,
    isFeatured: false,
    tags: {
      en: ["farmer", "PM-KISAN", "agriculture", "subsidy", "income support"],
      kn: ["ರೈತ", "ಪಿಎಂ ಕಿಸಾನ್", "ಕೃಷಿ", "ಸಹಾಯಧನ", "ಆದಾಯ ನೆರವು"],
    },
  },
  {
    id: "6",
    slug: "ayushman-bharat-pmjay",
    title: {
      en: "Ayushman Bharat (PM-JAY)",
      kn: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ (PM-JAY - ಆರೋಗ್ಯ ಕರ್ನಾಟಕ)",
    },
    category: "health",
    shortDescription: {
      en: "National health insurance scheme providing coverage up to ₹5 lakh per family per year for hospitalisation.",
      kn: "ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆಗಾಗಿ ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ಆರೋಗ್ಯ ವಿಮೆ ಒದಗಿಸುವ ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ರಕ್ಷಣಾ ಯೋಜನೆ.",
    },
    fullDescription: {
      en: "Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana (PM-JAY) is India's national health insurance scheme that provides coverage of up to ₹5 lakh per family per year for secondary and tertiary hospitalization. In Karnataka, it is implemented alongside the state's own Arogya Karnataka scheme. Beneficiaries can avail cashless treatment at empanelled hospitals.",
      kn: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ - ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ (PM-JAY) ಭಾರತ ಸರ್ಕಾರದ ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆಯಾಗಿದ್ದು, ಆಸ್ಪತ್ರೆ ದಾಖಲಾತಿಗಾಗಿ ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ಚಿಕಿತ್ಸಾ ವೆಚ್ಚವನ್ನು ಒದಗಿಸುತ್ತದೆ. ಕರ್ನಾಟಕದಲ್ಲಿ ಇದನ್ನು ರಾಜ್ಯದ ಆರೋಗ್ಯ ಕರ್ನಾಟಕ ಯೋಜನೆಯೊಂದಿಗೆ ಸಂಯೋಜಿಸಿ ಜಾರಿಗೊಳಿಸಲಾಗಿದೆ. ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನಗದುರಹಿತ ಚಿಕಿತ್ಸೆ ಪಡೆಯಬಹುದು.",
    },
    eligibility: [
      {
        label: {
          en: "SECC Data",
          kn: "ಸಾಮಾಜಿಕ-ಆರ್ಥಿಕ ಗಣತಿ ಮಾಹಿತಿ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Eligibility is based on Socio-Economic Caste Census (SECC) 2011 data for rural and urban poor.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಪ್ರದೇಶಗಳ ಬಡ ಕುಟುಂಬಗಳ SECC 2011 ದತ್ತಾಂಶದ ಆಧಾರದ ಮೇಲೆ ಅರ್ಹತೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.",
        },
      },
      {
        label: {
          en: "No family size cap",
          kn: "ಕುಟುಂಬದ ಗಾತ್ರದ ಮಿತಿಯಿಲ್ಲ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] The scheme covers the entire eligible family with no restriction on family size or age.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಕುಟುಂಬದ ಸದಸ್ಯರ ಸಂಖ್ಯೆ ಅಥವಾ ವಯಸ್ಸಿನ ಮಿತಿಯಿಲ್ಲದೆ ಇಡೀ ಕುಟುಂಬಕ್ಕೆ ಸೌಲಭ್ಯ ಲಭ್ಯವಿರುತ್ತದೆ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Aadhaar Card or Ration Card",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್ ಅಥವಾ ರೇಷನ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "[Demonstration content] For identity verification.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಗುರುತಿನ ಪರಿಶೀಲನೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "PM-JAY e-card",
          kn: "ಆಯುಷ್ಮಾನ್ ಗೋಲ್ಡನ್ ಕಾರ್ಡ್ (PM-JAY e-card)",
        },
        notes: {
          en: "[Demonstration content] Generated after eligibility check; presented at hospital.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅರ್ಹತಾ ಪರಿಶೀಲನೆಯ ನಂತರ ನೀಡಲಾಗುವ ಕಾರ್ಡ್; ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಚಿಕಿತ್ಸೆಗೆ ಅಗತ್ಯ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Check eligibility",
          kn: "ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "[Demonstration content] Visit the PMJAY portal or call 14555 to check if your family is eligible.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅಧಿಕೃತ pmjay.gov.in ಜಾಲತಾಣಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ 14555 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ ನಿಮ್ಮ ಕುಟುಂಬ ಅರ್ಹವಾಗಿದೆಯೇ ಎಂದು ತಿಳಿಯಿರಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Locate empanelled hospital",
          kn: "ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಹುಡುಕಿ",
        },
        description: {
          en: "[Demonstration content] Use the hospital locator on the portal to find nearby empanelled hospitals.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಯೋಜನೆಗೆ ಒಳಪಟ್ಟ ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗಳ ಪಟ್ಟಿಯನ್ನು ಜಾಲತಾಣದಲ್ಲಿ ವೀಕ್ಷಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Get the Ayushman card",
          kn: "ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ",
        },
        description: {
          en: "[Demonstration content] Obtain the PM-JAY Golden Card from the nearest Common Service Centre or empanelled hospital.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಆಸ್ಪತ್ರೆಯ ಆಯುಷ್ಮಾನ್ ಮಿತ್ರ ಕೇಂದ್ರದಲ್ಲಿ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Avail cashless treatment",
          kn: "ನಗದುರಹಿತ ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ",
        },
        description: {
          en: "[Demonstration content] Present the card at the empanelled hospital for cashless treatment.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿದಾಗ ಕಾರ್ಡ್ ತೋರಿಸಿ ಉಚಿತ ಚಿಕಿತ್ಸಾ ಸೌಲಭ್ಯ ಪಡೆದುಕೊಳ್ಳಿ.",
        },
      },
    ],
    officialPortalUrl: "https://pmjay.gov.in",
    officialPortalName: {
      en: "Ayushman Bharat PM-JAY Portal",
      kn: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "National Health Authority, Government of India",
        kn: "ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ಪ್ರಾಧಿಕಾರ, ಭಾರತ ಸರ್ಕಾರ",
      },
      url: "https://pmjay.gov.in",
    },
    lastVerifiedDate: "2024-01-28",
    isVerified: false,
    isFeatured: false,
    tags: {
      en: ["health", "insurance", "hospital", "PM-JAY", "Ayushman"],
      kn: ["ಆರೋಗ್ಯ", "ವಿಮೆ", "ಆಸ್ಪತ್ರೆ", "ಆಯುಷ್ಮಾನ್", "ಆರೋಗ್ಯ ಕರ್ನಾಟಕ"],
    },
  },
  {
    id: "7",
    slug: "pre-matric-scholarship-sc-st",
    title: {
      en: "Pre-Matric Scholarship (SC/ST)",
      kn: "ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನ (SC/ST)",
    },
    category: "education",
    shortDescription: {
      en: "Scholarship for SC and ST students studying in Class 1 to 10, covering maintenance allowance and fees.",
      kn: "1 ರಿಂದ 10 ನೇ ತರಗತಿಯಲ್ಲಿ ಓದುತ್ತಿರುವ ಪರಿಶಿಷ್ಟ ಜಾತಿ ಮತ್ತು ಪರಿಶಿಷ್ಟ ಪಂಗಡದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಮತ್ತು ಶುಲ್ಕ ಸಹಾಯ ಒದಗಿಸುವ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
    },
    fullDescription: {
      en: "The Pre-Matric Scholarship for SC/ST students is a centrally sponsored scheme aimed at supporting students belonging to Scheduled Castes and Scheduled Tribes from Class 1 to Class 10. It provides financial assistance including maintenance allowance and fee reimbursement to encourage school attendance and reduce dropout rates.",
      kn: "ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ಮತ್ತು ಪರಿಶಿಷ್ಟ ಪಂಗಡದ (ST) 1 ರಿಂದ 10 ನೇ ತರಗತಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನ ನೀಡಲಾಗುತ್ತದೆ. ಶಾಲಾ ಹಾಜರಾತಿಯನ್ನು ಹೆಚ್ಚಿಸಲು ಮತ್ತು ಶಿಕ್ಷಣವನ್ನು ಅರ್ಧಕ್ಕೆ ನಿಲ್ಲಿಸುವುದನ್ನು ತಡೆಯಲು ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಹಾಗೂ ಶುಲ್ಕ ಮರುಪಾವತಿ ಸೇರಿದಂತೆ ಆರ್ಥಿಕ ನೆರವು ಒದಗಿಸಲಾಗುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Caste",
          kn: "ಜಾತಿ ಅರ್ಹತೆ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] The student must belong to Scheduled Caste or Scheduled Tribe as notified.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ವಿದ್ಯಾರ್ಥಿಯು ಅಧಿಕೃತವಾಗಿ ಅಧಿಸೂಚಿತ ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ಅಥವಾ ಪರಿಶಿಷ್ಟ ಪಂಗಡಕ್ಕೆ (ST) ಸೇರಿದವರಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Income",
          kn: "ಕುಟುಂಬದ ಆದಾಯ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Annual family income must be below the specified limit. Please refer to official scholarship guidelines.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯವು ನಿಗದಿಪಡಿಸಿದ ಮಿತಿಯೊಳಗಿರಬೇಕು. ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
        },
      },
      {
        label: {
          en: "Class",
          kn: "ತರಗತಿ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Student must be enrolled in Class 1 to 10 in a recognised school.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಮಾನ್ಯತೆ ಪಡೆದ ಶಾಲೆಯಲ್ಲಿ 1 ರಿಂದ 10 ನೇ ತರಗತಿಯಲ್ಲಿ ಕಲಿಯುತ್ತಿರುವ ವಿದ್ಯಾರ್ಥಿಯಾಗಿರಬೇಕು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Caste Certificate",
          kn: "ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ",
        },
        notes: {
          en: "[Demonstration content] Issued by Karnataka Revenue Department.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಕಂದಾಯ ಇಲಾಖೆಯಿಂದ ನೀಡಲಾದ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ).",
        },
      },
      {
        name: {
          en: "Income Certificate",
          kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ",
        },
        notes: {
          en: "[Demonstration content] Issued by Revenue Department.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಕಂದಾಯ ಇಲಾಖೆಯಿಂದ ನೀಡಲಾದ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Previous year marksheet",
          kn: "ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ",
        },
        notes: {
          en: "[Demonstration content] As academic proof.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಶೈಕ್ಷಣಿಕ ಪ್ರಗತಿಯ ಪುರಾವೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Bank account details",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ",
        },
        notes: {
          en: "[Demonstration content] For direct benefit transfer.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ವಿದ್ಯಾರ್ಥಿವೇತನ ಹಣ ಜಮೆಯಾಗಲು ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಖಾತೆ.",
        },
      },
      {
        name: {
          en: "School enrolment proof",
          kn: "ಶಾಲಾ ಪ್ರವೇಶ ಪುರಾವೆ / ಬೋನಫೈಡ್ ಪ್ರಮಾಣಪತ್ರ",
        },
        notes: {
          en: "[Demonstration content] Issued by the school.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಸಂಬಂಧಪಟ್ಟ ಶಾಲೆಯ ಮುಖ್ಯೋಪಾಧ್ಯಾಯರಿಂದ ಪಡೆದ ದಾಖಲೆ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit the State Scholarship Portal (SSP)",
          kn: "ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ತಂತ್ರಾಂಶ (SSP) ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "[Demonstration content] Go to ssp.postmatric.karnataka.gov.in / National Scholarship Portal.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಅಧಿಕೃತ SSP ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Register as a new applicant",
          kn: "ವಿದ್ಯಾರ್ಥಿ ಖಾತೆ ಸೃಜಿಸಿ (Student ID)",
        },
        description: {
          en: "[Demonstration content] Create an account using your Aadhaar-linked mobile number.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಆಧಾರ್ ಸಂಖ್ಯೆ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಬಳಸಿ ವಿದ್ಯಾರ್ಥಿ ಐಡಿ ರಚಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Fill in the application",
          kn: "ಅರ್ಜಿ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Enter student details, school details, and bank account information.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಶಾಲಾ ದಾಖಲಾತಿ ಸಂಖ್ಯೆ (SATS ID), ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಸಂಖ್ಯೆಗಳನ್ನು ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Submit and track",
          kn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು ಸ್ಥಿತಿ ಗಮನಿಸಿ",
        },
        description: {
          en: "[Demonstration content] Submit the application and track its status on the portal.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ, ಶಾಲೆಯ ಅನುಮೋದನೆ ಮತ್ತು ಇಲಾಖೆಯ ಪರಿಶೀಲನೆ ಸ್ಥಿತಿಯನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಗಮನಿಸಿ.",
        },
      },
    ],
    officialPortalUrl: "https://scholarships.gov.in",
    officialPortalName: {
      en: "State Scholarship Portal / NSP",
      kn: "ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ತಂತ್ರಾಂಶ (SSP) / NSP",
    },
    source: {
      name: {
        en: "Karnataka Social Welfare Department",
        kn: "ಕರ್ನಾಟಕ ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆ",
      },
      url: "https://sw.kar.nic.in",
    },
    lastVerifiedDate: "2024-01-10",
    isVerified: false,
    isFeatured: false,
    tags: {
      en: ["scholarship", "SC", "ST", "education", "pre-matric", "school"],
      kn: ["ವಿದ್ಯಾರ್ಥಿವೇತನ", "ಎಸ್‍ಸಿ", "ಎಸ್‍ಟಿ", "ಶಿಕ್ಷಣ", "ಶಾಲೆ", "ಸ್ಕಾಲರ್‌ಶಿಪ್"],
    },
  },
  {
    id: "8",
    slug: "trade-licence-bbmp",
    title: {
      en: "Trade Licence (BBMP)",
      kn: "ಬಿಬಿಎಂಪಿ ವ್ಯಾಪಾರ ಪರವಾನಗಿ (Trade Licence)",
    },
    category: "business",
    shortDescription: {
      en: "Mandatory licence required to operate a business or commercial establishment within BBMP limits in Bengaluru.",
      kn: "ಬೆಂಗಳೂರಿನ ಬಿಬಿಎಂಪಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾವುದೇ ವ್ಯಾಪಾರ ಅಥವಾ ವಾಣಿಜ್ಯ ಸಂಸ್ಥೆಯನ್ನು ನಡೆಸಲು ಪಡೆಯಬೇಕಾದ ಕಡ್ಡಾಯ ಪರವಾನಗಿ.",
    },
    fullDescription: {
      en: "A Trade Licence from the Bruhat Bengaluru Mahanagara Palike (BBMP) is mandatory for running any business, shop, or commercial establishment within BBMP's jurisdiction in Bengaluru. The licence certifies that the establishment meets health, safety, and other local compliance requirements. It must be renewed annually.",
      kn: "ಬೃಹತ್ ಬೆಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (BBMP) ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾವುದೇ ಅಂಗಡಿ, ವ್ಯಾಪಾರ ಅಥವಾ ವಾಣಿಜ್ಯ ಸಂಸ್ಥೆಯನ್ನು ನಡೆಸಲು ಟ್ರೇಡ್ ಲೈಸೆನ್ಸ್ (ವ್ಯಾಪಾರ ಪರವಾನಗಿ) ಕಡ್ಡಾಯವಾಗಿದೆ. ಈ ಸಂಸ್ಥೆಯು ಸಾರ್ವಜನಿಕ ಆರೋಗ್ಯ, ಸುರಕ್ಷತೆ ಮತ್ತು ಸ್ಥಳೀಯ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುತ್ತಿದೆ ಎಂದು ಇದು ಪ್ರಮಾಣೀಕರಿಸುತ್ತದೆ. ಇದನ್ನು ಪ್ರತಿ ವರ್ಷ ನವೀಕರಿಸಬೇಕು.",
    },
    eligibility: [
      {
        label: {
          en: "Location",
          kn: "ವ್ಯಾಪಾರದ ಸ್ಥಳ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Business premises must be located within BBMP limits.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ವ್ಯಾಪಾರ ಮಳಿಗೆ ಅಥವಾ ಸಂಸ್ಥೆಯು ಬಿಬಿಎಂಪಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Business Type",
          kn: "ವ್ಯಾಪಾರದ ಪ್ರಕಾರ",
        },
        description: {
          en: "[Demonstration content — awaiting official verification] Applicable to shops, establishments, restaurants, and commercial premises. Requirements vary by business type.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ] ಅಂಗಡಿಗಳು, ಹೋಟೆಲ್‌ಗಳು, ಕಾರ್ಖಾನೆಗಳು ಮತ್ತು ವಾಣಿಜ್ಯ ಮಳಿಗೆಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ. ನಿಯಮಗಳು ವ್ಯಾಪಾರದ ಪ್ರಕಾರಕ್ಕೆ ಅನುಗುಣವಾಗಿರುತ್ತವೆ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Property tax receipt",
          kn: "ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿ ರಶೀದಿ (Property Tax Receipt)",
        },
        notes: {
          en: "[Demonstration content] For the business premises.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ವ್ಯಾಪಾರ ನಡೆಯುವ ಕಟ್ಟಡದ ಇತ್ತೀಚಿನ ಆಸ್ತಿ ತೆರಿಗೆ ರಶೀದಿ.",
        },
      },
      {
        name: {
          en: "Aadhaar Card of proprietor",
          kn: "ಮಾಲೀಕರ ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "[Demonstration content] Identity proof.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಮಾಲೀಕರ ಗುರುತಿನ ಪುರಾವೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Rental agreement or ownership document",
          kn: "ಬಾಡಿಗೆ ಒಪ್ಪಂದ ಅಥವಾ ಮಾಲೀಕತ್ವದ ಪತ್ರ",
        },
        notes: {
          en: "[Demonstration content] As proof of occupancy of the premises.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಜಾಗದ ಸ್ವಾಧೀನತೆಯ ಪುರಾವೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Photograph of establishment",
          kn: "ವ್ಯಾಪಾರ ಮಳಿಗೆಯ ಛಾಯಾಚಿತ್ರ",
        },
        notes: {
          en: "[Demonstration content] May be required.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ನಾಮಫಲಕದೊಂದಿಗೆ ಅಂಗಡಿಯ ಮುಂಭಾಗದ ಫೋಟೋ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit the BBMP online portal",
          kn: "ಬಿಬಿಎಂಪಿ ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "[Demonstration content] Access the BBMP citizen services portal and navigate to Trade Licence.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಬಿಬಿಎಂಪಿ ಅಧಿಕೃತ ನಾಗರಿಕ ಸೇವೆಗಳ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ Trade Licence ವಿಭಾಗಕ್ಕೆ ತೆರಳಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Select new licence application",
          kn: "ಹೊಸ ಪರವಾನಗಿ ಅರ್ಜಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Choose your establishment type and sub-type.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವರ್ಗ ಮತ್ತು ಉಪ-ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Fill the form and upload documents",
          kn: "ಅರ್ಜಿ ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
        },
        description: {
          en: "[Demonstration content] Provide business and owner details, and upload required documents.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ವ್ಯಾಪಾರ ಮತ್ತು ಮಾಲೀಕರ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಲಗತ್ತಿಸಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Pay the applicable fee",
          kn: "ನಿಗದಿತ ಶುಲ್ಕವನ್ನು ಪಾವತಿಸಿ",
        },
        description: {
          en: "[Demonstration content] The fee varies by establishment type and size. Pay online.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಮಳಿಗೆಯ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ವ್ಯಾಪಾರದ ಪ್ರಕಾರಕ್ಕೆ ತಕ್ಕಂತೆ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಶುಲ್ಕ ಪಾವತಿಸಿ.",
        },
      },
      {
        step: 5,
        title: {
          en: "Inspection and approval",
          kn: "ಪರಿಶೀಲನೆ ಮತ್ತು ಪರವಾನಗಿ ವಿತರಣೆ",
        },
        description: {
          en: "[Demonstration content] An inspector may visit the premises before the licence is issued.",
          kn: "[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ] ಅಧಿಕಾರಿಗಳ ಪರಿಶೀಲನೆಯ ನಂತರ ಡಿಜಿಟಲ್ ಸಹಿ ಮಾಡಿದ ಟ್ರೇಡ್ ಲೈಸೆನ್ಸ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಲಭ್ಯವಿರುತ್ತದೆ.",
        },
      },
    ],
    officialPortalUrl: "https://bbmptax.karnataka.gov.in",
    officialPortalName: {
      en: "BBMP Citizen Services",
      kn: "ಬಿಬಿಎಂಪಿ ನಾಗರಿಕ ಸೇವಾ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Bruhat Bengaluru Mahanagara Palike (BBMP)",
        kn: "ಬೃಹತ್ ಬೆಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (ಬಿಬಿಎಂಪಿ)",
      },
      url: "https://bbmp.gov.in",
    },
    lastVerifiedDate: "2024-02-05",
    isVerified: false,
    isFeatured: false,
    tags: {
      en: ["trade licence", "BBMP", "business", "shop", "Bengaluru", "establishment"],
      kn: ["ವ್ಯಾಪಾರ ಪರವಾನಗಿ", "ಬಿಬಿಎಂಪಿ", "ವ್ಯಾಪಾರ", "ಅಂಗಡಿ", "ಬೆಂಗಳೂರು", "ಉದ್ಯಮ"],
    },
  },
];

export function getServiceBySlug(slug: string): GovernmentService | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getFeaturedServices(): GovernmentService[] {
  return SERVICES.filter((s) => s.isFeatured);
}

export function getServicesByCategory(category: string): GovernmentService[] {
  return SERVICES.filter((s) => s.category === category);
}

/**
 * Searches services across both English and Kannada fields (including full description,
 * portal/source names, and associated category/department labels) so queries in either language return matches.
 */
export function searchServices(query: string): GovernmentService[] {
  const q = query.toLowerCase().trim();
  if (!q) return SERVICES;
  return SERVICES.filter((s) => {
    const cat = getCategoryById(s.category);
    return (
      s.title.en.toLowerCase().includes(q) ||
      s.title.kn.toLowerCase().includes(q) ||
      s.shortDescription.en.toLowerCase().includes(q) ||
      s.shortDescription.kn.toLowerCase().includes(q) ||
      s.fullDescription.en.toLowerCase().includes(q) ||
      s.fullDescription.kn.toLowerCase().includes(q) ||
      s.officialPortalName.en.toLowerCase().includes(q) ||
      s.officialPortalName.kn.toLowerCase().includes(q) ||
      s.source.name.en.toLowerCase().includes(q) ||
      s.source.name.kn.toLowerCase().includes(q) ||
      s.tags.en.some((t) => t.toLowerCase().includes(q)) ||
      s.tags.kn.some((t) => t.toLowerCase().includes(q)) ||
      s.category.toLowerCase().includes(q) ||
      (cat?.label.en.toLowerCase().includes(q) ?? false) ||
      (cat?.label.kn.toLowerCase().includes(q) ?? false) ||
      (cat?.department?.en.toLowerCase().includes(q) ?? false) ||
      (cat?.department?.kn.toLowerCase().includes(q) ?? false)
    );
  });
}
