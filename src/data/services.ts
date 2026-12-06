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
          en: "Applicant must be a resident of Karnataka.",
          kn: "ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Income Source",
          kn: "ಆದಾಯದ ಮೂಲ",
        },
        description: {
          en: "Total annual gross family income from all sources is considered; applicable income limits vary by scheme or reservation.",
          kn: "ಎಲ್ಲಾ ಮೂಲಗಳಿಂದ ಬರುವ ಕುಟುಂಬದ ಒಟ್ಟು ವಾರ್ಷಿಕ ಆದಾಯವನ್ನು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ; ಆದಾಯ ಮಿತಿ ಯೋಜನೆಗೆ ಅನುಗುಣವಾಗಿರುತ್ತದೆ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "ID & Address Proof",
          kn: "ಗುರುತು ಮತ್ತು ವಿಳಾಸದ ಪುರಾವೆ",
        },
        notes: {
          en: "Aadhaar Card, Voter ID, Ration Card, or recent utility bill (PDF under 2 MB).",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ, ರೇಷನ್ ಕಾರ್ಡ್ ಅಥವಾ ವಿದ್ಯುತ್/ನೀರಿನ ಬಿಲ್ (2 MB ಒಳಗಿನ PDF).",
        },
      },
      {
        name: {
          en: "Income Proof",
          kn: "ಆದಾಯದ ಪುರಾವೆ",
        },
        notes: {
          en: "Salary slips, IT returns (if applicable), or self-declaration income affidavit for unorganised/daily-wage workers.",
          kn: "ವೇತನ ಪತ್ರ, ಆದಾಯ ತೆರಿಗೆ ವಿವರ (ಅನ್ವಯಿಸಿದರೆ), ಅಥವಾ ಸ್ವಯಂ ಉದ್ಯೋಗಿ/ದಿನಗೂಲಿ ನೌಕರರಿಗೆ ಆದಾಯ ಘೋಷಣಾ ಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Filled Application / Self-Declaration Form",
          kn: "ಭರ್ತಿ ಮಾಡಿದ ಅರ್ಜಿ ಮತ್ತು ಸ್ವಯಂ ಘೋಷಣಾ ನಮೂನೆ",
        },
        notes: {
          en: "Generated online via the Nadakacheri portal.",
          kn: "ನಾಡಕಚೇರಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯವಾಗುತ್ತದೆ.",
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
          en: "Go to nadakacheri.karnataka.gov.in (or visit your nearest Atalji Janasnehi Kendra) and select Online Application → Apply Online.",
          kn: "ಅಧಿಕೃತ nadakacheri.karnataka.gov.in ಜಾಲತಾಣಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಹತ್ತಿರದ ಅಟಲ್ ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರಕ್ಕೆ ತೆರಳಿ 'Apply Online' ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Log in with mobile OTP",
          kn: "ಮೊಬೈಲ್ OTP ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ",
        },
        description: {
          en: "Enter your mobile number and verify using the OTP sent to your phone.",
          kn: "ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ, ಬರುವ OTP ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Select Income Certificate",
          kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "Choose Income Certificate from the Revenue Department service list and enter personal, address, family income, and purpose details.",
          kn: "ಕಂದಾಯ ಇಲಾಖೆಯ ಸೇವೆಗಳಲ್ಲಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಆಯ್ಕೆಮಾಡಿ, ವೈಯಕ್ತಿಕ, ವಿಳಾಸ, ಕುಟುಂಬದ ಆದಾಯ ಮತ್ತು ಉದ್ದೇಶದ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Upload documents & pay processing fee",
          kn: "ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಶುಲ್ಕ ಪಾವತಿಸಿ",
        },
        description: {
          en: "Upload PDF copies of supporting documents and pay the nominal official processing fee online to receive your RD / acknowledgement number.",
          kn: "ಅಗತ್ಯ ದಾಖಲೆಗಳ PDF ಪ್ರತಿಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ನಿಗದಿತ ಸರ್ಕಾರಿ ಶುಲ್ಕವನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಪಾವತಿಸಿ ಸ್ವೀಕೃತಿ (RD) ಸಂಖ್ಯೆ ಪಡೆಯಿರಿ.",
        },
      },
      {
        step: 5,
        title: {
          en: "Track & download digitally signed certificate",
          kn: "ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        },
        description: {
          en: "Track status via Nadakacheri Status on the homepage. Once approved by the Revenue Inspector and Tahsildar, download the digitally signed certificate.",
          kn: "ಮುಖಪುಟದ 'Nadakacheri Status' ಮೂಲಕ ಅರ್ಜಿಯ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ. ಕಂದಾಯ ನಿರೀಕ್ಷಕರು ಮತ್ತು ತಹಶೀಲ್ದಾರ್ ಅನುಮೋದನೆಯ ನಂತರ ಡಿಜಿಟಲ್ ಸಹಿ ಇರುವ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Supporting documents on Nadakacheri must be uploaded in PDF format under 2 MB.",
        kn: "ನಾಡಕಚೇರಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡುವ PDF ದಾಖಲೆಗಳು 2 MB ಒಳಗಿರಬೇಕು.",
      },
      {
        en: "Select the exact purpose (e.g. Education / Scholarship / Welfare) carefully—it cannot be changed after approval.",
        kn: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವಾಗ ಉದ್ದೇಶವನ್ನು (ಶಿಕ್ಷಣ / ವಿದ್ಯಾರ್ಥಿವೇತನ / ಯೋಜನೆ) ಸರಿಯಾಗಿ ಆಯ್ಕೆಮಾಡಿ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Atalji Janasnehi Kendra (Nadakacheri), Grama One, Karnataka One, or Bangalore One.",
        kn: "ಅಟಲ್ ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರ (ನಾಡಕಚೇರಿ), ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್ ಅಥವಾ ಬೆಂಗಳೂರು ಒನ್.",
      },
    },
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
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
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
          en: "Applicant must belong to a notified Scheduled Caste (SC), Scheduled Tribe (ST), or Other Backward Classes (OBC / Category) in Karnataka.",
          kn: "ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕದಲ್ಲಿ ಅಧಿಸೂಚಿತವಾದ ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC), ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST) ಅಥವಾ ಇತರೆ ಹಿಂದುಳಿದ ವರ್ಗಗಳಿಗೆ (OBC) ಸೇರಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Residency",
          kn: "ನಿವಾಸ",
        },
        description: {
          en: "The applicant must be a permanent resident of Karnataka.",
          kn: "ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "ID & Address Proof",
          kn: "ಗುರುತು ಮತ್ತು ವಿಳಾಸದ ಪುರಾವೆ",
        },
        notes: {
          en: "Aadhaar Card, Voter ID, or Ration Card (PDF under 2 MB).",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ ಅಥವಾ ರೇಷನ್ ಕಾರ್ಡ್ (2 MB ಒಳಗಿನ PDF).",
        },
      },
      {
        name: {
          en: "School Transfer Certificate (TC) or Study Certificate",
          kn: "ಶಾಲಾ ವರ್ಗಾವಣೆ ಪ್ರಮಾಣಪತ್ರ (TC) ಅಥವಾ ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ",
        },
        notes: {
          en: "Showing caste/religion details.",
          kn: "ಜಾತಿ ಮತ್ತು ಧರ್ಮದ ವಿವರಗಳನ್ನು ಒಳಗೊಂಡಿರುವ ದಾಖಲೆ.",
        },
      },
      {
        name: {
          en: "Parents' Caste Certificate (if available)",
          kn: "ಪೋಷಕರ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಲಭ್ಯವಿದ್ದರೆ)",
        },
        notes: {
          en: "Helps streamline revenue verification.",
          kn: "ಕಂದಾಯ ಪರಿಶೀಲನೆಯನ್ನು ತ್ವರಿತಗೊಳಿಸಲು ನೆರವಾಗುತ್ತದೆ.",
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
          en: "Go to nadakacheri.karnataka.gov.in and select Online Application → Apply Online, or visit your nearest AJSK centre.",
          kn: "ಅಧಿಕೃತ nadakacheri.karnataka.gov.in ಗೆ ತೆರಳಿ 'Apply Online' ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ಅಟಲ್ ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Log in with mobile OTP & select Caste Certificate",
          kn: "OTP ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "Verify your mobile number via OTP and choose Caste Certificate (SC/ST/OBC).",
          kn: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಬರುವ OTP ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ, ಸೂಕ್ತವಾದ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (SC/ST/OBC) ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Fill application, upload PDFs & pay fee",
          kn: "ಅರ್ಜಿ ಭರ್ತಿ ಮಾಡಿ, ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಶುಲ್ಕ ಪಾವತಿಸಿ",
        },
        description: {
          en: "Enter personal and sub-caste details, upload PDF documents, and pay the nominal processing fee online to get your RD number.",
          kn: "ವೈಯಕ್ತಿಕ ಮತ್ತು ಉಪ-ಜಾತಿ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ, PDF ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಸರ್ಕಾರಿ ಶುಲ್ಕ ಪಾವತಿಸಿ RD ಸಂಖ್ಯೆ ಪಡೆಯಿರಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Verification and download",
          kn: "ಪರಿಶೀಲನೆ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ಡೌನ್‌ಲೋಡ್",
        },
        description: {
          en: "After Revenue Inspector verification and Tahsildar approval, download the digitally signed certificate from Nadakacheri Status.",
          kn: "ಕಂದಾಯ ನಿರೀಕ್ಷಕರ ಪರಿಶೀಲನೆ ಮತ್ತು ತಹಶೀಲ್ದಾರ್ ಅನುಮೋದನೆಯ ನಂತರ ನಾಡಕಚೇರಿ ಪೋರ್ಟಲ್‌ನಿಂದ ಡಿಜಿಟಲ್ ಪ್ರಮಾಣಪತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Supporting documents on Nadakacheri must be uploaded in PDF format under 2 MB.",
        kn: "ನಾಡಕಚೇರಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡುವ PDF ದಾಖಲೆಗಳು 2 MB ಒಳಗಿರಬೇಕು.",
      },
      {
        en: "Select the exact purpose (e.g. Education / Scholarship / Welfare) carefully—it cannot be changed after approval.",
        kn: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವಾಗ ಉದ್ದೇಶವನ್ನು (ಶಿಕ್ಷಣ / ವಿದ್ಯಾರ್ಥಿವೇತನ / ಯೋಜನೆ) ಸರಿಯಾಗಿ ಆಯ್ಕೆಮಾಡಿ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Atalji Janasnehi Kendra (Nadakacheri), Grama One, Karnataka One, or Bangalore One.",
        kn: "ಅಟಲ್ ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರ (ನಾಡಕಚೇರಿ), ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್ ಅಥವಾ ಬೆಂಗಳೂರು ಒನ್.",
      },
    },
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
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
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
    isFeatured: false,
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
    isFeatured: false,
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
  {
    id: "9",
    slug: "gruha-jyothi",
    title: {
      en: "Gruha Jyothi Scheme",
      kn: "ಗೃಹ ಜ್ಯೋತಿ ಯೋಜನೆ",
    },
    category: "energy",
    shortDescription: {
      en: "Up to 200 units of free electricity per month for eligible domestic residential connections in Karnataka.",
      kn: "ಕರ್ನಾಟಕದ ಅರ್ಹ ಗೃಹ ಬಳಕೆಯ ವಿದ್ಯುತ್ ಸಂಪರ್ಕಗಳಿಗೆ ತಿಂಗಳಿಗೆ 200 ಯೂನಿಟ್‌ಗಳವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್ ನೀಡುವ ಯೋಜನೆ.",
    },
    fullDescription: {
      en: "Gruha Jyothi is a Government of Karnataka guarantee scheme providing up to 200 units of free monthly electricity to eligible residential households (calculated from the previous financial year's average consumption plus a 10% buffer, capped at 200 units). Applications are submitted via the Seva Sindhu Guarantee Schemes portal or Gram One / Karnataka One / Bangalore One centres.",
      kn: "ಗೃಹ ಜ್ಯೋತಿ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಗ್ಯಾರಂಟಿ ಯೋಜನೆಯಾಗಿದ್ದು, ಅರ್ಹ ಗೃಹ ಬಳಕೆಯ ವಿದ್ಯುತ್ ಸಂಪರ್ಕಗಳಿಗೆ ತಿಂಗಳಿಗೆ 200 ಯೂನಿಟ್‌ಗಳವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್ ಒದಗಿಸುತ್ತದೆ (ಹಿಂದಿನ ಆರ್ಥಿಕ ವರ್ಷದ ಸರಾಸರಿ ಬಳಕೆಗೆ ಶೇ. 10 ಹೆಚ್ಚುವರಿ ಸೇರಿಸಿ ಗರಿಷ್ಠ 200 ಯೂನಿಟ್‌ಗಳವರೆಗೆ). ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ ಅಥವಾ ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ / ಬೆಂಗಳೂರು ಒನ್ ಕೇಂದ್ರಗಳಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.",
    },
    eligibility: [
      {
        label: {
          en: "Residency & Connection",
          kn: "ನಿವಾಸ ಮತ್ತು ಸಂಪರ್ಕದ ವಿಧ",
        },
        description: {
          en: "Applicant must be a Karnataka resident with a domestic/residential electricity connection (BESCOM, HESCOM, MESCOM, GESCOM, or CESC). Commercial/industrial connections are not eligible.",
          kn: "ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕ ನಿವಾಸಿಯಾಗಿದ್ದು ಗೃಹ ಬಳಕೆಯ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಹೊಂದಿರಬೇಕು. ವಾಣಿಜ್ಯ ಅಥವಾ ಕೈಗಾರಿಕಾ ಸಂಪರ್ಕಗಳಿಗೆ ಇದು ಅನ್ವಯಿಸುವುದಿಲ್ಲ.",
        },
      },
      {
        label: {
          en: "One Connection Rule & Tenants",
          kn: "ಒಂದು ಸಂಪರ್ಕ ನಿಯಮ ಮತ್ತು ಬಾಡಿಗೆದಾರರು",
        },
        description: {
          en: "Only one domestic meter per family/household is eligible. Tenants in rented homes are also eligible with a valid domestic connection and rental/address proof.",
          kn: "ಒಂದು ಕುಟುಂಬಕ್ಕೆ ಕೇವಲ ಒಂದು ಗೃಹ ವಿದ್ಯುತ್ ಮೀಟರ್ ಮಾತ್ರ ಅರ್ಹವಾಗಿರುತ್ತದೆ. ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿರುವವರೂ ಬಾಡಿಗೆ ಒಪ್ಪಂದ/ವಿಳಾಸ ಪುರಾವೆಯೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.",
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
          en: "Mandatory for identity verification and linking to the electricity Account ID.",
          kn: "ಗುರುತಿನ ಪರಿಶೀಲನೆ ಮತ್ತು ವಿದ್ಯುತ್ ಖಾತೆ ಸಂಖ್ಯೆಗೆ ಜೋಡಣೆಗಾಗಿ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Electricity Bill (Account ID / Consumer ID)",
          kn: "ವಿದ್ಯುತ್ ಬಿಲ್ (Account ID / RR ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Shows your ESCOM name (BESCOM, MESCOM, HESCOM, GESCOM, CESC) and Account ID.",
          kn: "ನಿಮ್ಮ ESCOM ಹೆಸರು ಮತ್ತು ಗ್ರಾಹಕರ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು (Account ID) ನಮೂದಿಸಲು.",
        },
      },
      {
        name: {
          en: "Rental Agreement / Address Proof (for tenants)",
          kn: "ಬಾಡಿಗೆ ಒಪ್ಪಂದ ಅಥವಾ ವಿಳಾಸದ ಪುರಾವೆ (ಬಾಡಿಗೆದಾರರಿಗೆ)",
        },
        notes: {
          en: "Required if applying for a rented residence.",
          kn: "ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿ ವಾಸಿಸುತ್ತಿರುವವರಿಗೆ ಅಗತ್ಯ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit the Seva Sindhu Guarantee Portal",
          kn: "ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "Go to sevasindhugs.karnataka.gov.in and select the Gruha Jyothi Scheme.",
          kn: "ಅಧಿಕೃತ sevasindhugs.karnataka.gov.in ಜಾಲತಾಣಕ್ಕೆ ಭೇಟಿ ನೀಡಿ 'ಗೃಹ ಜ್ಯೋತಿ ಯೋಜನೆ' ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Select ESCOM & enter Account ID",
          kn: "ESCOM ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು Account ID ನಮೂದಿಸಿ",
        },
        description: {
          en: "Choose your electricity supply company, enter your Account ID from the bill, and verify owner/tenant details.",
          kn: "ನಿಮ್ಮ ವಿದ್ಯುತ್ ಸರಬರಾಜು ಕಂಪನಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಬಿಲ್‌ನಲ್ಲಿರುವ Account ID ಮತ್ತು ಮಾಲೀಕರು/ಬಾಡಿಗೆದಾರರ ವಿವರ ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Complete Aadhaar e-KYC & submit",
          kn: "ಆಧಾರ್ e-KYC ಪೂರ್ಣಗೊಳಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Verify using Aadhaar OTP, submit the declaration, and save the acknowledgement number (or apply via Gram One / Karnataka One / Bangalore One).",
          kn: "ಆಧಾರ್ OTP ಮೂಲಕ ದೃಢೀಕರಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ (ಅಥವಾ ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ ಕೇಂದ್ರಗಳಲ್ಲಿ ಸಲ್ಲಿಸಬಹುದು).",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Only one domestic electricity meter per household/family is eligible.",
        kn: "ಒಂದು ಕುಟುಂಬಕ್ಕೆ ಕೇವಲ ಒಂದು ಗೃಹ ವಿದ್ಯುತ್ ಮೀಟರ್‌ಗೆ ಮಾತ್ರ ಅವಕಾಶವಿದೆ.",
      },
      {
        en: "Your Aadhaar must be linked with the electricity Account ID (check your latest ESCOM bill for the exact Account ID).",
        kn: "ಆಧಾರ್ ಸಂಖ್ಯೆಯನ್ನು ನಿಮ್ಮ ವಿದ್ಯುತ್ ಖಾತೆ ಸಂಖ್ಯೆಗೆ (Account ID) ಜೋಡಣೆ ಮಾಡುವುದು ಕಡ್ಡಾಯ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Grama One, Karnataka One, Bangalore One, or local ESCOM subdivision office.",
        kn: "ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಸ್ಥಳೀಯ ವಿದ್ಯುತ್ (ESCOM) ಕಚೇರಿ.",
      },
      helpline: "1912 (ESCOM Helpline)",
    },
    officialPortalUrl: "https://sevasindhugs.karnataka.gov.in",
    officialPortalName: {
      en: "Seva Sindhu Guarantee Portal",
      kn: "ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Energy Department, Government of Karnataka",
        kn: "ಇಂಧನ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
      },
      url: "https://sevasindhugs.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: true,
    tags: {
      en: ["gruha jyothi", "electricity", "free power", "bescom", "escom", "energy", "guarantee"],
      kn: ["ಗೃಹ ಜ್ಯೋತಿ", "ವಿದ್ಯುತ್", "ಉಚಿತ ವಿದ್ಯುತ್", "ಬೆಸ್ಕಾಂ", "ಇಂಧನ", "ಗ್ಯಾರಂಟಿ"],
    },
  },
  {
    id: "10",
    slug: "gruha-lakshmi",
    title: {
      en: "Gruha Lakshmi Scheme",
      kn: "ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆ",
    },
    category: "women-child",
    shortDescription: {
      en: "Monthly financial assistance of ₹2,000 transferred directly to the woman head of eligible households in Karnataka.",
      kn: "ಕರ್ನಾಟಕದ ಅರ್ಹ ಕುಟುಂಬಗಳ ಮಹಿಳಾ ಮುಖ್ಯಸ್ಥರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹2,000 ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಯೋಜನೆ.",
    },
    fullDescription: {
      en: "Gruha Lakshmi is a flagship Government of Karnataka scheme providing ₹2,000 per month via Direct Benefit Transfer (DBT) to the woman recognised as the head of the household on an Antyodaya, BPL, or APL ration card. Applications are processed through Seva Sindhu or Grama One, Karnataka One, Bengaluru One, and Bapuji Seva Kendras.",
      kn: "ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆಯು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಮಹಿಳಾ ಸಬಲೀಕರಣ ಯೋಜನೆಯಾಗಿದ್ದು, ಅಂತ್ಯೋದಯ, ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ಗುರುತಿಸಲ್ಪಟ್ಟ ಮಹಿಳೆಯರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹2,000 ಮೊತ್ತವನ್ನು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ (DBT) ಜಮಾ ಮಾಡುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Beneficiary & Ration Card",
          kn: "ಫಲಾನುಭವಿ ಮತ್ತು ಪಡಿತರ ಚೀಟಿ",
        },
        description: {
          en: "Woman must be listed as the head of the family on a valid Karnataka Antyodaya, BPL, or APL ration card (one woman per family).",
          kn: "ಅಂತ್ಯೋದಯ, ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ಹೆಸರಿರುವ ಮಹಿಳೆ (ಒಂದು ಕುಟುಂಬದಲ್ಲಿ ಒಬ್ಬರಿಗೆ ಮಾತ್ರ).",
        },
      },
      {
        label: {
          en: "Tax & GST Exclusions",
          kn: "ತೆರಿಗೆ ಮತ್ತು ಜಿಎಸ್‌ಟಿ ನಿಯಮ",
        },
        description: {
          en: "Women whose husband or family members are Income Tax payers or GST return filers are excluded.",
          kn: "ಅರ್ಜಿದಾರರು ಅಥವಾ ಅವರ ಪತಿ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರಾಗಿದ್ದರೆ ಅಥವಾ ಜಿಎಸ್‌ಟಿ (GST) ಪಾವತಿಸುತ್ತಿದ್ದರೆ ಈ ಯೋಜನೆಗೆ ಅರ್ಹರಲ್ಲ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Ration Card (Antyodaya / BPL / APL)",
          kn: "ಪಡಿತರ ಚೀಟಿ (ಅಂತ್ಯೋದಯ / BPL / APL)",
        },
        notes: {
          en: "Showing the applicant as the woman head of the family.",
          kn: "ಕುಟುಂಬದ ಯಜಮಾನಿಯ ಹೆಸರು ಇರುವ ಪಡಿತರ ಚೀಟಿ.",
        },
      },
      {
        name: {
          en: "Aadhaar Card (Applicant & Husband)",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್ (ಅರ್ಜಿದಾರರು ಮತ್ತು ಪತಿಯದ್ದು)",
        },
        notes: {
          en: "With Aadhaar-linked mobile number for OTP verification.",
          kn: "OTP ಪರಿಶೀಲನೆಗಾಗಿ ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಗತ್ಯ.",
        },
      },
      {
        name: {
          en: "Aadhaar-seeded Bank Account Passbook",
          kn: "ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್",
        },
        notes: {
          en: "For Direct Benefit Transfer (DBT) of ₹2,000/month.",
          kn: "ಪ್ರತಿ ತಿಂಗಳು ₹2,000 ನೇರ ನಗದು ವರ್ಗಾವಣೆಗಾಗಿ (DBT).",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit Seva Sindhu or a Citizen Service Centre",
          kn: "ಸೇವಾ ಸಿಂಧು ಅಥವಾ ನಾಗರಿಕ ಸೇವಾ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "Access sevasindhugs.karnataka.gov.in online or visit Grama One, Karnataka One, Bengaluru One, or Bapuji Seva Kendra free of cost.",
          kn: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ sevasindhugs.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರಕ್ಕೆ ಉಚಿತವಾಗಿ ತೆರಳಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Enter Ration Card & Aadhaar details",
          kn: "ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಆಧಾರ್ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ",
        },
        description: {
          en: "Verify family head status via ration card number and complete Aadhaar OTP authentication.",
          kn: "ಪಡಿತರ ಚೀಟಿ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ ಯಜಮಾನಿಯ ವಿವರ ದೃಢಪಡಿಸಿ ಮತ್ತು ಆಧಾರ್ OTP ಪೂರ್ಣಗೊಳಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Verify bank details & save acknowledgement",
          kn: "ಬ್ಯಾಂಕ್ ವಿವರ ಪರಿಶೀಲಿಸಿ ಸ್ವೀಕೃತಿ ಪಡೆಯಿರಿ",
        },
        description: {
          en: "Confirm your Aadhaar-seeded bank account and keep the application reference number to track monthly DBT status.",
          kn: "ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ಖಚಿತಪಡಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಹಾಗೂ ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Your bank account must be Aadhaar-seeded (NPCI mapped) or monthly ₹2,000 DBT transfers will fail.",
        kn: "ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ (NPCI) ಜೋಡಣೆಯಾಗಿರದಿದ್ದರೆ ಪ್ರತಿ ತಿಂಗಳ ₹2,000 ಹಣ ಜಮೆಯಾಗುವುದಿಲ್ಲ.",
      },
      {
        en: "Households where the woman or her husband files Income Tax or GST returns are not eligible.",
        kn: "ಕುಟುಂಬದಲ್ಲಿ ಆದಾಯ ತೆರಿಗೆ (IT) ಅಥವಾ ಜಿಎಸ್‌ಟಿ (GST) ಪಾವತಿಸುವವರಿದ್ದರೆ ಅರ್ಜಿ ತಿರಸ್ಕೃತವಾಗುತ್ತದೆ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Grama One, Karnataka One, Bengaluru One, or Bapuji Seva Kendra (free of cost).",
        kn: "ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರ (ಉಚಿತ ಸೇವೆ).",
      },
      helpline: "1902",
    },
    officialPortalUrl: "https://sevasindhugs.karnataka.gov.in",
    officialPortalName: {
      en: "Seva Sindhu Guarantee Portal",
      kn: "ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Department of Women and Child Development, Karnataka",
        kn: "ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ",
      },
      url: "https://sevasindhugs.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: true,
    tags: {
      en: ["gruha lakshmi", "women", "2000", "ration card", "DBT", "guarantee"],
      kn: ["ಗೃಹ ಲಕ್ಷ್ಮಿ", "ಮಹಿಳೆ", "2000", "ಪಡಿತರ ಚೀಟಿ", "ಗ್ಯಾರಂಟಿ"],
    },
  },
  {
    id: "11",
    slug: "anna-bhagya",
    title: {
      en: "Anna Bhagya Scheme & Ration Card",
      kn: "ಅನ್ನ ಭಾಗ್ಯ ಯೋಜನೆ ಮತ್ತು ಪಡಿತರ ಚೀಟಿ",
    },
    category: "food-civil-supplies",
    shortDescription: {
      en: "Free food grain security for BPL and Antyodaya (AAY) ration cardholders in Karnataka through Fair Price Shops.",
      kn: "ಕರ್ನಾಟಕದ ಬಿಪಿಎಲ್ (BPL) ಮತ್ತು ಅಂತ್ಯೋದಯ (AAY) ಪಡಿತರ ಚೀಟಿದಾರರಿಗೆ ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಗಳ ಮೂಲಕ ಉಚಿತ ಆಹಾರ ಧಾನ್ಯ ಒದಗಿಸುವ ಯೋಜನೆ.",
    },
    fullDescription: {
      en: "Anna Bhagya provides free food-grain entitlements (such as 10 kg rice per person per month for Priority Household/BPL and Antyodaya Anna Yojana cardholders) via Karnataka's Public Distribution System (PDS). No separate application is needed if you already hold an active Aadhaar-seeded BPL or AAY ration card; card status and monthly allotments can be checked on the Ahara Karnataka portal.",
      kn: "ಅನ್ನ ಭಾಗ್ಯ ಯೋಜನೆಯು ಕರ್ನಾಟಕದ ಬಿಪಿಎಲ್ (BPL/PHH) ಮತ್ತು ಅಂತ್ಯೋದಯ (AAY) ಪಡಿತರ ಚೀಟಿದಾರರಿಗೆ ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ತಿಂಗಳಿಗೆ 10 ಕೆಜಿ ಉಚಿತ ಆಹಾರ ಧಾನ್ಯವನ್ನು ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಗಳ ಮೂಲಕ ಒದಗಿಸುತ್ತದೆ. ಈಗಾಗಲೇ ಸಕ್ರಿಯ ಬಿಪಿಎಲ್/ಎಎವೈ ಕಾರ್ಡ್ ಹೊಂದಿರುವವರಿಗೆ ಪ್ರತ್ಯೇಕ ಅರ್ಜಿ ಅಗತ್ಯವಿಲ್ಲ; ಆಹಾರ ಇಲಾಖೆಯ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಂಚಿಕೆ ವಿವರ ಪರಿಶೀಲಿಸಬಹುದು.",
    },
    eligibility: [
      {
        label: {
          en: "Ration Card Type",
          kn: "ಪಡಿತರ ಚೀಟಿಯ ವಿಧ",
        },
        description: {
          en: "Must be a Karnataka resident holding a valid BPL (Priority Household - PHH) or Antyodaya (AAY) ration card. APL cards are not eligible.",
          kn: "ಕರ್ನಾಟಕ ನಿವಾಸಿಯಾಗಿದ್ದು ಮಾನ್ಯವಾದ BPL (PHH) ಅಥವಾ ಅಂತ್ಯೋದಯ (AAY) ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರಬೇಕು. APL ಕಾರ್ಡ್‌ದಾರರು ಅರ್ಹರಲ್ಲ.",
        },
      },
      {
        label: {
          en: "Aadhaar e-KYC",
          kn: "ಆಧಾರ್ ಇ-ಕೆವೈಸಿ (e-KYC)",
        },
        description: {
          en: "All family members listed on the ration card must have completed Aadhaar seeding / biometric authentication.",
          kn: "ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿರುವ ಕುಟುಂಬದ ಎಲ್ಲಾ ಸದಸ್ಯರ ಆಧಾರ್ ಜೋಡಣೆ ಮತ್ತು ಬಯೋಮೆಟ್ರಿಕ್ ದೃಢೀಕರಣ ಪೂರ್ಣಗೊಂಡಿರಬೇಕು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "BPL or AAY Ration Card",
          kn: "ಬಿಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ",
        },
        notes: {
          en: "Required at the Fair Price Shop and for online allotment status.",
          kn: "ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಯಲ್ಲಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಸ್ಥಿತಿ ಪರಿಶೀಲನೆಗೆ ಅಗತ್ಯ.",
        },
      },
      {
        name: {
          en: "Aadhaar Cards of all family members",
          kn: "ಕುಟುಂಬದ ಎಲ್ಲಾ ಸದಸ್ಯರ ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "Needed for e-KYC and new ration card / member addition requests.",
          kn: "ಇ-ಕೆವೈಸಿ ಮತ್ತು ಹೊಸ ಕಾರ್ಡ್ ಅಥವಾ ಸದಸ್ಯರ ಸೇರ್ಪಡೆಗೆ ಅಗತ್ಯ.",
        },
      },
      {
        name: {
          en: "Income Certificate & Residence Proof (for new BPL card)",
          kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ವಿಳಾಸದ ಪುರಾವೆ (ಹೊಸ BPL ಕಾರ್ಡ್‌ಗೆ)",
        },
        notes: {
          en: "Required when applying for a new BPL card during active application windows.",
          kn: "ಹೊಸ ಬಿಪಿಎಲ್ ಕಾರ್ಡ್‌ಗೆ ಅರ್ಜಿ ಆಹ್ವಾನಿಸಿದಾಗ ಸಲ್ಲಿಸಲು.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit the Ahara Karnataka portal",
          kn: "ಆಹಾರ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "Go to ahara.karnataka.gov.in and open the e-Services / e-Ration Card section.",
          kn: "ಅಧಿಕೃತ ahara.karnataka.gov.in ಜಾಲತಾಣಕ್ಕೆ ತೆರಳಿ 'e-Services / e-Ration Card' ವಿಭಾಗವನ್ನು ತೆರೆಯಿರಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Check Ration Card & monthly allotment",
          kn: "ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಮಾಸಿಕ ಹಂಚಿಕೆ ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "Select your district server, choose 'Show Allotment' or card status, and enter your Ration Card number.",
          kn: "ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಸರ್ವರ್ ಆಯ್ಕೆಮಾಡಿ, 'Show Allotment' ಅಥವಾ ಕಾರ್ಡ್ ಸ್ಥಿತಿ ಆಯ್ಕೆಯಲ್ಲಿ ನಿಮ್ಮ ಪಡಿತರ ಚೀಟಿ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Collect rations or contact helpline",
          kn: "ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಯಲ್ಲಿ ಪಡಿತರ ಪಡೆಯಿರಿ",
        },
        description: {
          en: "Collect monthly food grains at your designated Fair Price Shop using biometric verification. For grievances, call 1967 or 1800-425-9339.",
          kn: "ನಿಗದಿತ ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಯಲ್ಲಿ ಬಯೋಮೆಟ್ರಿಕ್ ಮೂಲಕ ಧಾನ್ಯ ಪಡೆಯಿರಿ. ದೂರುಗಳಿಗೆ 1967 ಅಥವಾ 1800-425-9339 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "All family members on the ration card must have completed Aadhaar e-KYC, or their grain share can be paused.",
        kn: "ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿರುವ ಎಲ್ಲಾ ಸದಸ್ಯರ ಆಧಾರ್ e-KYC ಪೂರ್ಣಗೊಂಡಿರದಿದ್ದರೆ ಧಾನ್ಯ ವಿತರಣೆ ನಿಲ್ಲಬಹುದು.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Nearest Fair Price (Ration) Shop, Grama One, or Taluk Food Office.",
        kn: "ಹತ್ತಿರದ ನ್ಯಾಯಬೆಲೆ (ರೇಷನ್) ಅಂಗಡಿ, ಗ್ರಾಮ ಒನ್ ಅಥವಾ ತಾಲೂಕು ಆಹಾರ ಕಚೇರಿ.",
      },
      helpline: "1967 / 1800-425-9339",
    },
    officialPortalUrl: "https://ahara.karnataka.gov.in",
    officialPortalName: {
      en: "Ahara Karnataka Portal",
      kn: "ಆಹಾರ ಕರ್ನಾಟಕ ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Food, Civil Supplies & Consumer Affairs Department, Karnataka",
        kn: "ಆಹಾರ, ನಾಗರಿಕ ಸರಬರಾಜು ಮತ್ತು ಗ್ರಾಹಕರ ವ್ಯವಹಾರಗಳ ಇಲಾಖೆ",
      },
      url: "https://ahara.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["anna bhagya", "ration card", "BPL", "AAY", "rice", "ahara", "food"],
      kn: ["ಅನ್ನ ಭಾಗ್ಯ", "ಪಡಿತರ ಚೀಟಿ", "ರೇಷನ್ ಕಾರ್ಡ್", "ಬಿಪಿಎಲ್", "ಅಕ್ಕಿ", "ಆಹಾರ"],
    },
  },
  {
    id: "12",
    slug: "yuva-nidhi",
    title: {
      en: "Yuva Nidhi Scheme",
      kn: "ಯುವ ನಿಧಿ ಯೋಜನೆ",
    },
    category: "industries-commerce",
    shortDescription: {
      en: "Monthly unemployment assistance (₹3,000 for graduates, ₹1,500 for diploma holders) for up to 2 years in Karnataka.",
      kn: "ಕರ್ನಾಟಕದ ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರಿಗೆ ತಿಂಗಳಿಗೆ ₹3,000 ಮತ್ತು ಡಿಪ್ಲೊಮಾ ಪದವೀಧರರಿಗೆ ₹1,500 ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಯೋಜನೆ.",
    },
    fullDescription: {
      en: "Yuva Nidhi provides monthly unemployment financial support—₹3,000 per month for degree holders and ₹1,500 per month for diploma holders—for up to 2 years (or until employment/self-employment) to Karnataka-domiciled youth who remain unemployed 180 days after their qualifying exam results.",
      kn: "ಯುವ ನಿಧಿ ಯೋಜನೆಯು ಕರ್ನಾಟಕದ ನಿವಾಸಿಗಳಾಗಿದ್ದು ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಪೂರ್ಣಗೊಳಿಸಿ ಫಲಿತಾಂಶ ಪ್ರಕಟವಾದ 180 ದಿನಗಳ ನಂತರವೂ ಉದ್ಯೋಗ ಸಿಗದ ಯುವಜನತೆಗೆ (ಪದವೀಧರರಿಗೆ ₹3,000 ಮತ್ತು ಡಿಪ್ಲೊಮಾದಾರರಿಗೆ ₹1,500) ಗರಿಷ್ಠ 2 ವರ್ಷಗಳವರೆಗೆ ಅಥವಾ ಉದ್ಯೋಗ ಸಿಗುವವರೆಗೆ ಮಾಸಿಕ ನೆರವು ನೀಡುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Qualification & 180-Day Rule",
          kn: "ವಿದ್ಯಾರ್ಹತೆ ಮತ್ತು 180 ದಿನಗಳ ನಿಯಮ",
        },
        description: {
          en: "Must have passed a Degree or Diploma from a recognised Karnataka institution and remained unemployed for at least 180 days after final result declaration.",
          kn: "ಕರ್ನಾಟಕದ ಮಾನ್ಯತೆ ಪಡೆದ ಸಂಸ್ಥೆಯಿಂದ ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಉತ್ತೀರ್ಣರಾಗಿ ಫಲಿತಾಂಶ ಪ್ರಕಟವಾದ ಕನಿಷ್ಠ 180 ದಿನಗಳವರೆಗೆ ನಿರುದ್ಯೋಗಿಯಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Domicile & Exclusions",
          kn: "ನಿವಾಸ ಮತ್ತು ಅನರ್ಹತೆ ನಿಯಮಗಳು",
        },
        description: {
          en: "Must be domiciled in Karnataka (typically studied at least 6 years in Karnataka). Candidates pursuing higher education, employed (govt/private), or self-employed are not eligible.",
          kn: "ಕರ್ನಾಟಕದಲ್ಲಿ ಕನಿಷ್ಠ 6 ವರ್ಷ ವ್ಯಾಸಂಗ ಮಾಡಿದ ನಿವಾಸಿಯಾಗಿರಬೇಕು. ಉನ್ನತ ಶಿಕ್ಷಣ ಪಡೆಯುತ್ತಿರುವವರು ಅಥವಾ ಉದ್ಯೋಗ/ಸ್ವಯಂ ಉದ್ಯೋಗದಲ್ಲಿರುವವರು ಅರ್ಹರಲ್ಲ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Aadhaar Card & Mobile Number",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "For e-KYC and OTP verification.",
          kn: "ಇ-ಕೆವೈಸಿ ಮತ್ತು OTP ದೃಢೀಕರಣಕ್ಕಾಗಿ.",
        },
      },
      {
        name: {
          en: "Degree / Diploma Certificate & Marksheets (USN / NAD)",
          kn: "ಪದವಿ / ಡಿಪ್ಲೊಮಾ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಅಂಕಪಟ್ಟಿಗಳು",
        },
        notes: {
          en: "University Registration / USN number verified via NAD, plus SSLC/PUC marks cards.",
          kn: "ವಿಶ್ವವಿದ್ಯಾಲಯದ ನೋಂದಣಿ ಸಂಖ್ಯೆ (USN) ಮತ್ತು ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ/ಪಿಯುಸಿ ಅಂಕಪಟ್ಟಿ.",
        },
      },
      {
        name: {
          en: "NPCI / Aadhaar-seeded Bank Passbook & Domicile Proof",
          kn: "NPCI ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ನಿವಾಸ ಪುರಾವೆ",
        },
        notes: {
          en: "Study certificates / domicile proof plus self-declaration of unemployment.",
          kn: "ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ, ನಿರುದ್ಯೋಗ ಸ್ವಯಂ ಘೋಷಣೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit Seva Sindhu Guarantee Portal",
          kn: "ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "Go to sevasindhugs.karnataka.gov.in and select Yuva Nidhi Scheme (or apply via Karnataka One / Bengaluru One / Bapuji Seva Kendra).",
          kn: "ಅಧಿಕೃತ sevasindhugs.karnataka.gov.in ಗೆ ತೆರಳಿ 'ಯುವ ನಿಧಿ ಯೋಜನೆ' ಆಯ್ಕೆಮಾಡಿ (ಅಥವಾ ಕರ್ನಾಟಕ ಒನ್ / ಬೆಂಗಳೂರು ಒನ್ ಕೇಂದ್ರದ ಮೂಲಕ ಸಲ್ಲಿಸಿ).",
        },
      },
      {
        step: 2,
        title: {
          en: "Verify Aadhaar & Academic USN",
          kn: "ಆಧಾರ್ ಮತ್ತು ಶೈಕ್ಷಣಿಕ USN ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "Complete Aadhaar OTP login and enter your Degree/Diploma USN or registration number for verification.",
          kn: "ಆಧಾರ್ OTP ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ ನಿಮ್ಮ ಪದವಿ/ಡಿಪ್ಲೊಮಾ ನೋಂದಣಿ ಸಂಖ್ಯೆ (USN) ನಮೂದಿಸಿ ಪರಿಶೀಲಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Submit self-declaration & track",
          kn: "ಸ್ವಯಂ ಘೋಷಣೆ ಸಲ್ಲಿಸಿ ಮತ್ತು ಸ್ಥಿತಿ ಗಮನಿಸಿ",
        },
        description: {
          en: "Upload required documents, confirm unemployment self-declaration, submit, and save your acknowledgement number.",
          kn: "ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ನಿರುದ್ಯೋಗ ಸ್ವಯಂ ಘೋಷಣೆ ದೃಢೀಕರಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ ಪಡೆಯಿರಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Only one domestic electricity meter per household/family is eligible.",
        kn: "ಒಂದು ಕುಟುಂಬಕ್ಕೆ ಕೇವಲ ಒಂದು ಗೃಹ ವಿದ್ಯುತ್ ಮೀಟರ್‌ಗೆ ಮಾತ್ರ ಅವಕಾಶವಿದೆ.",
      },
      {
        en: "Your Aadhaar must be linked with the electricity Account ID (check your latest ESCOM bill for the exact Account ID).",
        kn: "ಆಧಾರ್ ಸಂಖ್ಯೆಯನ್ನು ನಿಮ್ಮ ವಿದ್ಯುತ್ ಖಾತೆ ಸಂಖ್ಯೆಗೆ (Account ID) ಜೋಡಣೆ ಮಾಡುವುದು ಕಡ್ಡಾಯ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Grama One, Karnataka One, Bangalore One, or local ESCOM subdivision office.",
        kn: "ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಸ್ಥಳೀಯ ವಿದ್ಯುತ್ (ESCOM) ಕಚೇರಿ.",
      },
      helpline: "1912 (ESCOM Helpline)",
    },
    officialPortalUrl: "https://sevasindhugs.karnataka.gov.in",
    officialPortalName: {
      en: "Seva Sindhu Guarantee Portal",
      kn: "ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Department of Skill Development, Entrepreneurship & Livelihood, Karnataka",
        kn: "ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ, ಉದ್ಯಮಶೀಲತೆ ಮತ್ತು ಜೀವನೋಪಾಯ ಇಲಾಖೆ",
      },
      url: "https://sevasindhugs.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["yuva nidhi", "unemployment", "graduate", "diploma", "youth", "guarantee"],
      kn: ["ಯುವ ನಿಧಿ", "ನಿರುದ್ಯೋಗ", "ಪದವೀಧರ", "ಡಿಪ್ಲೊಮಾ", "ಯುವಜನತೆ", "ಗ್ಯಾರಂಟಿ"],
    },
  },
  {
    id: "13",
    slug: "shakti-scheme",
    title: {
      en: "Shakti Scheme (Free Bus Travel)",
      kn: "ಶಕ್ತಿ ಯೋಜನೆ (ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ)",
    },
    category: "transport",
    shortDescription: {
      en: "Free travel for women, girl students, and transgender residents of Karnataka on state-run non-luxury buses.",
      kn: "ಕರ್ನಾಟಕದ ಮಹಿಳೆಯರು, ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರಿಗೆ ರಾಜ್ಯ ಸರ್ಕಾರಿ ಸಾಮಾನ್ಯ ಬಸ್‌ಗಳಲ್ಲಿ ಉಚಿತ ಪ್ರಯಾಣ ಸೌಲಭ್ಯ.",
    },
    fullDescription: {
      en: "Under the Shakti Scheme, women, girl students, and transgender persons domiciled in Karnataka can travel free of cost (₹0 Pink Ticket) on ordinary and express non-AC services of KSRTC, BMTC, NWKRTC, and KKRTC within Karnataka state borders. AC, luxury, sleeper, and inter-state routes outside Karnataka are excluded.",
      kn: "ಶಕ್ತಿ ಯೋಜನೆಯಡಿ ಕರ್ನಾಟಕದ ನಿವಾಸಿಗಳಾದ ಮಹಿಳೆಯರು, ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರು ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ (KSRTC), ಬಿಎಂಟಿಸಿ (BMTC ಸಾಮಾನ್ಯ), ಎನ್‌ಡಬ್ಲ್ಯೂಕೆಆರ್‌ಟಿಸಿ (NWKRTC) ಮತ್ತು ಕೆಕೆಆರ್‌ಟಿಸಿ (KKRTC) ಸಾಮಾನ್ಯ ಹಾಗೂ ವೇಗದೂತ ಬಸ್‌ಗಳಲ್ಲಿ ರಾಜ್ಯದ ಒಳಗೆ ಉಚಿತವಾಗಿ (ಶೂನ್ಯ ದರದ ಟಿಕೆಟ್) ಪ್ರಯಾಣಿಸಬಹುದು. ಎಸಿ, ಐಷಾರಾಮಿ ಮತ್ತು ಅಂತರ-ರಾಜ್ಯ ಬಸ್‌ಗಳಿಗೆ ಇದು ಅನ್ವಯಿಸುವುದಿಲ್ಲ.",
    },
    eligibility: [
      {
        label: {
          en: "Beneficiaries & Domicile",
          kn: "ಫಲಾನುಭವಿಗಳು ಮತ್ತು ನಿವಾಸ",
        },
        description: {
          en: "Women, girl students, and transgender persons who are permanent residents/domiciled in Karnataka.",
          kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಕಾಯಂ ನಿವಾಸಿಗಳಾಗಿರುವ ಮಹಿಳೆಯರು, ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರು.",
        },
      },
      {
        label: {
          en: "Eligible & Excluded Buses",
          kn: "ಅನ್ವಯಿಸುವ ಮತ್ತು ಹೊರತುಪಡಿಸಿದ ಬಸ್‌ಗಳು",
        },
        description: {
          en: "Valid on ordinary/express non-AC KSRTC, BMTC, NWKRTC, and KKRTC buses within Karnataka. AC (e.g., Vajra), luxury, sleeper, and inter-state travel are excluded.",
          kn: "ರಾಜ್ಯದ ಒಳಗೆ ಸಂಚರಿಸುವ ಸಾಮಾನ್ಯ ಮತ್ತು ವೇಗದೂತ ನಾನ್-ಎಸಿ ಬಸ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ಮಾನ್ಯ. ಎಸಿ, ವಜ್ರ, ಐಷಾರಾಮಿ, ಸ್ಲೀಪರ್ ಮತ್ತು ಹೊರರಾಜ್ಯದ ಪ್ರಯಾಣಕ್ಕೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Valid Government Photo ID with Karnataka Address (or Shakti Smart Card)",
          kn: "ಕರ್ನಾಟಕ ವಿಳಾಸವಿರುವ ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ (ಅಥವಾ ಶಕ್ತಿ ಸ್ಮಾರ್ಟ್ ಕಾರ್ಡ್)",
        },
        notes: {
          en: "Aadhaar Card, Voter ID, Driving Licence, Passport, or other official photo ID showing Karnataka domicile.",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ, ಚಾಲನಾ ಪರವಾನಗಿ ಅಥವಾ ಪಾಸ್‌ಪೋರ್ಟ್ ಅನ್ನು ಬಸ್ ನಿರ್ವಾಹಕರಿಗೆ ತೋರಿಸಬೇಕು.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Board an eligible state transport bus",
          kn: "ಅರ್ಹ ಸರ್ಕಾರಿ ಬಸ್ ಏರಿರಿ",
        },
        description: {
          en: "Board any non-AC ordinary or express KSRTC, BMTC, NWKRTC, or KKRTC bus operating within Karnataka.",
          kn: "ಕರ್ನಾಟಕದ ಒಳಗೆ ಸಂಚರಿಸುವ ಯಾವುದೇ ಸಾಮಾನ್ಯ ಅಥವಾ ವೇಗದೂತ ಸರ್ಕಾರಿ ಬಸ್ (KSRTC/BMTC/NWKRTC/KKRTC) ಏರಿರಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Show Karnataka ID proof to conductor",
          kn: "ನಿರ್ವಾಹಕರಿಗೆ ಕರ್ನಾಟಕ ಗುರುತಿನ ಚೀಟಿ ತೋರಿಸಿ",
        },
        description: {
          en: "Present your original Government Photo ID showing a Karnataka address (or Shakti Smart Card) when requesting a ticket.",
          kn: "ಟಿಕೆಟ್ ಪಡೆಯುವಾಗ ಕರ್ನಾಟಕ ವಿಳಾಸವಿರುವ ಮೂಲ ಸರ್ಕಾರಿ ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿಯನ್ನು ನಿರ್ವಾಹಕರಿಗೆ ತೋರಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Collect Zero-Value Pink Ticket",
          kn: "ಶೂನ್ಯ ದರದ (₹0) ಪಿಂಕ್ ಟಿಕೆಟ್ ಪಡೆಯಿರಿ",
        },
        description: {
          en: "The conductor issues a ₹0 Zero-Value Pink Ticket for your journey within Karnataka.",
          kn: "ನಿರ್ವಾಹಕರು ರಾಜ್ಯದ ಒಳಗಿನ ಪ್ರಯಾಣಕ್ಕಾಗಿ ₹0 ಮೌಲ್ಯದ ಪಿಂಕ್ ಟಿಕೆಟ್ ನೀಡುತ್ತಾರೆ.",
        },
      },
    ],
    officialPortalUrl: "https://sevasindhu.karnataka.gov.in",
    officialPortalName: {
      en: "Seva Sindhu Karnataka",
      kn: "ಸೇವಾ ಸಿಂಧು ಕರ್ನಾಟಕ",
    },
    source: {
      name: {
        en: "Transport Department, Government of Karnataka",
        kn: "ಸಾರಿಗೆ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
      },
      url: "https://sevasindhu.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["shakti", "free bus", "women travel", "KSRTC", "BMTC", "transport", "guarantee"],
      kn: ["ಶಕ್ತಿ ಯೋಜನೆ", "ಉಚಿತ ಬಸ್", "ಮಹಿಳಾ ಪ್ರಯಾಣ", "ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ", "ಬಿಎಂಟಿಸಿ", "ಸಾರಿಗೆ"],
    },
  },
  {
    id: "14",
    slug: "driving-licence-karnataka",
    title: {
      en: "Driving Licence (Learner's & Permanent DL)",
      kn: "ಚಾಲನಾ ಪರವಾನಗಿ (LL ಮತ್ತು ಕಾಯಂ DL)",
    },
    category: "transport",
    shortDescription: {
      en: "Apply online for a Learner's Licence (LL) and Permanent Driving Licence (DL) in Karnataka via Parivahan Sarathi.",
      kn: "ಪರಿವಾಹನ್ ಸಾರಥಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಕರ್ನಾಟಕದಲ್ಲಿ ಕಲಿಕಾ ಪರವಾನಗಿ (LL) ಮತ್ತು ಕಾಯಂ ಚಾಲನಾ ಪರವಾನಗಿ (DL) ಪಡೆಯುವ ವಿಧಾನ.",
    },
    fullDescription: {
      en: "Citizens in Karnataka apply for Learner's Licences (LL) and Permanent Driving Licences (DL) online through the Ministry of Road Transport & Highways' Parivahan Sarathi portal (selecting Karnataka). With Aadhaar authentication, eligible applicants can complete the LL tutorial and online webcam test from home, then book an RTO driving test slot for a permanent DL after 30 days.",
      kn: "ಕರ್ನಾಟಕದ ನಾಗರಿಕರು ಕೇಂದ್ರ ರಸ್ತೆ ಸಾರಿಗೆ ಸಚಿವಾಲಯದ ಪರಿವಾಹನ್ ಸಾರಥಿ (Parivahan Sarathi) ಪೋರ್ಟಲ್‌ನಲ್ಲಿ 'Karnataka' ಆಯ್ಕೆಮಾಡಿ ಆನ್‌ಲೈನ್ ಮೂಲಕ ಕಲಿಕಾ ಪರವಾನಗಿ (LL) ಮತ್ತು ಕಾಯಂ ಚಾಲನಾ ಪರವಾನಗಿಗೆ (DL) ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು. ಆಧಾರ್ ದೃಢೀಕರಣದೊಂದಿಗೆ ಮನೆಯಿಂದಲೇ LL ಪರೀಕ್ಷೆ ಬರೆಯಬಹುದು ಮತ್ತು 30 ದಿನಗಳ ನಂತರ RTO ನಲ್ಲಿ ಡ್ರೈವಿಂಗ್ ಟೆಸ್ಟ್ ಸ್ಲಾಟ್ ಬುಕ್ ಮಾಡಬಹುದು.",
    },
    eligibility: [
      {
        label: {
          en: "Age & LL Holding Period",
          kn: "ವಯೋಮಿತಿ ಮತ್ತು LL ಅವಧಿ",
        },
        description: {
          en: "Must meet minimum age rules (18+ for geared vehicles/cars) and hold a valid Learner's Licence for at least 30 days (within 6 months validity) before taking the permanent DL test.",
          kn: "ಗೇರ್ ವಾಹನಗಳಿಗೆ ಕನಿಷ್ಠ 18 ವರ್ಷ ತುಂಬಿರಬೇಕು. ಕಾಯಂ DL ಪರೀಕ್ಷೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು LL ಪಡೆದು ಕನಿಷ್ಠ 30 ದಿನಗಳು ಪೂರ್ಣಗೊಂಡಿರಬೇಕು (6 ತಿಂಗಳ ಮಾನ್ಯತೆಯೊಳಗೆ).",
        },
      },
      {
        label: {
          en: "Medical Fitness (40+ years)",
          kn: "ವೈದ್ಯಕೀಯ ಅರ್ಹತೆ (40 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ)",
        },
        description: {
          en: "Form 1 self-declaration is required for all applicants; Form 1A signed by a registered doctor is mandatory for applicants aged 40 or above.",
          kn: "ಎಲ್ಲರಿಗೂ ಫಾರ್ಮ್-1 ಸ್ವಯಂ ಘೋಷಣೆ ಅಗತ್ಯ; 40 ವರ್ಷ ಮತ್ತು ಅದಕ್ಕಿಂತ ಮೇಲ್ಪಟ್ಟವರಿಗೆ ನೋಂದಾಯಿತ ವೈದ್ಯರಿಂದ ಸಹಿ ಮಾಡಿದ ಫಾರ್ಮ್-1A ಕಡ್ಡಾಯ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Proof of Age & Address (e.g., Aadhaar Card)",
          kn: "ವಯಸ್ಸು ಮತ್ತು ವಿಳಾಸದ ಪುರಾವೆ (ಉದಾ: ಆಧಾರ್ ಕಾರ್ಡ್)",
        },
        notes: {
          en: "Aadhaar, Passport, Birth Certificate, PAN, Voter ID, or utility bill.",
          kn: "ಆಧಾರ್, ಪಾಸ್‌ಪೋರ್ಟ್, ಜನನ ಪ್ರಮಾಣಪತ್ರ, ಪಾನ್ ಅಥವಾ ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ.",
        },
      },
      {
        name: {
          en: "Medical Declaration (Form 1 / Form 1A)",
          kn: "ವೈದ್ಯಕೀಯ ಪ್ರಮಾಣಪತ್ರ (Form 1 / Form 1A)",
        },
        notes: {
          en: "Form 1A is mandatory if aged 40+.",
          kn: "40 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ Form 1A ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Valid Learner's Licence (for Permanent DL)",
          kn: "ಮಾನ್ಯವಾದ ಕಲಿಕಾ ಪರವಾನಗಿ (ಕಾಯಂ DL ಗೆ)",
        },
        notes: {
          en: "Plus original documents and vehicle for the RTO practical driving test.",
          kn: "RTO ಪ್ರಾಯೋಗಿಕ ಚಾಲನಾ ಪರೀಕ್ಷೆಯ ಸಮಯದಲ್ಲಿ ಮೂಲ ದಾಖಲೆಗಳು ಮತ್ತು ವಾಹನ ಅಗತ್ಯ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Select Karnataka on Parivahan Sarathi",
          kn: "ಪರಿವಾಹನ್ ಸಾರಥಿಯಲ್ಲಿ ಕರ್ನಾಟಕ ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "Visit sarathi.parivahan.gov.in and choose Karnataka from the state dropdown.",
          kn: "ಅಧಿಕೃತ sarathi.parivahan.gov.in ಜಾಲತಾಣಕ್ಕೆ ತೆರಳಿ ರಾಜ್ಯಗಳ ಪಟ್ಟಿಯಲ್ಲಿ 'Karnataka' ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Apply for Learner's Licence (LL) via Aadhaar",
          kn: "ಆಧಾರ್ ಮೂಲಕ ಕಲಿಕಾ ಪರವಾನಗಿಗೆ (LL) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Choose 'Apply for Learner Licence', authenticate with Aadhaar OTP, select vehicle class, pay fees, watch the road-safety video, and pass the online STALL webcam test.",
          kn: "'Apply for Learner Licence' ಆಯ್ಕೆಮಾಡಿ, ಆಧಾರ್ OTP ಮೂಲಕ ದೃಢೀಕರಿಸಿ, ವಾಹನದ ವರ್ಗ ಆರಿಸಿ, ಶುಲ್ಕ ಪಾವತಿಸಿ, ರಸ್ತೆ ಸುರಕ್ಷತಾ ವಿಡಿಯೋ ನೋಡಿ ಆನ್‌ಲೈನ್ ವೆಬ್‌ಕ್ಯಾಮ್ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Apply for Permanent DL & book RTO slot (after 30 days)",
          kn: "30 ದಿನಗಳ ನಂತರ ಕಾಯಂ DL ಅರ್ಜಿ ಮತ್ತು RTO ಸ್ಲಾಟ್ ಬುಕ್ ಮಾಡಿ",
        },
        description: {
          en: "Enter your LL number under 'Apply for Driving Licence', pay fees, book a driving test slot at your designated RTO, and appear for the practical test with original documents.",
          kn: "30 ದಿನಗಳ ನಂತರ 'Apply for Driving Licence' ನಲ್ಲಿ LL ಸಂಖ್ಯೆ ನಮೂದಿಸಿ, ಶುಲ್ಕ ಪಾವತಿಸಿ ನಿಮ್ಮ RTO ನಲ್ಲಿ ಟೆಸ್ಟ್ ಸ್ಲಾಟ್ ಬುಕ್ ಮಾಡಿ ಮತ್ತು ಮೂಲ ದಾಖಲೆಗಳೊಂದಿಗೆ ಪರೀಕ್ಷೆಗೆ ಹಾಜರಾಗಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Applicants aged 40 years or above must upload Form 1A signed by a registered doctor.",
        kn: "40 ವರ್ಷ ಮತ್ತು ಅದಕ್ಕಿಂತ ಮೇಲ್ಪಟ್ಟ ಅರ್ಜಿದಾರರು ನೋಂದಾಯಿತ ವೈದ್ಯರಿಂದ ಸಹಿ ಮಾಡಿದ Form 1A ಅಪ್‌ಲೋಡ್ ಮಾಡುವುದು ಕಡ್ಡಾಯ.",
      },
      {
        en: "You must wait at least 30 days after receiving your Learner's Licence (LL) before booking the permanent DL driving test.",
        kn: "ಕಲಿಕಾ ಪರವಾನಗಿ (LL) ಪಡೆದ ಕನಿಷ್ಠ 30 ದಿನಗಳ ನಂತರವೇ ಕಾಯಂ ಚಾಲನಾ ಪರವಾನಗಿ (DL) ಪರೀಕ್ಷೆಗೆ ಸ್ಲಾಟ್ ಬುಕ್ ಮಾಡಲು ಸಾಧ್ಯ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Designated Regional Transport Office (RTO) for practical driving test.",
        kn: "ಪ್ರಾಯೋಗಿಕ ಚಾಲನಾ ಪರೀಕ್ಷೆಗಾಗಿ ನಿಮ್ಮ ವ್ಯಾಪ್ತಿಯ ಪ್ರಾದೇಶಿಕ ಸಾರಿಗೆ ಕಚೇರಿ (RTO).",
      },
    },
    officialPortalUrl: "https://sarathi.parivahan.gov.in",
    officialPortalName: {
      en: "Parivahan Sarathi Portal",
      kn: "ಪರಿವಾಹನ್ ಸಾರಥಿ ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Ministry of Road Transport & Highways / Karnataka Transport Department",
        kn: "ರಸ್ತೆ ಸಾರಿಗೆ ಸಚಿವಾಲಯ / ಕರ್ನಾಟಕ ಸಾರಿಗೆ ಇಲಾಖೆ",
      },
      url: "https://sarathi.parivahan.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: true,
    tags: {
      en: ["driving licence", "DL", "learner licence", "LL", "RTO", "parivahan", "sarathi", "transport"],
      kn: ["ಚಾಲನಾ ಪರವಾನಗಿ", "ಡಿಎಲ್", "ಕಲಿಕಾ ಪರವಾನಗಿ", "ಆರ್‌ಟಿಒ", "ಸಾರಥಿ", "ಸಾರಿಗೆ"],
    },
  },
  {
    id: "15",
    slug: "e-swathu-form-9-11b",
    title: {
      en: "e-Swathu Property Records (Form 9 & 11B)",
      kn: "ಇ-ಸ್ವತ್ತು ಆಸ್ತಿ ದಾಖಲೆಗಳು (ನಮೂನೆ 9 ಮತ್ತು 11B)",
    },
    category: "rdpr",
    shortDescription: {
      en: "Search, verify, and download official Gram Panchayat property e-Khata records (Form 9, 11A & 11B) in rural Karnataka.",
      kn: "ಕರ್ನಾಟಕದ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯ ಆಸ್ತಿಗಳ ಅಧಿಕೃತ ಇ-ಖಾತಾ ದಾಖಲೆಗಳನ್ನು (ನಮೂನೆ 9, 11A ಮತ್ತು 11B) ವೀಕ್ಷಿಸಿ ಮತ್ತು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
    },
    fullDescription: {
      en: "e-Swathu (eswathu.karnataka.gov.in) is managed by Karnataka's Rural Development and Panchayat Raj (RDPR) Department to issue and verify digital property ownership and tax-assessment records (Form 9, Form 11A, and Form 11B) for properties under Gram Panchayat jurisdiction.",
      kn: "ಇ-ಸ್ವತ್ತು (eswathu.karnataka.gov.in) ಕರ್ನಾಟಕ ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪಂಚಾಯತ್ ರಾಜ್ (RDPR) ಇಲಾಖೆಯ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಆಗಿದ್ದು, ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯ ಆಸ್ತಿಗಳ ಡಿಜಿಟಲ್ ಇ-ಖಾತಾ ಮತ್ತು ತೆರಿಗೆ ದಾಖಲೆಗಳನ್ನು (ನಮೂನೆ 9, 11A ಮತ್ತು 11B) ನೀಡುತ್ತದೆ ಮತ್ತು ಪರಿಶೀಲಿಸುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Public Access & Property Scope",
          kn: "ಸಾರ್ವಜನಿಕ ಪ್ರವೇಶ ಮತ್ತು ವ್ಯಾಪ್ತಿ",
        },
        description: {
          en: "Any citizen can search, view, verify, and download existing digitized Form 9 / 11B records for rural Gram Panchayat properties free of cost.",
          kn: "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಆಸ್ತಿಗಳ ನೋಂದಾಯಿತ ನಮೂನೆ 9 ಮತ್ತು 11B ದಾಖಲೆಗಳನ್ನು ಯಾವುದೇ ನಾಗರಿಕರು ಉಚಿತವಾಗಿ ವೀಕ್ಷಿಸಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.",
        },
      },
      {
        label: {
          en: "Missing Records",
          kn: "ದಾಖಲೆ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಇಲ್ಲದಿದ್ದರೆ",
        },
        description: {
          en: "If a property is not yet digitized, the owner must apply through their local Gram Panchayat / Bapuji Seva Kendra (PDO) with sale deed and tax receipts.",
          kn: "ನಿಮ್ಮ ಆಸ್ತಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಕಾಣಿಸದಿದ್ದರೆ, ಕ್ರಯಪತ್ರ ಮತ್ತು ತೆರಿಗೆ ರಶೀದಿಯೊಂದಿಗೆ ಸ್ಥಳೀಯ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ (PDO) / ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "18-digit Property ID or Owner Name / Asset Number",
          kn: "18 ಅಂಕಿಯ ಆಸ್ತಿ ಸಂಖ್ಯೆ (Property ID) ಅಥವಾ ಮಾಲೀಕರ ಹೆಸರು",
        },
        notes: {
          en: "Used to locate and download Form 9 or Form 11B online.",
          kn: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಮೂನೆ 9 ಅಥವಾ 11B ಹುಡುಕಲು ಅಗತ್ಯ.",
        },
      },
      {
        name: {
          en: "Sale Deed, Conversion Order & Tax Receipts (for new entry)",
          kn: "ಕ್ರಯಪತ್ರ, ಭೂ ಪರಿವರ್ತನೆ ಆದೇಶ ಮತ್ತು ತೆರಿಗೆ ರಶೀದಿ (ಹೊಸ ನೋಂದಣಿಗೆ)",
        },
        notes: {
          en: "Only needed if requesting digitization at the Gram Panchayat.",
          kn: "ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯಲ್ಲಿ ಹೊಸದಾಗಿ ದಾಖಲೆ ಸೇರಿಸಲು ಮಾತ್ರ ಅಗತ್ಯ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit the e-Swathu portal",
          kn: "ಇ-ಸ್ವತ್ತು ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "Go to eswathu.karnataka.gov.in and select 'Download e-Khata' or 'Verify Documents'.",
          kn: "ಅಧಿಕೃತ eswathu.karnataka.gov.in ಜಾಲತಾಣಕ್ಕೆ ಭೇಟಿ ನೀಡಿ 'Download e-Khata' ಅಥವಾ 'Verify Documents' ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Select District, Taluk, Gram Panchayat & Village",
          kn: "ಜಿಲ್ಲೆ, ತಾಲೂಕು, ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮತ್ತು ಗ್ರಾಮ ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "Choose your administrative boundaries from the dropdown lists.",
          kn: "ಡ್ರಾಪ್‌ಡೌನ್ ಪಟ್ಟಿಗಳಿಂದ ನಿಮ್ಮ ಆಸ್ತಿ ಇರುವ ಜಿಲ್ಲೆ, ತಾಲೂಕು, ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮತ್ತು ಗ್ರಾಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Search by Property ID or Owner Name & download PDF",
          kn: "ಆಸ್ತಿ ಸಂಖ್ಯೆ ಅಥವಾ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        },
        description: {
          en: "Enter the 18-digit Property ID or owner name to open and download Form 9 / Form 11B.",
          kn: "18 ಅಂಕಿಯ ಆಸ್ತಿ ಸಂಖ್ಯೆ ಅಥವಾ ಮಾಲೀಕರ ಹೆಸರು ನಮೂದಿಸಿ ನಮೂನೆ 9 / ನಮೂನೆ 11B ಅನ್ನು PDF ಆಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Only properties with valid DC conversion and approved layout within Gram Panchayat limits qualify for Form 9.",
        kn: "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಮಾನ್ಯ ಭೂ ಪರಿವರ್ತನೆ (DC Conversion) ಮತ್ತು ಅನುಮೋದಿತ ಲೇಔಟ್ ಹೊಂದಿರುವ ಆಸ್ತಿಗಳಿಗೆ ಮಾತ್ರ ನಮೂನೆ 9 ದೊರೆಯುತ್ತದೆ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Local Gram Panchayat Office (PDO) or Bapuji Seva Kendra.",
        kn: "ಸ್ಥಳೀಯ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಕಚೇರಿ (PDO) ಅಥವಾ ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರ.",
      },
    },
    officialPortalUrl: "https://eswathu.karnataka.gov.in",
    officialPortalName: {
      en: "e-Swathu RDPR Portal",
      kn: "ಇ-ಸ್ವತ್ತು RDPR ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Rural Development and Panchayat Raj Department (RDPR), Karnataka",
        kn: "ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪಂಚಾಯತ್ ರಾಜ್ ಇಲಾಖೆ (RDPR), ಕರ್ನಾಟಕ",
      },
      url: "https://eswathu.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["e-swathu", "form 9", "form 11b", "e-khata", "RDPR", "gram panchayat", "rural", "property"],
      kn: ["ಇ-ಸ್ವತ್ತು", "ನಮೂನೆ 9", "ನಮೂನೆ 11B", "ಇ-ಖಾತಾ", "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ", "ಗ್ರಾಮೀಣ", "ಆಸ್ತಿ"],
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
