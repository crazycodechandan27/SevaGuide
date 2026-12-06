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
      en: "Bhoomi RTC / i-RTC (Land Records)",
      kn: "ಭೂಮಿ ಆರ್‌ಟಿಸಿ / ಐ-ಆರ್‌ಟಿಸಿ (ಪಹಣಿ ಪತ್ರ)",
    },
    category: "land-revenue",
    shortDescription: {
      en: "View free RTC (Pahani) & Mutation status or download digitally signed official i-RTC (₹15) for agricultural land in Karnataka.",
      kn: "ಕರ್ನಾಟಕದ ಕೃಷಿ ಭೂಮಿಯ ಉಚಿತ ಪಹಣಿ (RTC) ವೀಕ್ಷಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ಸಹಿ ಇರುವ i-RTC (₹15) ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
    },
    fullDescription: {
      en: "Bhoomi (landrecords.karnataka.gov.in) is Karnataka Revenue Department's official digital land records portal. It provides Record of Rights, Tenancy and Crops (RTC / Pahani), Mutation Register (MR) extracts, and Phodi details for agricultural land across Karnataka. Free viewing is open to any citizen, while digitally signed i-RTC extracts (₹15 online / ₹15–₹25 at citizen kiosks) are legally valid for bank loans, crop insurance, and property verification.",
      kn: "ಭೂಮಿ (landrecords.karnataka.gov.in) ಕರ್ನಾಟಕ ಕಂದಾಯ ಇಲಾಖೆಯ ಅಧಿಕೃತ ಜಮೀನು ದಾಖಲೆಗಳ ಪೋರ್ಟಲ್ ಆಗಿದೆ. ಇದು ರಾಜ್ಯದ ಎಲ್ಲಾ ಕೃಷಿ ಭೂಮಿಗಳ ಪಹಣಿ (RTC), ಮ್ಯುಟೇಷನ್ ದಾಖಲೆ (MR) ಮತ್ತು ಖಾತಾ ವಿವರಗಳನ್ನು ನೀಡುತ್ತದೆ. ಪಹಣಿ ವೀಕ್ಷಣೆ ಸಂಪೂರ್ಣ ಉಚಿತವಾಗಿದ್ದು, ಬ್ಯಾಂಕ್ ಸಾಲ ಮತ್ತು ಕಾನೂನು ಕೆಲಸಗಳಿಗೆ ಮಾನ್ಯವಾದ ಡಿಜಿಟಲ್ ಸಹಿ ಇರುವ i-RTC ಪ್ರತಿಯನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ (₹15) ಪಡೆಯಬಹುದು.",
    },
    eligibility: [
      {
        label: {
          en: "Public Access (View & Verify)",
          kn: "ಸಾರ್ವಜನಿಕ ಪ್ರವೇಶ (ಉಚಿತ ವೀಕ್ಷಣೆ)",
        },
        description: {
          en: "Any citizen can freely view current and old-year RTC / Pahani and Mutation Register (MR) status without login.",
          kn: "ಯಾವುದೇ ನಾಗರಿಕರು ಲಾಗಿನ್ ಇಲ್ಲದೆಯೇ ಪ್ರಸಕ್ತ ಮತ್ತು ಹಳೆಯ ವರ್ಷಗಳ ಪಹಣಿ ಹಾಗೂ ಮ್ಯುಟೇಷನ್ (MR) ಸ್ಥಿತಿಯನ್ನು ಉಚಿತವಾಗಿ ನೋಡಬಹುದು.",
        },
      },
      {
        label: {
          en: "Signed i-RTC Fee & Legal Validity",
          kn: "i-RTC ಶುಲ್ಕ ಮತ್ತು ಕಾನೂನು ಮಾನ್ಯತೆ",
        },
        description: {
          en: "Digitally signed i-RTC (valid for bank crop loans, PM-KISAN, FRUITS, and registration) costs ₹15 online (nominal kiosk charges ~₹15–₹25 apply at Nadakacheri/Grama One).",
          kn: "ಡಿಜಿಟಲ್ ಸಹಿ ಹೊಂದಿರುವ i-RTC ಪ್ರತಿಗೆ ಆನ್‌ಲೈನ್ ಶುಲ್ಕ ₹15 ಆಗಿದೆ (ನಾಡಕಚೇರಿ / ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರಗಳಲ್ಲಿ ₹15–₹25 ಸೇವಾ ಶುಲ್ಕವಿರುತ್ತದೆ).",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "District, Taluk, Hobli & Village Details",
          kn: "ಜಿಲ್ಲೆ, ತಾಲ್ಲೂಕು, ಹೋಬಳಿ ಮತ್ತು ಗ್ರಾಮದ ವಿವರ",
        },
        notes: {
          en: "Exact revenue village name where the agricultural survey parcel is located.",
          kn: "ಜಮೀನು ಇರುವ ಕಂದಾಯ ಗ್ರಾಮದ ನಿಖರ ವಿವರ.",
        },
      },
      {
        name: {
          en: "Survey Number, Surnoc & Hissa Number",
          kn: "ಸರ್ವೇ ನಂಬರ್, ಸರ್ನೋಕ್ ಮತ್ತು ಹಿಸ್ಸಾ ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "Required for instant RTC search (or search by Khata / owner name at Taluk office).",
          kn: "ತಕ್ಷಣದ ಪಹಣಿ ಹುಡುಕಾಟಕ್ಕೆ ಅಗತ್ಯ (ಅಥವಾ ಮಾಲೀಕರ ಹೆಸರು/ಖಾತಾ ಸಂಖ್ಯೆ).",
        },
      },
      {
        name: {
          en: "Mobile Number & Digital Payment (Only for Signed i-RTC)",
          kn: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ಪಾವತಿ (i-RTC ಗೆ ಮಾತ್ರ)",
        },
        notes: {
          en: "UPI/Card/NetBanking for ₹15 signed i-RTC fee via Bhoomi Citizen Portal.",
          kn: "₹15 ಶುಲ್ಕ ಪಾವತಿಸಿ ಡಿಜಿಟಲ್ ಸಹಿ ಪಹಣಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Open Official Bhoomi Land Records Portal",
          kn: "ಅಧಿಕೃತ ಭೂಮಿ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ",
        },
        description: {
          en: "Visit landrecords.karnataka.gov.in and choose 'View RTC and MR' (free view) or 'i-RTC Wallet / Signed RTC' (for official signed PDF).",
          kn: "landrecords.karnataka.gov.in ಗೆ ತೆರಳಿ ಉಚಿತ ವೀಕ್ಷಣೆಗೆ 'View RTC and MR' ಅಥವಾ ಅಧಿಕೃತ ಪ್ರತಿಗೆ 'i-RTC' ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Select Revenue Hierarchy & Survey Details",
          kn: "ಗ್ರಾಮ ಮತ್ತು ಸರ್ವೇ ನಂಬರ್ ನಮೂದಿಸಿ",
        },
        description: {
          en: "Choose District, Taluk, Hobli, and Village, enter your Survey Number, Surnoc, and Hissa Number, and select the Period/Year.",
          kn: "ಜಿಲ್ಲೆ, ತಾಲ್ಲೂಕು, ಹೋಬಳಿ ಮತ್ತು ಗ್ರಾಮ ಆಯ್ಕೆಮಾಡಿ ಸರ್ವೇ ನಂಬರ್ ಹಾಗೂ ಹಿಸ್ಸಾ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Fetch Record, Verify Owner/Loan Column & Download",
          kn: "ಪಹಣಿ ವಿವರ ಪರಿಶೀಲಿಸಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        },
        description: {
          en: "Verify Owner Extent (Column 9) and Liabilities/Loans (Column 11). For an official signed copy, pay ₹15 online via i-RTC or collect a stamped copy at Nadakacheri / Grama One.",
          kn: "ಕಾಲಂ 9 (ಮಾಲೀಕರ ವಿವರ) ಮತ್ತು ಕಾಲಂ 11 (ಸಾಲ/ಋಣಭಾರ) ಪರಿಶೀಲಿಸಿ; ಅಧಿಕೃತ ಪ್ರತಿಗಾಗಿ ₹15 ಪಾವತಿಸಿ ಅಥವಾ ನಾಡಕಚೇರಿಯಲ್ಲಿ ಪಡೆಯಿರಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Always check Mutation (MR) pending status and Column 11 (Rights/Liabilities) before buying land or applying for farm loans.",
        kn: "ಜಮೀನು ಖರೀದಿ ಅಥವಾ ಕೃಷಿ ಸಾಲದ ಮುನ್ನ ಪಹಣಿಯ ಕಾಲಂ 11 (ಋಣಭಾರ) ಮತ್ತು ಮ್ಯುಟೇಷನ್ ಬಾಕಿ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
      },
      {
        en: "Free 'View RTC' printouts have an information-only watermark; use ₹15 signed i-RTC or Nadakacheri stamped RTC for banks and courts.",
        kn: "ಉಚಿತ 'View RTC' ಪ್ರತಿ ಕೇವಲ ಮಾಹಿತಿಗಾಗಿ ಮಾತ್ರ; ಬ್ಯಾಂಕ್/ಕೋರ್ಟ್ ಕೆಲಸಗಳಿಗೆ ₹15 ಶುಲ್ಕದ ಸಹಿ ಇರುವ i-RTC ಅಥವಾ ನಾಡಕಚೇರಿ ಪ್ರತಿ ಬಳಸಿ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Atalji Janasnehi Kendra (Nadakacheri), Grama One, Bapuji Seva Kendra, and Taluk Bhoomi Kiosk.",
        kn: "ಅಟಲ್‌ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರ (ನಾಡಕಚೇರಿ), ಗ್ರಾಮ ಒನ್, ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರ ಮತ್ತು ತಾಲ್ಲೂಕು ಭೂಮಿ ಕೇಂದ್ರ.",
      },
      helpline: "080-22113255 / 1902 (Bhoomi / Revenue Helpdesk)",
    },
    officialPortalUrl: "https://landrecords.karnataka.gov.in",
    officialPortalName: {
      en: "Bhoomi Karnataka (Land Records)",
      kn: "ಭೂಮಿ ಕರ್ನಾಟಕ (ಕಂದಾಯ ಭೂ ದಾಖಲೆಗಳು)",
    },
    source: {
      name: {
        en: "Revenue Department (Bhoomi Monitoring Cell), Government of Karnataka",
        kn: "ಕಂದಾಯ ಇಲಾಖೆ (ಭೂಮಿ ಉಸ್ತುವಾರಿ ಕೋಶ), ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
      },
      url: "https://landrecords.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["land", "RTC", "pahani", "i-RTC", "bhoomi", "survey number", "mutation", "MR"],
      kn: ["ಭೂಮಿ", "ಆರ್‌ಟಿಸಿ", "ಪಹಣಿ", "ಐ-ಆರ್‌ಟಿಸಿ", "ಸರ್ವೇ ನಂಬರ್", "ಮ್ಯುಟೇಷನ್"],
    },
  },
  {
    id: "4",
    slug: "sandhya-suraksha-pension",
    title: {
      en: "Sandhya Suraksha Yojana (Senior Citizen Pension)",
      kn: "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆ (ಹಿರಿಯ ನಾಗರಿಕರ ಮಾಸಾಶನ)",
    },
    category: "social-welfare",
    shortDescription: {
      en: "₹1,200/month DBT social security pension for Karnataka senior citizens aged 65+ from economically weaker unorganised sectors.",
      kn: "ಕರ್ನಾಟಕದ ಆರ್ಥಿಕವಾಗಿ ದುರ್ಬಲ ಮತ್ತು ಅಸಂಘಟಿತ ವಲಯದ 65+ ವರ್ಷದ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,200 ಮಾಸಾಶನ ಯೋಜನೆ.",
    },
    fullDescription: {
      en: "Sandhya Suraksha Yojana is administered by the Karnataka Revenue Department (Directorate of Social Security and Pensions) for senior citizens aged 65 and above from economically weaker backgrounds — including small/marginal farmers, agricultural labourers, weavers, fishermen, and urban unorganised workers. Eligible beneficiaries receive ₹1,200 per month directly via Aadhaar-linked DBT.",
      kn: "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆಯನ್ನು ಕರ್ನಾಟಕ ಕಂದಾಯ ಇಲಾಖೆಯ ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಮತ್ತು ಪಿಂಚಣಿ ನಿರ್ದೇಶನಾಲಯವು ನಡೆಸುತ್ತದೆ. ಸಣ್ಣ/ಅತಿಸಣ್ಣ ರೈತರು, ಕೃಷಿ ಕೂಲಿಕಾರರು, ನೇಕಾರರು, ಮೀನುಗಾರರು ಮತ್ತು ಅಸಂಘಟಿತ ವಲಯದ 65 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಅರ್ಹ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,200 ಪಿಂಚಣಿ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Age & Karnataka Domicile",
          kn: "ವಯೋಮಿತಿ (65+) ಮತ್ತು ನಿವಾಸ",
        },
        description: {
          en: "Applicant must be 65 years of age or older and a permanent resident of Karnataka.",
          kn: "ಅರ್ಜಿದಾರರಿಗೆ ಕನಿಷ್ಠ 65 ವರ್ಷ ತುಂಬಿರಬೇಕು ಮತ್ತು ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Income, Deposits & Target Sectors",
          kn: "ಆದಾಯ, ಠೇವಣಿ ಮಿತಿ ಮತ್ತು ವಲಯ ಅರ್ಹತೆ",
        },
        description: {
          en: "Annual combined income of applicant & spouse must be within the prescribed Revenue threshold (typically ≤₹20,000/yr or BPL/unorganised sector norm), and combined bank/FD savings must not exceed ₹10,000.",
          kn: "ಅರ್ಜಿದಾರರು ಮತ್ತು ಸಂಗಾತಿಯ ಒಟ್ಟು ಆದಾಯ ನಿಗದಿತ ಮಿತಿಯೊಳಗಿರಬೇಕು (ಬಿಪಿಎಲ್/ಅಸಂಘಟಿತ ವರ್ಗ) ಮತ್ತು ಒಟ್ಟು ಬ್ಯಾಂಕ್/ಸ್ಥಿರ ಠೇವಣಿ ₹10,000 ಮೀರಿರಬಾರದು.",
        },
      },
      {
        label: {
          en: "No Overlapping Pension",
          kn: "ಬೇರೆ ಪಿಂಚಣಿ ಪಡೆಯುತ್ತಿರಬಾರದು",
        },
        description: {
          en: "Applicant must not already be receiving another state/central social security pension (Old Age, Widow, Disability, or PF/govt service pension).",
          kn: "ಈಗಾಗಲೇ ಇಂದಿರಾಗಾಂಧಿ ವೃದ್ಧಾಪ್ಯ ವೇತನ, ವಿಧವಾ ವೇತನ, ಅಂಗವಿಕಲ ವೇತನ ಅಥವಾ ಇತರೆ ಸರ್ಕಾರಿ ಪಿಂಚಣಿ ಪಡೆಯುತ್ತಿರಬಾರದು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Aadhaar Card (Linked to Mobile & Bank)",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್ (ಮೊಬೈಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಜೋಡಣೆ)",
        },
        notes: {
          en: "Mandatory for identity verification and DBT pension transfer.",
          kn: "ಗುರುತು ಪರಿಶೀಲನೆ ಮತ್ತು DBT ಪಿಂಚಣಿ ಪಾವತಿಗೆ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Valid Age Proof (65+ Years)",
          kn: "ವಯಸ್ಸಿನ ಪುರಾವೆ (65+ ವರ್ಷ)",
        },
        notes: {
          en: "EPIC/Voter ID, Ration Card, SSLC/Birth certificate, or District Surgeon Medical Age Certificate.",
          kn: "ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ, ರೇಷನ್ ಕಾರ್ಡ್, ಶಾಲಾ ದಾಖಲೆ ಅಥವಾ ಸರ್ಕಾರಿ ವೈದ್ಯರ ವಯಸ್ಸಿನ ಪ್ರಮಾಣಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Income Certificate / BPL Ration Card & Residence Proof",
          kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ / ಬಿಪಿಎಲ್ ಕಾರ್ಡ್ ಮತ್ತು ನಿವಾಸ ದಾಖಲೆ",
        },
        notes: {
          en: "Nadakacheri Income Certificate / BPL card establishing economic eligibility.",
          kn: "ನಾಡಕಚೇರಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ಬಿಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ.",
        },
      },
      {
        name: {
          en: "Aadhaar-Seeded Bank or Post Office Passbook",
          kn: "ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ / ಅಂಚೆ ಕಚೇರಿ ಪಾಸ್‌ಬುಕ್",
        },
        notes: {
          en: "For monthly ₹1,200 DBT credit.",
          kn: "ತಿಂಗಳಿಗೆ ₹1,200 ನೇರ ಜಮೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Passport Photographs (2 Copies) & Unorganised Occupation Note",
          kn: "ಪಾಸ್‌ಪೋರ್ಟ್ ಭಾವಚಿತ್ರಗಳು ಮತ್ತು ವೃತ್ತಿ ವಿವರ",
        },
        notes: {
          en: "Self-declaration confirming occupation (farmer/weaver/labourer/etc.) and no duplicate pension.",
          kn: "ಅಸಂಘಟಿತ ವಲಯದ ವೃತ್ತಿ ಮತ್ತು ಬೇರೆ ಪಿಂಚಣಿ ಪಡೆಯದಿರುವ ಸ್ವಯಂ ಘೋಷಣೆ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Apply via Seva Sindhu or Nadakacheri / Grama One",
          kn: "ಸೇವಾ ಸಿಂಧು ಅಥವಾ ನಾಡಕಚೇರಿ / ಗ್ರಾಮ ಒನ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Access sevasindhu.karnataka.gov.in (or visit your Hobli Nadakacheri / Grama One / Bangalore One / Karnataka One center) and select Sandhya Suraksha Pension.",
          kn: "sevasindhu.karnataka.gov.in ಗೆ ತೆರಳಿ ಅಥವಾ ಹತ್ತಿರದ ನಾಡಕಚೇರಿ (AJSK) / ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Submit Age, Income & Bank Details",
          kn: "ವಯಸ್ಸು, ಆದಾಯ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Fill the application with Aadhaar, age proof, bank passbook, and BPL/income details, and save your acknowledgement / RD application number.",
          kn: "ಆಧಾರ್, ವಯಸ್ಸಿನ ದಾಖಲೆ, ಆದಾಯ ವಿವರ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ಮಾಹಿತಿ ನೀಡಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ ಪಡೆಯಿರಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Revenue Inspection, Sanction Order & Track on Nadakacheri",
          kn: "ಕಂದಾಯ ಪರಿಶೀಲನೆ, ಮಂಜೂರಾತಿ ಮತ್ತು ನಾಡಕಚೇರಿ ಟ್ರ್ಯಾಕಿಂಗ್",
        },
        description: {
          en: "Village Accountant / Revenue Inspector verifies eligibility before Tahsildar sanction. Track status using your application number on nadakacheri.karnataka.gov.in.",
          kn: "ಗ್ರಾಮ ಲೆಕ್ಕಾಧಿಕಾರಿ ಮತ್ತು ಕಂದಾಯ ನಿರೀಕ್ಷಕರ ಪರಿಶೀಲನೆಯ ನಂತರ ತಹಶೀಲ್ದಾರ್ ಮಂಜೂರಾತಿ ನೀಡುತ್ತಾರೆ; nadakacheri.karnataka.gov.in ನಲ್ಲಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Ensure the senior citizen's bank account has Aadhaar NPCI seeding active and is not dormant before applying.",
        kn: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮುನ್ನ ಹಿರಿಯ ನಾಗರಿಕರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ NPCI ಸೀಡಿಂಗ್ ಆಗಿರುವುದನ್ನು ಮತ್ತು ಖಾತೆ ಚಾಲನೆಯಲ್ಲಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      },
      {
        en: "For faster local processing, most senior citizens apply assisted at Hobli Nadakacheri (AJSK) or Grama One with original documents.",
        kn: "ಸುಲಭ ಮತ್ತು ವೇಗದ ಪ್ರಕ್ರಿಯೆಗಾಗಿ ಹತ್ತಿರದ ನಾಡಕಚೇರಿ ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರದಲ್ಲಿ ಮೂಲ ದಾಖಲೆಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Atalji Janasnehi Kendra (Nadakacheri / AJSK), Grama One, Karnataka One, Bangalore One, or Taluk Tahsildar Social Security Cell.",
        kn: "ಅಟಲ್‌ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರ (ನಾಡಕಚೇರಿ), ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ತಾಲ್ಲೂಕು ತಹಶೀಲ್ದಾರ್ ಕಚೇರಿ.",
      },
      helpline: "155245 / 080-22223821 (DSSP Pension Helpline) | 080-24410574 (Seva Sindhu)",
    },
    officialPortalUrl: "https://nadakacheri.karnataka.gov.in",
    officialPortalName: {
      en: "Nadakacheri (AJSK) / Seva Sindhu",
      kn: "ನಾಡಕಚೇರಿ (AJSK) / ಸೇವಾ ಸಿಂಧು",
    },
    source: {
      name: {
        en: "Directorate of Social Security & Pensions (Revenue Dept), Karnataka",
        kn: "ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಮತ್ತು ಪಿಂಚಣಿ ನಿರ್ದೇಶನಾಲಯ (ಕಂದಾಯ ಇಲಾಖೆ), ಕರ್ನಾಟಕ",
      },
      url: "https://dssp.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["pension", "sandhya suraksha", "senior citizen", "65+", "1200", "elderly", "nadakacheri", "social security"],
      kn: ["ಪಿಂಚಣಿ", "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ", "ಹಿರಿಯ ನಾಗರಿಕರು", "65 ವರ್ಷ", "ಮಾಸಾಶನ", "ನಾಡಕಚೇರಿ"],
    },
  },
  {
    id: "5",
    slug: "pm-kisan-samman-nidhi",
    title: {
      en: "PM-KISAN Samman Nidhi (with Karnataka FRUITS ID)",
      kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN ಮತ್ತು FRUITS ID)",
    },
    category: "agriculture",
    shortDescription: {
      en: "₹6,000/year (3 × ₹2,000 DBT instalments) for landholding farmer families — requires FRUITS ID, Land Seeding & e-KYC in Karnataka.",
      kn: "ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 (₹2,000 × 3 ಕಂತುಗಳು) ನೆರವು — ಕರ್ನಾಟಕದಲ್ಲಿ FRUITS ID ಮತ್ತು ಇ-ಕೆವೈಸಿ ಕಡ್ಡಾಯ.",
    },
    fullDescription: {
      en: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) transfers ₹6,000 annually in three equal ₹2,000 instalments to landholding farmer families across India. In Karnataka, PM-KISAN is integrated with the state's FRUITS (Farmer Registration and Unified Beneficiary Information System) database, making an active FRUITS ID (FID), Bhoomi RTC land seeding, Aadhaar e-KYC, and NPCI bank mapping mandatory for uninterrupted payments.",
      kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN) ಯೋಜನೆಯಡಿ ಅರ್ಹ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 (ತಲಾ ₹2,000 ರಂತೆ 3 ಕಂತುಗಳು) ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ. ಕರ್ನಾಟಕದಲ್ಲಿ ಇದು ರಾಜ್ಯದ FRUITS ತಂತ್ರಾಂಶದೊಂದಿಗೆ ಸಂಪರ್ಕ ಹೊಂದಿದ್ದು, ರೈತರು FRUITS ID (FID), ಭೂಮಿ RTC ಜೋಡಣೆ, ಇ-ಕೆವೈಸಿ ಮತ್ತು NPCI ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್ ಹೊಂದಿರುವುದು ಕಡ್ಡಾಯ.",
    },
    eligibility: [
      {
        label: {
          en: "Cultivable Land Ownership (Bhoomi RTC)",
          kn: "ಕೃಷಿ ಭೂಮಿ ಮಾಲೀಕತ್ವ (ಭೂಮಿ RTC)",
        },
        description: {
          en: "Landholding farmer family (husband, wife, minor children) with cultivable agricultural land recorded under their name in Karnataka Bhoomi RTC.",
          kn: "ರೈತ ಕುಟುಂಬದ ಸದಸ್ಯರ ಹೆಸರಿನಲ್ಲಿ ಕರ್ನಾಟಕದ ಭೂಮಿ RTC ದಾಖಲೆಯಲ್ಲಿ ಕೃಷಿ ಭೂಮಿ ನೋಂದಣಿಯಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "FRUITS ID, e-KYC & NPCI Mapping",
          kn: "FRUITS ID, ಇ-ಕೆವೈಸಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್",
        },
        description: {
          en: "Must possess a Karnataka FRUITS ID (FID) linked to RTC survey numbers, complete PM-KISAN e-KYC, and hold an NPCI Aadhaar-seeded bank account.",
          kn: "RTC ಸರ್ವೇ ನಂಬರ್‌ಗೆ ಲಿಂಕ್ ಆದ FRUITS ID (FID), PM-KISAN ಇ-ಕೆವೈಸಿ ಮತ್ತು NPCI ಆಧಾರ್ ಜೋಡಣೆ ಬ್ಯಾಂಕ್ ಖಾತೆ ಇರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Statutory Exclusion Categories",
          kn: "ಅನರ್ಹ ವರ್ಗಗಳು",
        },
        description: {
          en: "Institutional landholders, current/former constitutional & ministerial post holders, serving/retired govt employees (excluding Group D/MTS), pensioners drawing ≥₹10,000/month, income-tax payers, and registered professionals (doctors, engineers, lawyers, CAs) are excluded.",
          kn: "ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು, ಸರ್ಕಾರಿ ನೌಕರರು (ಗ್ರೂಪ್-ಡಿ ಹೊರತುಪಡಿಸಿ), ₹10,000+ ಪಿಂಚಣಿದಾರರು, ವೃತ್ತಿಪರರು (ವೈದ್ಯರು, ವಕೀಲರು, ಇಂಜಿನಿಯರ್‌ಗಳು) ಮತ್ತು ಸಾಂಸ್ಥಿಕ ಭೂಮಾಲೀಕರು ಅರ್ಹರಲ್ಲ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Karnataka FRUITS ID (FID Number)",
          kn: "ಕರ್ನಾಟಕ FRUITS ಗುರುತಿನ ಸಂಖ್ಯೆ (FID)",
        },
        notes: {
          en: "Generated at fruits.karnataka.gov.in or Raitha Samparka Kendra linking all land parcels.",
          kn: "fruits.karnataka.gov.in ಅಥವಾ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದಲ್ಲಿ ಸೃಜಿಸಿದ ರೈತ ಐಡಿ.",
        },
      },
      {
        name: {
          en: "Aadhaar Card & Aadhaar-Linked Mobile Number",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಆಧಾರ್ ಜೋಡಣೆ ಮೊಬೈಲ್",
        },
        notes: {
          en: "Mandatory for OTP / biometric e-KYC on pmkisan.gov.in and FRUITS.",
          kn: "ಇ-ಕೆವೈಸಿ ಮತ್ತು OTP ದೃಢೀಕರಣಕ್ಕಾಗಿ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Bhoomi RTC (Pahani) & Mutation Details",
          kn: "ಭೂಮಿ ಆರ್‌ಟಿಸಿ (ಪಹಣಿ) ದಾಖಲೆಗಳು",
        },
        notes: {
          en: "Confirming farmer's name and survey/hissa numbers in Karnataka land records.",
          kn: "ಕೃಷಿ ಜಮೀನಿನ ಸರ್ವೇ ಮತ್ತು ಮಾಲೀಕತ್ವ ದೃಢೀಕರಣಕ್ಕಾಗಿ.",
        },
      },
      {
        name: {
          en: "NPCI / Aadhaar-Seeded Bank Passbook",
          kn: "NPCI / ಆಧಾರ್ ಜೋಡಣೆ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್",
        },
        notes: {
          en: "Payments are sent strictly via Aadhaar Payment Bridge (APB) to the NPCI-mapped account.",
          kn: "₹2,000 ಕಂತುಗಳು ನೇರವಾಗಿ NPCI ಆಧಾರ್-ಮ್ಯಾಪ್ ಆದ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತವೆ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Create & Verify Karnataka FRUITS ID (FID)",
          kn: "ಕರ್ನಾಟಕ FRUITS ID (FID) ರಚಿಸಿ ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "Register on fruits.karnataka.gov.in (or visit Raitha Samparka Kendra) using Aadhaar and Bhoomi RTC survey numbers so all agricultural parcels are mapped to one FID.",
          kn: "fruits.karnataka.gov.in (ಅಥವಾ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ) ಮೂಲಕ ಆಧಾರ್ ಮತ್ತು ಭೂಮಿ RTC ಬಳಸಿ FRUITS ID ಸೃಜಿಸಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Register on PM-KISAN & Complete Mandatory e-KYC",
          kn: "PM-KISAN ನೋಂದಣಿ ಮತ್ತು ಕಡ್ಡಾಯ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ",
        },
        description: {
          en: "On pmkisan.gov.in, use 'New Farmer Registration' (if new) and complete 'e-KYC' via Aadhaar OTP, PM-KISAN Face-Auth app, or CSC/Grama One biometrics.",
          kn: "pmkisan.gov.in ನಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿ ಆಧಾರ್ OTP, Face-Auth ಆ್ಯಪ್ ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಮೂಲಕ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Verify 'Know Your Status' (Land Seeding, e-KYC & Bank)",
          kn: "ಲ್ಯಾಂಡ್ ಸೀಡಿಂಗ್, ಇ-ಕೆವೈಸಿ ಮತ್ತು ಪಾವತಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "Check 'Know Your Status' on pmkisan.gov.in — confirm all three show 'YES': Land Seeding, e-KYC Status, and Aadhaar Bank Account Seeding.",
          kn: "pmkisan.gov.in ನಲ್ಲಿ 'Know Your Status' ಪರಿಶೀಲಿಸಿ ಲ್ಯಾಂಡ್ ಸೀಡಿಂಗ್, ಇ-ಕೆವೈಸಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್ ಮೂರಕ್ಕೂ 'YES' ಇರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Only ONE member per farmer family (husband, wife, minor children) can receive PM-KISAN benefits; duplicate family claims are recovered.",
        kn: "ಒಂದು ರೈತ ಕುಟುಂಬದಲ್ಲಿ (ಪತಿ, ಪತ್ನಿ, ಅಪ್ರಾಪ್ತ ಮಕ್ಕಳು) ಒಬ್ಬರಿಗೆ ಮಾತ್ರ PM-KISAN ಸೌಲಭ್ಯ ದೊರೆಯುತ್ತದೆ.",
      },
      {
        en: "If 'Land Seeding' shows NO on pmkisan.gov.in, update your RTC survey numbers in your Karnataka FRUITS ID at the nearest Raitha Samparka Kendra.",
        kn: "'Land Seeding: NO' ಎಂದು ತೋರಿಸಿದರೆ ಹತ್ತಿರದ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದಲ್ಲಿ FRUITS ID ಗೆ ನಿಮ್ಮ ಪಹಣಿ ಸರ್ವೇ ನಂಬರ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿಸಿ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Raitha Samparka Kendra (RSK), Grama One, Common Service Centres (CSC), and Taluk Agriculture / Tahsildar Office.",
        kn: "ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK), ಗ್ರಾಮ ಒನ್, ಸಾಮಾನ್ಯ ಸೇವಾ ಕೇಂದ್ರ (CSC) ಮತ್ತು ತಾಲ್ಲೂಕು ಕೃಷಿ/ತಹಶೀಲ್ದಾರ್ ಕಚೇರಿ.",
      },
      helpline: "155261 / 011-24300606 (PM-KISAN) | 1800-425-3553 (Karnataka Krishi Helpline)",
    },
    officialPortalUrl: "https://pmkisan.gov.in",
    officialPortalName: {
      en: "PM-KISAN Official Portal / FRUITS",
      kn: "PM-KISAN ಅಧಿಕೃತ ಪೋರ್ಟಲ್ / FRUITS",
    },
    source: {
      name: {
        en: "Ministry of Agriculture & Karnataka Agriculture Dept (FRUITS)",
        kn: "ಭಾರತ ಸರ್ಕಾರ ಕೃಷಿ ಸಚಿವಾಲಯ ಮತ್ತು ಕರ್ನಾಟಕ ಕೃಷಿ ಇಲಾಖೆ (FRUITS)",
      },
      url: "https://fruits.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["PM-KISAN", "FRUITS ID", "farmer", "e-KYC", "land seeding", "6000", "agriculture"],
      kn: ["ಪಿಎಂ-ಕಿಸಾನ್", "FRUITS ID", "ರೈತ", "ಇ-ಕೆವೈಸಿ", "ಕೃಷಿ", "ಸಹಾಯಧನ"],
    },
  },
  {
    id: "6",
    slug: "ayushman-bharat-pmjay",
    title: {
      en: "Ayushman Bharat — Arogya Karnataka (AB-ArK / PM-JAY)",
      kn: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ — ಆರೋಗ್ಯ ಕರ್ನಾಟಕ (AB-ArK / PM-JAY)",
    },
    category: "health",
    shortDescription: {
      en: "Up to ₹5 lakh/year cashless hospitalisation for BPL/AAY families (and subsidized co-pay treatment for APL) via SAST empanelled hospitals.",
      kn: "ಬಿಪಿಎಲ್/ಅಂತ್ಯೋದಯ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ನಗದುರಹಿತ ಚಿಕಿತ್ಸೆ (ಹಾಗೂ ಎಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ಸಹ-ಪಾವತಿ ರಿಯಾಯಿತಿ ಚಿಕಿತ್ಸೆ).",
    },
    fullDescription: {
      en: "In Karnataka, the central Ayushman Bharat PM-JAY scheme is merged with Karnataka's Arogya Karnataka into AB-ArK, implemented by the Suvarna Arogya Suraksha Trust (SAST). Eligible BPL and Antyodaya (AAY) households receive up to ₹5 lakh per family per year in 100% cashless secondary and tertiary care at empanelled hospitals, while APL households receive subsidized co-pay coverage.",
      kn: "ಕರ್ನಾಟಕದಲ್ಲಿ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಆಯುಷ್ಮಾನ್ ಭಾರತ್ (PM-JAY) ಮತ್ತು ರಾಜ್ಯದ ಆರೋಗ್ಯ ಕರ್ನಾಟಕ ಯೋಜನೆಯನ್ನು ವಿಲೀನಗೊಳಿಸಿ 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ - ಆರೋಗ್ಯ ಕರ್ನಾಟಕ (AB-ArK)' ಎಂದು ಸುವರ್ಣ ಆರೋಗ್ಯ ಸುರಕ್ಷಾ ಟ್ರಸ್ಟ್ (SAST) ಮೂಲಕ ಅನುಷ್ಠಾನಗೊಳಿಸಲಾಗಿದೆ. ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ಸಂಪೂರ್ಣ ನಗದುರಹಿತ ಮತ್ತು ಎಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ಸಹ-ಪಾವತಿ ದರದಲ್ಲಿ ಚಿಕಿತ್ಸೆ ಲಭ್ಯವಿದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "BPL / AAY & SECC Families (100% Cashless)",
          kn: "ಬಿಪಿಎಲ್ / ಅಂತ್ಯೋದಯ ಕುಟುಂಬಗಳು (ಶೇ. 100 ಉಚಿತ)",
        },
        description: {
          en: "Karnataka residents holding valid BPL / AAY Ration Cards or listed in SECC-2011 (plus senior citizens aged 70+ under AB-PMJAY expansion) receive up to ₹5,00,000/family/year cashless care with no cap on family size.",
          kn: "ಕರ್ನಾಟಕದ ಬಿಪಿಎಲ್/AAY ಪಡಿತರ ಚೀಟಿ ಅಥವಾ SECC ಪಟ್ಟಿಯಲ್ಲಿರುವ ಕುಟುಂಬಗಳಿಗೆ (ಹಾಗೂ 70+ ಹಿರಿಯ ನಾಗರಿಕರ ಕವರ್) ಕುಟುಂಬ ಗಾತ್ರ ಮಿತಿಯಿಲ್ಲದೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ಚಿಕಿತ್ಸೆ.",
        },
      },
      {
        label: {
          en: "APL Families (Subsidized Co-Pay)",
          kn: "ಎಪಿಎಲ್ ಕುಟುಂಬಗಳು (ಸಹ-ಪಾವತಿ ರಿಯಾಯಿತಿ)",
        },
        description: {
          en: "APL ration card holders and residents without BPL are also covered in Karnataka under co-payment terms (30% government subsidy of package cost, up to annual limit) upon referral per SAST rules.",
          kn: "ಎಪಿಎಲ್ ಕಾರ್ಡ್ ಹೊಂದಿರುವ ನಾಗರಿಕರಿಗೂ SAST ನಿಯಮಗಳ ಪ್ರಕಾರ ಪ್ಯಾಕೇಜ್ ವೆಚ್ಚದ ಶೇ. 30ರಷ್ಟು ಸರ್ಕಾರಿ ನೆರವು (ಸಹ-ಪಾವತಿ ಮಾದರಿ) ಲಭ್ಯವಿದೆ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Aadhaar Card (for Biometric / OTP e-KYC)",
          kn: "ಆಧಾರ್ ಕಾರ್ಡ್ (ಇ-ಕೆವೈಸಿಗಾಗಿ)",
        },
        notes: {
          en: "Required for each family member generating an AB-ArK / Ayushman health card.",
          kn: "ಕುಟುಂಬದ ಪ್ರತಿ ಸದಸ್ಯರ ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ಪಡೆಯಲು ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Karnataka Ration Card (BPL / AAY / APL)",
          kn: "ಕರ್ನಾಟಕ ಪಡಿತರ ಚೀಟಿ (BPL / AAY / APL)",
        },
        notes: {
          en: "Verified against Karnataka Ahara food database to determine cashless vs APL co-pay category.",
          kn: "ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್ ವರ್ಗ ದೃಢೀಕರಿಸಲು ಪ್ರಮುಖ ದಾಖಲೆ.",
        },
      },
      {
        name: {
          en: "Aadhaar-Linked Mobile Number",
          kn: "ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "Used for online card verification and download on setu.pmjay.gov.in or Ayushman App.",
          kn: "ಆನ್‌ಲೈನ್ OTP ಪರಿಶೀಲನೆ ಮತ್ತು ಕಾರ್ಡ್ ಡೌನ್‌ಲೋಡ್‌ಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Govt Hospital Referral Slip (for Specified Tertiary Care)",
          kn: "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯ ರೆಫರಲ್ ಪತ್ರ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)",
        },
        notes: {
          en: "Required for non-emergency elective tertiary procedures at private empanelled hospitals per SAST guidelines.",
          kn: "ತುರ್ತು ಅಲ್ಲದ ಚಿಕಿತ್ಸೆಗಳಿಗೆ ಖಾಸಗಿ ಆಸ್ಪತ್ರೆ ದಾಖಲಾತಿಗಾಗಿ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯ ಶಿಫಾರಸು.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Verify Eligibility & Empanelled Hospitals",
          kn: "ಅರ್ಹತೆ ಮತ್ತು ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "Visit arogya.karnataka.gov.in (SAST) to view empanelled hospitals/packages, or check family card status on setu.pmjay.gov.in / Ayushman App.",
          kn: "arogya.karnataka.gov.in ನಲ್ಲಿ ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳನ್ನು ನೋಡಿ ಮತ್ತು setu.pmjay.gov.in ಅಥವಾ ಆಯುಷ್ಮಾನ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಕಾರ್ಡ್ ಪರಿಶೀಲಿಸಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Generate AB-ArK Card via e-KYC",
          kn: "ಇ-ಕೆವೈಸಿ ಮೂಲಕ AB-ArK ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ",
        },
        description: {
          en: "Complete Aadhaar OTP/biometric e-KYC online via Ayushman App / setu.pmjay.gov.in, or get your laminated AB-ArK card at Karnataka One, Bangalore One, Grama One, or Govt Hospital Arogya Mitra kiosks.",
          kn: "ಬೆಂಗಳೂರು ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯ 'ಆರೋಗ್ಯ ಮಿತ್ರ' ಕೌಂಟರ್‌ನಲ್ಲಿ ಆಧಾರ್ ಮತ್ತು ರೇಷನ್ ಕಾರ್ಡ್ ನೀಡಿ ಇ-ಕಾರ್ಡ್ ಪಡೆಯಿರಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Present Card at Arogya Mitra Desk During Hospitalisation",
          kn: "ಆಸ್ಪತ್ರೆಗೆ ದಾಖಲಾದಾಗ ಆರೋಗ್ಯ ಮಿತ್ರ ಕೇಂದ್ರದಲ್ಲಿ ಕಾರ್ಡ್ ತೋರಿಸಿ",
        },
        description: {
          en: "Present your AB-ArK card and Aadhaar at the hospital's Arogya Mitra helpdesk at admission for pre-authorization and cashless treatment.",
          kn: "ಆಸ್ಪತ್ರೆಗೆ ದಾಖಲಾದ ತಕ್ಷಣ ಆರೋಗ್ಯ ಮಿತ್ರ ಡೆಸ್ಕ್‌ನಲ್ಲಿ ಕಾರ್ಡ್ ನೀಡಿ ನಗದುರಹಿತ ಚಿಕಿತ್ಸೆ ಅನುಮೋದನೆ ಪಡೆಯಿರಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Every individual family member should complete their own Aadhaar e-KYC to get their personal AB-ArK digital card under the family Ration Card.",
        kn: "ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿರುವ ಕುಟುಂಬದ ಪ್ರತಿಯೊಬ್ಬ ಸದಸ್ಯರೂ ಪ್ರತ್ಯೇಕ ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಮಾಡಿಸಿ ತಮ್ಮದೇ ಕಾರ್ಡ್ ಪಡೆಯಬೇಕು.",
      },
      {
        en: "Emergency care at private empanelled hospitals does not require a prior govt hospital referral, whereas planned secondary/tertiary care follows SAST referral norms.",
        kn: "ತುರ್ತು ಚಿಕಿತ್ಸೆಗೆ ನೇರವಾಗಿ ನೋಂದಾಯಿತ ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಬಹುದು; ಸಾಮಾನ್ಯ ಚಿಕಿತ್ಸೆಗೆ SAST ರೆಫರಲ್ ನಿಯಮಗಳು ಅನ್ವಯಿಸುತ್ತವೆ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Arogya Mitra Desks at Govt & Empanelled Hospitals, Karnataka One, Bangalore One, Grama One, and Bapuji Seva Kendra.",
        kn: "ಸರ್ಕಾರಿ ಮತ್ತು ನೋಂದಾಯಿತ ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗಳ 'ಆರೋಗ್ಯ ಮಿತ್ರ' ಡೆಸ್ಕ್, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್, ಗ್ರಾಮ ಒನ್.",
      },
      helpline: "1800-425-8330 / 104 (SAST / Arogya Karnataka) | 14555 (PM-JAY National)",
    },
    officialPortalUrl: "https://arogya.karnataka.gov.in",
    officialPortalName: {
      en: "SAST Arogya Karnataka / PM-JAY",
      kn: "ಸುವರ್ಣ ಆರೋಗ್ಯ ಸುರಕ್ಷಾ ಟ್ರಸ್ಟ್ (AB-ArK)",
    },
    source: {
      name: {
        en: "Suvarna Arogya Suraksha Trust (SAST), Dept of Health & Family Welfare, Karnataka",
        kn: "ಸುವರ್ಣ ಆರೋಗ್ಯ ಸುರಕ್ಷಾ ಟ್ರಸ್ಟ್ (SAST), ಆರೋಗ್ಯ ಇಲಾಖೆ, ಕರ್ನಾಟಕ",
      },
      url: "https://arogya.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["health", "insurance", "Ayushman Bharat", "Arogya Karnataka", "AB-ArK", "PM-JAY", "SAST", "5 lakh"],
      kn: ["ಆರೋಗ್ಯ ಕರ್ನಾಟಕ", "ಆಯುಷ್ಮಾನ್ ಭಾರತ್", "ಆರೋಗ್ಯ ವಿಮೆ", "SAST", "ಆಸ್ಪತ್ರೆ", "5 ಲಕ್ಷ"],
    },
  },
  {
    id: "7",
    slug: "pre-matric-scholarship-sc-st",
    title: {
      en: "Pre-Matric Scholarship (Class 1–10) — SSP Karnataka",
      kn: "ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನ (1–10ನೇ ತರಗತಿ) — SSP ಕರ್ನಾಟಕ",
    },
    category: "education",
    shortDescription: {
      en: "Annual DBT scholarship on Karnataka SSP for Class 1–10 students (SC, ST, OBC & Minorities) covering maintenance allowance and fees.",
      kn: "1 ರಿಂದ 10ನೇ ತರಗತಿಯಲ್ಲಿ ಓದುತ್ತಿರುವ SC, ST, OBC ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕರ್ನಾಟಕ SSP ಮೂಲಕ ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
    },
    fullDescription: {
      en: "The Karnataka Pre-Matric Scholarship (processed through the unified State Scholarship Portal — SSP) provides annual financial assistance directly to bank accounts of Class 1 to 10 students belonging to SC, ST, Backward Classes (Cat-1, 2A, 3A, 3B), Minorities, and children of families engaged in unclean occupations. Verification is linked digitally with School SATS ID, Nadakacheri RD numbers, and Kutumba Family ID.",
      kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ತಂತ್ರಾಂಶ (SSP) ಮೂಲಕ ನೀಡಲಾಗುವ ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನವು 1 ರಿಂದ 10ನೇ ತರಗತಿಯ SC, ST, ಹಿಂದುಳಿದ ವರ್ಗಗಳು (ಪ್ರವರ್ಗ-1, 2A, 3A, 3B) ಹಾಗೂ ಅಲ್ಪಸಂಖ್ಯಾತ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶೈಕ್ಷಣಿಕ ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಮತ್ತು ಪ್ರೋತ್ಸಾಹಧನವನ್ನು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ (DBT) ಜಮೆ ಮಾಡುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Domicile & Class Level",
          kn: "ನಿವಾಸ ಮತ್ತು ತರಗತಿ ಅರ್ಹತೆ",
        },
        description: {
          en: "Must be a permanent resident of Karnataka enrolled as a regular student in Class 1 to Class 10 in a government, aided, or recognised school with an active SATS ID.",
          kn: "ಕರ್ನಾಟಕದ ಖಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು ಮತ್ತು ಸರ್ಕಾರಿ, ಅನುದಾನಿತ ಅಥವಾ ಮಾನ್ಯತೆ ಪಡೆದ ಶಾಲೆಯಲ್ಲಿ 1 ರಿಂದ 10ನೇ ತರಗತಿಯಲ್ಲಿ SATS ID ಯೊಂದಿಗೆ ಕಲಿಯುತ್ತಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Category Eligibility",
          kn: "ಪ್ರವರ್ಗ ಅರ್ಹತೆ",
        },
        description: {
          en: "Open to Scheduled Castes (SC), Scheduled Tribes (ST), Other Backward Classes (Category 1, 2A, 3A, 3B), and notified Minorities (Muslim, Christian, Jain, Buddhist, Sikh, Parsi).",
          kn: "ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC), ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST), ಹಿಂದುಳಿದ ವರ್ಗಗಳು (ಪ್ರವರ್ಗ 1, 2A, 3A, 3B) ಹಾಗೂ ಅಧಿಸೂಚಿತ ಅಲ್ಪಸಂಖ್ಯಾತ ವಿದ್ಯಾರ್ಥಿಗಳು ಅರ್ಹರಾಗಿರುತ್ತಾರೆ.",
        },
      },
      {
        label: {
          en: "Annual Family Income Limits",
          kn: "ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ",
        },
        description: {
          en: "SC/ST: Up to ₹2,50,000 per annum (depending on scheme component). OBC Category-1: Up to ₹2,50,000; Category-2A, 3A, 3B & Minorities: Up to ₹1,00,000 per annum.",
          kn: "SC/ST: ವಾರ್ಷಿಕ ₹2.50 ಲಕ್ಷದವರೆಗೆ; OBC ಪ್ರವರ್ಗ-1: ₹2.50 ಲಕ್ಷದವರೆಗೆ; ಪ್ರವರ್ಗ 2A, 3A, 3B ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತರು: ವಾರ್ಷಿಕ ₹1.00 ಲಕ್ಷದವರೆಗೆ.",
        },
      },
      {
        label: {
          en: "Attendance & DBT Bank Account",
          kn: "ಹಾಜರಾತಿ ಮತ್ತು ಆಧಾರ್ ಜೋಡಣೆ ಖಾತೆ",
        },
        description: {
          en: "Student must have satisfactory attendance and passing marks in the previous class, plus an active Aadhaar-seeded (NPCI-mapped) bank account in student or joint parent name.",
          kn: "ಹಿಂದಿನ ತರಗತಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣರಾಗಿರಬೇಕು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಜಮೆಯಾಗಲು ಆಧಾರ್ ಹಾಗೂ NPCI ಜೋಡಣೆಯಾದ ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆ ಹೊಂದಿರಬೇಕು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Student & Parent Aadhaar Cards",
          kn: "ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಪೋಷಕರ ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "Mandatory for SSP account creation, e-KYC photo verification, and mobile OTP.",
          kn: "SSP ಖಾತೆ ರಚನೆ, ಇ-ಕೆವೈಸಿ ಭಾವಚಿತ್ರ ದೃಢೀಕರಣ ಮತ್ತು OTP ಗಾಗಿ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Student SATS ID",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ SATS ಗುರುತಿನ ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "Issued by the student's school under Karnataka School Education SATS portal.",
          kn: "ಶಾಲೆಯ ಮುಖ್ಯೋಪಾಧ್ಯಾಯರಿಂದ ಪಡೆಯುವ 9-ಅಂಕಿಯ SATS ಸಂಖ್ಯೆ.",
        },
      },
      {
        name: {
          en: "Caste Certificate (RD Number)",
          kn: "ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Digital RD number issued by Karnataka Revenue Department (Nadakacheri).",
          kn: "ನಾಡಕಚೇರಿ / ಕಂದಾಯ ಇಲಾಖೆಯಿಂದ ನೀಡಲಾದ ಮಾನ್ಯ RD ಸಂಖ್ಯೆ ಸಹಿತ ಪ್ರಮಾಣಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Income Certificate (RD Number)",
          kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Valid income certificate with RD number matching department ceiling.",
          kn: "ಇಲಾಖಾ ಮಿತಿಯೊಳಗಿರುವ ಮಾನ್ಯ RD ಸಂಖ್ಯೆ ಸಹಿತ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Kutumba Family ID",
          kn: "ಕುಟುಂಬ ತಂತ್ರಾಂಶದ ಗುರುತಿನ ಸಂಖ್ಯೆ (Kutumba ID)",
        },
        notes: {
          en: "Used on SSP to auto-fetch verified resident family members and caste/income data.",
          kn: "SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕುಟುಂಬ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ವಿವರಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪಡೆಯಲು.",
        },
      },
      {
        name: {
          en: "Previous Year Marks Card & Fee Receipt",
          kn: "ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಶುಲ್ಕ ರಸೀದಿ",
        },
        notes: {
          en: "Promotion proof / marks card from previous class and current school admission details.",
          kn: "ಹಿಂದಿನ ತರಗತಿ ಉತ್ತೀರ್ಣ ದಾಖಲೆ ಮತ್ತು ಪ್ರಸ್ತುತ ಶಾಲಾ ದಾಖಲಾತಿ ವಿವರ.",
        },
      },
      {
        name: {
          en: "Aadhaar-Seeded (NPCI Mapped) Bank Passbook",
          kn: "ಆಧಾರ್ ಮತ್ತು NPCI ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್",
        },
        notes: {
          en: "Student account or joint account with mother/father enabled for DBT transfers.",
          kn: "DBT ಮೂಲಕ ಹಣ ಜಮೆಯಾಗಲು ಸಕ್ರಿಯ NPCI ಮ್ಯಾಪಿಂಗ್ ಇರುವ ಖಾತೆ.",
        },
      },
      {
        name: {
          en: "UDID Card (Only for Differently-Abled Students)",
          kn: "ಅಂಗವಿಕಲರ UDID ಕಾರ್ಡ್ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)",
        },
        notes: {
          en: "Required if claiming additional disability allowance.",
          kn: "ವಿಶೇಷ ಚೇತನ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಹೆಚ್ಚುವರಿ ಭತ್ಯೆ ಪಡೆಯಲು.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Verify SATS ID & RD Numbers First",
          kn: "ಮೊದಲು SATS ID ಮತ್ತು RD ಸಂಖ್ಯೆಗಳನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ",
        },
        description: {
          en: "Confirm with your school that your child's SATS profile, Aadhaar, and Kutumba details match, and keep valid Caste & Income RD numbers ready.",
          kn: "ಶಾಲೆಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಯ SATS ವಿವರಗಳು ಮತ್ತು ಆಧಾರ್ ಸರಿಯಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ ಹಾಗೂ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರದ RD ಸಂಖ್ಯೆ ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Create SSP Pre-Matric Student Account",
          kn: "SSP ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿ ಖಾತೆ ರಚಿಸಿ",
        },
        description: {
          en: "Visit ssp.karnataka.gov.in, select Pre-Matric Scholarship, create a Student ID using the student's Aadhaar number, and complete parent/student e-KYC OTP verification.",
          kn: "ssp.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ, ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನ ಆಯ್ಕೆಮಾಡಿ, ಆಧಾರ್ ಬಳಸಿ ಖಾತೆ ತೆರೆದು OTP ಮೂಲಕ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Enter Kutumba, RD Numbers & SATS Details",
          kn: "ಕುಟುಂಬ, RD ಸಂಖ್ಯೆ ಮತ್ತು SATS ವಿವರ ನಮೂದಿಸಿ",
        },
        description: {
          en: "Log in with your SSP Student ID and password, fetch school details via SATS ID, and enter Caste/Income RD numbers and hostel status (day scholar or hosteller).",
          kn: "SSP ಲಾಗಿನ್ ಆಗಿ SATS ಸಂಖ್ಯೆಯ ಮೂಲಕ ಶಾಲಾ ವಿವರಗಳನ್ನು ಪಡೆದು ಜಾತಿ/ಆದಾಯ RD ಸಂಖ್ಯೆ ಹಾಗೂ ಹಾಸ್ಟೆಲ್ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Preview, Submit & Inform School Nodal Officer",
          kn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಶಾಲೆಯ ಅನುಮೋದನೆ ಪಡೆಯಿರಿ",
        },
        description: {
          en: "Submit the application online, download the acknowledgement slip, and verify on SSP that the school Headmaster/Taluk Welfare Officer has pushed your form for DBT.",
          kn: "ಅರ್ಜಿಯನ್ನು ಅಂತಿಮವಾಗಿ ಸಲ್ಲಿಸಿ ಸ್ವೀಕೃತಿ ಪತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ, ಶಾಲಾ ಮುಖ್ಯೋಪಾಧ್ಯಾಯರಿಂದ ಆನ್‌ಲೈನ್ ಅನುಮೋದನೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Student's name on Aadhaar, SATS school record, Caste/Income certificate, and Bank Passbook must match accurately.",
        kn: "ಆಧಾರ್, ಶಾಲೆಯ SATS ದಾಖಲೆ, ಜಾತಿ/ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು ಒಂದೇ ರೀತಿ ಇರಬೇಕು.",
      },
      {
        en: "Minority/SC/ST applicants in eligible schemes should check whether NSP OTR registration is additionally notified for their class.",
        kn: "ಅನ್ವಯವಾಗುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪ್ರಸಕ್ತ ಸಾಲಿನ ಅಧಿಸೂಚನೆಯಂತೆ NSP OTR ನೋಂದಣಿ ಅಗತ್ಯವಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "School Nodal Teacher, Bapuji Seva Kendra, Grama One, Karnataka One, or Taluk Social Welfare / BCWD Office.",
        kn: "ಶಾಲೆಯ ನೋಡಲ್ ಶಿಕ್ಷಕರು, ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರ, ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್ ಅಥವಾ ತಾಲ್ಲೂಕು ಕಲ್ಯಾಣ ಇಲಾಖೆ ಕಚೇರಿ.",
      },
      helpline: "1902 (SSP Helpdesk) | SWD: 080-22634300 | BCWD: 8050770004 | Minorities: 080-22535907",
    },
    officialPortalUrl: "https://ssp.karnataka.gov.in",
    officialPortalName: {
      en: "State Scholarship Portal (SSP) Karnataka",
      kn: "ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ತಂತ್ರಾಂಶ (SSP) ಕರ್ನಾಟಕ",
    },
    source: {
      name: {
        en: "Karnataka Social Welfare, Tribal Welfare, BCWD & Minorities Welfare Departments",
        kn: "ಸಮಾಜ ಕಲ್ಯಾಣ, ಪರಿಶಿಷ್ಟ ಪಂಗಡ, ಹಿಂದುಳಿದ ವರ್ಗ ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ ಇಲಾಖೆಗಳು",
      },
      url: "https://ssp.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["scholarship", "pre-matric", "SSP", "SC", "ST", "OBC", "minorities", "school", "SATS", "DBT"],
      kn: ["ವಿದ್ಯಾರ್ಥಿವೇತನ", "ಮೆಟ್ರಿಕ್ ಪೂರ್ವ", "ಎಸ್‌ಎಸ್‌ಪಿ", "ಎಸ್‍ಸಿ", "ಎಸ್‍ಟಿ", "ಹಿಂದುಳಿದ ವರ್ಗ", "ಶಾಲೆ", "ಸ್ಕಾಲರ್‌ಶಿಪ್"],
    },
  },
  {
    id: "8",
    slug: "trade-licence-bbmp",
    title: {
      en: "Trade Licence (BBMP / Greater Bengaluru Authority)",
      kn: "ವ್ಯಾಪಾರ ಪರವಾನಗಿ (BBMP / ಗ್ರೇಟರ್ ಬೆಂಗಳೂರು ಪ್ರಾಧಿಕಾರ)",
    },
    category: "business",
    shortDescription: {
      en: "Online commercial Trade Licence (1–5 years validity) for shops, restaurants & establishments in Bengaluru via BBMP / GBA.",
      kn: "ಬೆಂಗಳೂರಿನ ಅಂಗಡಿಗಳು, ಹೋಟೆಲ್‌ಗಳು ಮತ್ತು ವಾಣಿಜ್ಯ ಸಂಸ್ಥೆಗಳಿಗೆ ಆನ್‌ಲೈನ್ ಟ್ರೇಡ್ ಲೈಸೆನ್ಸ್ (1–5 ವರ್ಷಗಳ ಮಾನ್ಯತೆ).",
    },
    fullDescription: {
      en: "Operating any commercial, retail, hospitality, or industrial establishment within Bengaluru civic limits requires a mandatory municipal Trade Licence issued through the BBMP / Greater Bengaluru Authority (GBA) digital trade portal. Businesses can now apply or renew online for 1 to 5 financial years, with fees calculated automatically by business category and carpet area.",
      kn: "ಬೆಂಗಳೂರು ನಗರ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾವುದೇ ಅಂಗಡಿ, ರೆಸ್ಟೋರೆಂಟ್, ಕಚೇರಿ ಅಥವಾ ವಾಣಿಜ್ಯ ಸಂಸ್ಥೆಯನ್ನು ನಡೆಸಲು BBMP / ಗ್ರೇಟರ್ ಬೆಂಗಳೂರು ಪ್ರಾಧಿಕಾರದ (GBA) ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ವ್ಯಾಪಾರ ಪರವಾನಗಿ (Trade Licence) ಪಡೆಯುವುದು ಕಡ್ಡಾಯ. ವ್ಯಾಪಾರದ ಪ್ರಕಾರ ಮತ್ತು ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಶುಲ್ಕ ಪಾವತಿಸಿ 1 ರಿಂದ 5 ಆರ್ಥಿಕ ವರ್ಷಗಳವರೆಗೆ ಪರವಾನಗಿ ಪಡೆಯಬಹುದು.",
    },
    eligibility: [
      {
        label: {
          en: "Jurisdiction & Zoning Compliance",
          kn: "ವ್ಯಾಪ್ತಿ ಮತ್ತು ವಾಣಿಜ್ಯ ವಲಯ ನಿಯಮ",
        },
        description: {
          en: "Commercial premises must lie within BBMP / Greater Bengaluru Authority limits and comply with local commercial zoning and clear municipal property tax status.",
          kn: "ವ್ಯಾಪಾರ ಸ್ಥಳವು BBMP / GBA ನಗರ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರಬೇಕು ಮತ್ತು ಆಸ್ತಿ ತೆರಿಗೆ ಬಾಕಿಯಿಲ್ಲದೆ ಸ್ಥಳೀಯ ವಲಯ ನಿಯಮಗಳಿಗೆ ಅನುಗುಣವಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Multi-Year Validity & April 1 Cycle",
          kn: "1–5 ವರ್ಷ ಮಾನ್ಯತೆ ಮತ್ತು ನವೀಕರಣ ಅವಧಿ",
        },
        description: {
          en: "Licences are valid for 1 to 5 financial years (April 1 to March 31). Timely renewal during February–March avoids late renewal penalties (up to 100%).",
          kn: "ಪರವಾನಗಿಯನ್ನು 1 ರಿಂದ 5 ಆರ್ಥಿಕ ವರ್ಷಗಳವರೆಗೆ (ಏಪ್ರಿಲ್ 1 – ಮಾರ್ಚ್ 31) ಪಡೆಯಬಹುದು; ಫೆಬ್ರವರಿ–ಮಾರ್ಚ್ ಒಳಗೆ ನವೀಕರಿಸಿದರೆ ದಂಡವಿರುವುದಿಲ್ಲ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Proprietor PAN & Aadhaar Card (with Mobile OTP)",
          kn: "ಮಾಲೀಕರ ಪ್ಯಾನ್ ಮತ್ತು ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "Plus Partnership Deed / Incorporation / GST Registration if registered as a firm.",
          kn: "ಕಂಪನಿ/ಪಾಲುದಾರಿಕೆ ಸಂಸ್ಥೆಯಾದಲ್ಲಿ ನೋಂದಣಿ/ಜಿಎಸ್‌ಟಿ ದಾಖಲೆಗಳು.",
        },
      },
      {
        name: {
          en: "Latest BBMP Property Tax Paid Receipt",
          kn: "ಇತ್ತೀಚಿನ BBMP ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿ ರಸೀದಿ",
        },
        notes: {
          en: "Mandatory for both owned and rented commercial premises.",
          kn: "ಸ್ವಂತ ಅಥವಾ ಬಾಡಿಗೆ ಕಟ್ಟಡದ ಆಸ್ತಿ ತೆರಿಗೆ ಬಾಕಿಯಿಲ್ಲದಿರುವ ಪುರಾವೆ.",
        },
      },
      {
        name: {
          en: "Registered Lease/Rent Agreement + Landlord NOC (or Sale Deed)",
          kn: "ಬಾಡಿಗೆ ಒಪ್ಪಂದ + ಮಾಲೀಕರ NOC (ಅಥವಾ ಸ್ವಂತ ಆಸ್ತಿ ಪತ್ರ)",
        },
        notes: {
          en: "Consent letter/NOC from property owner if premises is leased.",
          kn: "ಬಾಡಿಗೆ ಮಳಿಗೆಯಾಗಿದ್ದರೆ ಕಟ್ಟಡದ ಮಾಲೀಕರ ನಿರಾಕ್ಷೇಪಣಾ ಪತ್ರ (NOC).",
        },
      },
      {
        name: {
          en: "Premises Electricity Bill & Establishment Photo",
          kn: "ಕಟ್ಟಡದ ವಿದ್ಯುತ್ ಬಿಲ್ ಮತ್ತು ಅಂಗಡಿ ಮುಂಭಾಗದ ಫೋಟೋ",
        },
        notes: {
          en: "Plus Occupancy Certificate (OC) / commercial building sanction details where applicable.",
          kn: "ವಾಣಿಜ್ಯ ವಿದ್ಯುತ್ ಬಿಲ್ ಮತ್ತು ನಾಮಫಲಕ ಇರುವ ಮಳಿಗೆಯ ಛಾಯಾಚಿತ್ರ.",
        },
      },
      {
        name: {
          en: "FSSAI / Fire Safety NOC (For Food & High-Risk Trades)",
          kn: "FSSAI / ಅಗ್ನಿಶಾಮಕ ಸುರಕ್ಷತಾ NOC (ಹೋಟೆಲ್/ಕಾರ್ಖಾನೆಗಳಿಗೆ)",
        },
        notes: {
          en: "Required specifically for restaurants, food businesses, bakeries, or manufacturing units.",
          kn: "ಆಹಾರ ಮಳಿಗೆಗಳಿಗೆ FSSAI ಮತ್ತು ದೊಡ್ಡ/ಅಪಾಯಕಾರಿ ಘಟಕಗಳಿಗೆ Fire NOC ಕಡ್ಡಾಯ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Access Official BBMP / GBA Trade Licence Portal",
          kn: "ಅಧಿಕೃತ BBMP / GBA ಟ್ರೇಡ್ ಲೈಸೆನ್ಸ್ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ",
        },
        description: {
          en: "Visit bbmp.gov.in (Citizen Services -> Trade Licence) and log in with your mobile number via OTP.",
          kn: "bbmp.gov.in ನಲ್ಲಿ 'Trade Licence' ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮೊಬೈಲ್ OTP ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Enter Business Details & Upload PDF/JPG Documents",
          kn: "ವ್ಯಾಪಾರದ ವಿವರ ಭರ್ತಿ ಮಾಡಿ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
        },
        description: {
          en: "Select Ward, trade category, square-foot carpet area, and validity term (1–5 years), then upload property tax receipt, lease/NOC, ID, and sector NOCs.",
          kn: "ವಾರ್ಡ್, ವ್ಯಾಪಾರದ ವರ್ಗ, ಚದರ ಅಡಿ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಅವಧಿ (1–5 ವರ್ಷ) ಆಯ್ಕೆಮಾಡಿ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Pay Online Fee & Download Digital Trade Licence",
          kn: "ಆನ್‌ಲೈನ್ ಶುಲ್ಕ ಪಾವತಿಸಿ ಡಿಜಿಟಲ್ ಪರವಾನಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        },
        description: {
          en: "Pay the system-calculated fee via UPI/NetBanking/Card. After Health Inspector document/site verification, download your digitally signed Trade Licence certificate online.",
          kn: "UPI/ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ನಿಗದಿತ ಶುಲ್ಕ ಪಾವತಿಸಿ; ಆರೋಗ್ಯ ನಿರೀಕ್ಷಕರ ಪರಿಶೀಲನೆಯ ನಂತರ ಡಿಜಿಟಲ್ ಲೈಸೆನ್ಸ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Clear all pending property tax dues for the premises PID number before applying — outstanding tax blocks licence approval.",
        kn: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮುನ್ನ ಕಟ್ಟಡದ ಆಸ್ತಿ ತೆರಿಗೆ (Property Tax) ಸಂಪೂರ್ಣ ಪಾವತಿಯಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      },
      {
        en: "Always check whether your street/ward permits commercial activity under BDA/BBMP zoning rules before signing a commercial lease.",
        kn: "ಬಾಡಿಗೆ ಒಪ್ಪಂದ ಮಾಡಿಕೊಳ್ಳುವ ಮುನ್ನ ಆ ಸ್ಥಳದಲ್ಲಿ ವಾಣಿಜ್ಯ ವ್ಯಾಪಾರಕ್ಕೆ ವಲಯ ಅನುಮತಿ (Zoning) ಇದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Zonal BBMP / City Corporation Health Officer Desk, Bangalore One Centres.",
        kn: "ವಲಯ BBMP / ನಗರ ಪಾಲಿಕೆ ಆರೋಗ್ಯ ಅಧಿಕಾರಿ ಕಚೇರಿ, ಬೆಂಗಳೂರು ಒನ್ ಕೇಂದ್ರಗಳು.",
      },
      helpline: "1533 / 080-22660000 (BBMP / Bengaluru Civic Helpline)",
    },
    officialPortalUrl: "https://bbmp.gov.in",
    officialPortalName: {
      en: "BBMP / GBA Trade Licence Portal",
      kn: "BBMP / GBA ವ್ಯಾಪಾರ ಪರವಾನಗಿ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Bruhat Bengaluru Mahanagara Palike (BBMP) / Greater Bengaluru Authority",
        kn: "ಬೃಹತ್ ಬೆಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (BBMP) / ಗ್ರೇಟರ್ ಬೆಂಗಳೂರು ಪ್ರಾಧಿಕಾರ",
      },
      url: "https://bbmp.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["trade licence", "BBMP", "GBA", "business", "shop", "Bengaluru", "commercial", "renewal"],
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
        en: "You must have remained unemployed for at least 180 days after your final Degree/Diploma exam results and must not be pursuing higher studies.",
        kn: "ಪದವಿ/ಡಿಪ್ಲೊಮಾ ಫಲಿತಾಂಶ ಪ್ರಕಟವಾದ ಕನಿಷ್ಠ 180 ದಿನಗಳ ನಂತರವೂ ನಿರುದ್ಯೋಗಿಯಾಗಿರಬೇಕು ಮತ್ತು ಉನ್ನತ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬಾರದು.",
      },
      {
        en: "Recipients must submit a monthly self-declaration on Seva Sindhu confirming continued unemployment before DBT release.",
        kn: "ಪ್ರತಿ ತಿಂಗಳು ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿರುದ್ಯೋಗ ಸ್ವಯಂ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸುವುದು ಕಡ್ಡಾಯ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Grama One, Karnataka One, Bangalore One, or District Skill Development Office.",
        kn: "ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಜಿಲ್ಲಾ ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ ಕಚೇರಿ.",
      },
      helpline: "1800-599-9918 (Yuva Nidhi) | 080-24410574 (Seva Sindhu)",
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
        en: "You must have remained unemployed for at least 180 days after your final Degree/Diploma exam results and must not be pursuing higher studies.",
        kn: "ಪದವಿ/ಡಿಪ್ಲೊಮಾ ಫಲಿತಾಂಶ ಪ್ರಕಟವಾದ ಕನಿಷ್ಠ 180 ದಿನಗಳ ನಂತರವೂ ನಿರುದ್ಯೋಗಿಯಾಗಿರಬೇಕು ಮತ್ತು ಉನ್ನತ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬಾರದು.",
      },
      {
        en: "Recipients must submit a monthly self-declaration on Seva Sindhu confirming continued unemployment before DBT release.",
        kn: "ಪ್ರತಿ ತಿಂಗಳು ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿರುದ್ಯೋಗ ಸ್ವಯಂ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸುವುದು ಕಡ್ಡಾಯ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Grama One, Karnataka One, Bangalore One, or District Skill Development Office.",
        kn: "ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಜಿಲ್ಲಾ ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ ಕಚೇರಿ.",
      },
      helpline: "1800-599-9918 (Yuva Nidhi) | 080-24410574 (Seva Sindhu)",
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
  {
    id: "16",
    slug: "post-matric-scholarship-ssp",
    title: {
      en: "Post-Matric Scholarship & Fee Reimbursement (SSP Karnataka)",
      kn: "ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶುಲ್ಕ ಮರುಪಾವತಿ (SSP ಕರ್ನಾಟಕ)",
    },
    category: "education",
    shortDescription: {
      en: "Unified Karnataka SSP portal for PUC, ITI, Diploma, Degree, PG, Professional & PhD scholarships and tuition fee concessions.",
      kn: "ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಸ್ನಾತಕೋತ್ತರ ಮತ್ತು ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ SSP ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶುಲ್ಕ ವಿನಾಯಿತಿ.",
    },
    fullDescription: {
      en: "The Karnataka Post-Matric State Scholarship Portal (SSP — ssp.postmatric.karnataka.gov.in) is the single-window platform covering Social Welfare (SC), Tribal Welfare (ST), Backward Classes Welfare (OBC), Minorities Welfare, Department of Collegiate Education, Technical Education, and Medical Education schemes. It disburses maintenance allowance and tuition fee reimbursement/concession via DBT.",
      kn: "ಕರ್ನಾಟಕದ ಮೆಟ್ರಿಕ್ ನಂತರದ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ತಂತ್ರಾಂಶ (SSP) ಸಮಾಜ ಕಲ್ಯಾಣ (SC), ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST), ಹಿಂದುಳಿದ ವರ್ಗ (OBC), ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ ಹಾಗೂ ಉನ್ನತ/ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಇಲಾಖೆಗಳ ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶುಲ್ಕ ಮರುಪಾವತಿ ಯೋಜನೆಗಳಿಗೆ ಏಕಗವಾಕ್ಷಿ ವೇದಿಕೆಯಾಗಿದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Domicile & Course Level",
          kn: "ನಿವಾಸ ಮತ್ತು ಕೋರ್ಸ್ ಮಟ್ಟ",
        },
        description: {
          en: "Permanent resident of Karnataka studying after Class 10 in a recognised PUC, ITI, Polytechnic Diploma, Undergraduate Degree, Post-Graduate, Engineering/Medical/Law, or PhD course.",
          kn: "ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು ಮತ್ತು 10ನೇ ತರಗತಿಯ ನಂತರ ಮಾನ್ಯತೆ ಪಡೆದ ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಪಿಜಿ, ಇಂಜಿನಿಯರಿಂಗ್/ವೈದ್ಯಕೀಯ ಅಥವಾ ಪಿಎಚ್‌ಡಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Category & Annual Income Ceilings",
          kn: "ಪ್ರವರ್ಗ ಮತ್ತು ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ",
        },
        description: {
          en: "SC/ST: Full scholarship & fee reimbursement up to ₹2.50 Lakh (partial fee concession slab up to ₹10 Lakh). OBC Cat-1: Up to ₹2.50 Lakh; Cat-2A/3A/3B: Up to ₹1.00 Lakh (or ₹1.50 Lakh per scheme). Minorities: Up to ₹2.00 Lakh (₹2.50 Lakh for Merit-cum-Means).",
          kn: "SC/ST: ₹2.50 ಲಕ್ಷದವರೆಗೆ ಪೂರ್ಣ ಶುಲ್ಕ ಮರುಪಾವತಿ (₹10 ಲಕ್ಷದವರೆಗೆ ಭಾಗಶಃ ಶುಲ್ಕ ವಿನಾಯಿತಿ). OBC ಪ್ರವರ್ಗ-1: ₹2.50 ಲಕ್ಷ; 2A/3A/3B: ₹1.00 ಲಕ್ಷ. ಅಲ್ಪಸಂಖ್ಯಾತರು: ₹2.00 ಲಕ್ಷ (ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳಿಗೆ ₹2.50 ಲಕ್ಷ).",
        },
      },
      {
        label: {
          en: "E-Attestation, Aadhaar E-KYC & NSP OTR",
          kn: "ಇ-ದೃಢೀಕರಣ, ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಮತ್ತು NSP OTR",
        },
        description: {
          en: "Mandatory Aadhaar e-KYC on SSP, college verification (UUCMS/College Reg ID), online E-Attestation by College E-Attestation Officer (for professional/non-auto-verified docs), and NSP OTR where applicable.",
          kn: "SSP ಯಲ್ಲಿ ಕಡ್ಡಾಯ ಆಧಾರ್ ಇ-ಕೆವೈಸಿ, ಕಾಲೇಜು ನೋಂದಣಿ/UUCMS ID, ಕಾಲೇಜು ಅಧಿಕಾರಿಯಿಂದ ಆನ್‌ಲೈನ್ ಇ-ದೃಢೀಕರಣ (E-Attestation) ಹಾಗೂ ಅಗತ್ಯವಿದ್ದಲ್ಲಿ NSP OTR ಕಡ್ಡಾಯ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Student & Parent Aadhaar Cards (with E-KYC)",
          kn: "ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಪೋಷಕರ ಆಧಾರ್ ಕಾರ್ಡ್ (ಇ-ಕೆವೈಸಿ ಸಹಿತ)",
        },
        notes: {
          en: "Active Aadhaar-linked mobile number required for OTP e-KYC on SSP.",
          kn: "SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ OTP ಆಧಾರಿತ ಇ-ಕೆವೈಸಿಗಾಗಿ ಸಕ್ರಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ.",
        },
      },
      {
        name: {
          en: "Caste & Income Certificates (Valid RD Numbers)",
          kn: "ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರಗಳು (ಮಾನ್ಯ RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Digital RD numbers from Nadakacheri auto-validated via Kutumba.",
          kn: "ನಾಡಕಚೇರಿ RD ಸಂಖ್ಯೆಗಳು ಕುಟುಂಬ ಡೇಟಾಬೇಸ್ ಮೂಲಕ ಸ್ವಯಂ ಪರಿಶೀಲಿಸಲ್ಪಡುತ್ತವೆ.",
        },
      },
      {
        name: {
          en: "Kutumba Family ID",
          kn: "ಕುಟುಂಬ ತಂತ್ರಾಂಶದ ಗುರುತಿನ ಸಂಖ್ಯೆ (Kutumba ID)",
        },
        notes: {
          en: "Mandatory on Karnataka SSP to auto-populate verified family details.",
          kn: "ಕುಟುಂಬದ ಸದಸ್ಯರ ವಿವರಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪಡೆಯಲು ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "SSLC Registration No & Previous Marks Cards",
          kn: "ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ನೋಂದಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ಹಿಂದಿನ ಅಂಕಪಟ್ಟಿಗಳು",
        },
        notes: {
          en: "SSLC Reg No (fetched from KSEAB) plus PUC/previous semester marks cards.",
          kn: "SSLC ನೋಂದಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ಹಿಂದಿನ ವರ್ಷದ/ಸೆಮಿಸ್ಟರ್ ಅಂಕಪಟ್ಟಿಗಳು.",
        },
      },
      {
        name: {
          en: "College Fee Receipt, Admission Letter & UUCMS / SATS ID",
          kn: "ಕಾಲೇಜು ಶುಲ್ಕ ರಸೀದಿ, ಪ್ರವೇಶ ಪತ್ರ ಮತ್ತು UUCMS / ಕಾಲೇಜು ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "Includes CET/NEET/KEA allotment order if admitted under government quota.",
          kn: "ಸರ್ಕಾರಿ ಕೋಟಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ CET/NEET ಹಂಚಿಕೆ ಪತ್ರ ಮತ್ತು ಪ್ರಸ್ತುತ ಶುಲ್ಕ ರಸೀದಿ.",
        },
      },
      {
        name: {
          en: "E-Attestation ID (for Degree / PG / Professional Docs)",
          kn: "ಇ-ದೃಢೀಕರಣ ಸಂಖ್ಯೆ (E-Attestation ID)",
        },
        notes: {
          en: "Generated after your college E-Attestation Officer approves uploaded fee receipts, marks cards, or study certificates.",
          kn: "ಕಾಲೇಜು ಇ-ದೃಢೀಕರಣ ಅಧಿಕಾರಿಯು ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅನುಮೋದಿಸಿದ ನಂತರ ದೊರೆಯುವ ಸಂಖ್ಯೆ.",
        },
      },
      {
        name: {
          en: "NPCI / Aadhaar-Seeded Student Bank Account",
          kn: "NPCI / ಆಧಾರ್ ಜೋಡಣೆಯಾದ ವಿದ್ಯಾರ್ಥಿ ಬ್ಯಾಂಕ್ ಖಾತೆ",
        },
        notes: {
          en: "Payments fail if bank account is not NPCI-seeded with Aadhaar.",
          kn: "DBT ಹಣ ಜಮೆಯಾಗಲು ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ NPCI ಸೀಡಿಂಗ್ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Hostel Residency Certificate / NSP OTR (if applicable)",
          kn: "ಹಾಸ್ಟೆಲ್ ಪ್ರಮಾಣಪತ್ರ / NSP OTR ಸಂಖ್ಯೆ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)",
        },
        notes: {
          en: "Hostel certificate if staying in govt/private hostel; Disability UDID card if PwD.",
          kn: "ಹಾಸ್ಟೆಲ್ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಸತಿ ನಿಲಯದ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಅನ್ವಯಿಸಿದಲ್ಲಿ NSP OTR / UDID.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Create Account & Complete SSP Aadhaar E-KYC",
          kn: "SSP ಖಾತೆ ತೆರೆದು ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ",
        },
        description: {
          en: "Visit ssp.postmatric.karnataka.gov.in, create a student account (or log in for renewal), verify your photo via 'Click for E-KYC', and link your Kutumba ID.",
          kn: "ssp.postmatric.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ ಹೊಸ ಖಾತೆ ತೆರೆಯಿರಿ (ಅಥವಾ ನವೀಕರಣ ಲಾಗಿನ್ ಮಾಡಿ), ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ ಕುಟುಂಬ ಐಡಿ ಜೋಡಿಸಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Complete E-Attestation of Documents (if required)",
          kn: "ಅಗತ್ಯ ದಾಖಲೆಗಳ ಇ-ದೃಢೀಕರಣ (E-Attestation) ಪಡೆಯಿರಿ",
        },
        description: {
          en: "Click 'E-Attestation of documents for Students' on SSP, upload clear fee receipts/marks cards/hostel certificates, and ask your college E-Attestation Officer to approve and generate your E-Attestation ID.",
          kn: "SSP ನಲ್ಲಿ 'E-Attestation' ವಿಭಾಗದಲ್ಲಿ ಅಂಕಪಟ್ಟಿ/ಶುಲ್ಕ ರಸೀದಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಕಾಲೇಜು ಅಧಿಕಾರಿಯಿಂದ ದೃಢೀಕರಣ ID ಪಡೆಯಿರಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Fill Academic, RD Numbers & Hostel Details",
          kn: "ಶೈಕ್ಷಣಿಕ, RD ಸಂಖ್ಯೆ ಮತ್ತು ಹಾಸ್ಟೆಲ್ ವಿವರ ಭರ್ತಿ ಮಾಡಿ",
        },
        description: {
          en: "Select your university/college, enter UUCMS/Roll number, SSLC details, Caste & Income RD numbers, NSP OTR (if prompted), and E-Attestation IDs.",
          kn: "ವಿಶ್ವವಿದ್ಯಾಲಯ/ಕಾಲೇಜು, UUCMS ಸಂಖ್ಯೆ, ಜಾತಿ/ಆದಾಯ RD ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಇ-ದೃಢೀಕರಣ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 4,
        title: {
          en: "Final Submit & Track DBT Disbursement",
          kn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ DBT ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "Preview carefully, e-sign/submit, print the acknowledgement, and check 'Student Status' on SSP for Department approval and DBT credit status.",
          kn: "ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಸ್ವೀಕೃತಿ ಪತ್ರ ಪಡೆಯಿರಿ ಹಾಗೂ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇಲಾಖಾ ಅನುಮೋದನೆ ಮತ್ತು DBT ಹಣ ಜಮೆ ಸ್ಥಿತಿ ಗಮನಿಸಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Confirm NPCI Aadhaar Seeding status at your bank branch or UIDAI portal — unseeded accounts block DBT fee reimbursement.",
        kn: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯು ಆಧಾರ್ ಮತ್ತು NPCI ಗೆ ಸೀಡ್ ಆಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ — ಇಲ್ಲದಿದ್ದರೆ ಹಣ ಜಮೆಯಾಗುವುದಿಲ್ಲ.",
      },
      {
        en: "Ensure your Caste & Income certificates are freshly mapped inside the Karnataka Kutumba database before entering RD numbers.",
        kn: "RD ಸಂಖ್ಯೆ ನಮೂದಿಸುವ ಮುನ್ನ ನಿಮ್ಮ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರಗಳು ಕುಟುಂಬ ತಂತ್ರಾಂಶದಲ್ಲಿ ಅಪ್‌ಡೇಟ್ ಆಗಿವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "College Scholarship Nodal Officer, Karnataka One, Grama One, Bangalore One, or District Social Welfare / BCWD / Minorities Office.",
        kn: "ಕಾಲೇಜಿನ ವಿದ್ಯಾರ್ಥಿವೇತನ ನೋಡಲ್ ಅಧಿಕಾರಿ, ಕರ್ನಾಟಕ ಒನ್, ಗ್ರಾಮ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಜಿಲ್ಲಾ ಕಲ್ಯಾಣ ಕಚೇರಿಗಳು.",
      },
      helpline: "1902 (SSP General) | SWD: 080-22634300 | BCWD: 8050770004 | Tribal: 080-22261702 | Minorities: 080-22535907",
    },
    officialPortalUrl: "https://ssp.postmatric.karnataka.gov.in",
    officialPortalName: {
      en: "SSP Karnataka — Post-Matric Portal",
      kn: "SSP ಕರ್ನಾಟಕ — ಮೆಟ್ರಿಕ್ ನಂತರದ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Centre for e-Governance & Karnataka Welfare Departments (SWD/TWD/BCWD/DMW)",
        kn: "ಇ-ಆಡಳಿತ ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಕಲ್ಯಾಣ ಇಲಾಖೆಗಳು",
      },
      url: "https://ssp.postmatric.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["post-matric", "SSP", "scholarship", "fee reimbursement", "e-attestation", "degree", "PUC", "engineering", "SC", "ST", "OBC", "minorities"],
      kn: ["ಮೆಟ್ರಿಕ್ ನಂತರ", "SSP", "ವಿದ್ಯಾರ್ಥಿವೇತನ", "ಶುಲ್ಕ ಮರುಪಾವತಿ", "ಇ-ದೃಢೀಕರಣ", "ಪದವಿ", "ಪಿಯುಸಿ", "ಇಂಜಿನಿಯರಿಂಗ್"],
    },
  },
  {
    id: "17",
    slug: "pre-matric-hostel-admission-shp",
    title: {
      en: "Government Pre-Matric Hostel Admission (Class 5–10 — SHP)",
      kn: "ಸರ್ಕಾರಿ ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಸತಿ ನಿಲಯ ಪ್ರವೇಶ (5–10ನೇ ತರಗತಿ — SHP)",
    },
    category: "education",
    shortDescription: {
      en: "Free boarding, lodging, study materials & coaching in Karnataka Govt Pre-Matric Hostels for Class 5 to 10 students via SHP.",
      kn: "5 ರಿಂದ 10ನೇ ತರಗತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ವಸತಿ, ಊಟ, ಪಠ್ಯಪುಸ್ತಕ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ ನೀಡುವ ಸರ್ಕಾರಿ ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ಹಾಸ್ಟೆಲ್ ಪ್ರವೇಶ.",
    },
    fullDescription: {
      en: "The Karnataka State Hostel Portal (SHP — shp.karnataka.gov.in) handles unified online applications for Government Pre-Matric Student Hostels operated by the Social Welfare Department (SC), Tribal Welfare Department (ST), Backward Classes Welfare Department (BCWD), and Minorities Welfare Department. Selected Class 5–10 students receive free accommodation, nutritious meals, uniforms, bedding, and academic coaching.",
      kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಸತಿ ನಿಲಯ ತಂತ್ರಾಂಶ (SHP — shp.karnataka.gov.in) ಮೂಲಕ ಸಮಾಜ ಕಲ್ಯಾಣ (SC), ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST), ಹಿಂದುಳಿದ ವರ್ಗ (BCWD) ಹಾಗೂ ಅಲ್ಪಸಂಖ್ಯಾತರ ಇಲಾಖೆಗಳ ಸರ್ಕಾರಿ ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ಹಾಸ್ಟೆಲ್‌ಗಳಿಗೆ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು. ಆಯ್ಕೆಯಾದ 5–10ನೇ ತರಗತಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಊಟ, ವಸತಿ, ಸಮವಸ್ತ್ರ ಮತ್ತು ಬೋಧನಾ ಸೌಲಭ್ಯ ದೊರೆಯುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Class & Domicile",
          kn: "ತರಗತಿ ಮತ್ತು ನಿವಾಸ",
        },
        description: {
          en: "Permanent resident of Karnataka enrolled in Class 5 to Class 10 in a government or government-recognised school.",
          kn: "ಕರ್ನಾಟಕದ ಖಾಯಂ ನಿವಾಸಿಯಾಗಿದ್ದು ಸರ್ಕಾರಿ ಅಥವಾ ಮಾನ್ಯತೆ ಪಡೆದ ಶಾಲೆಯಲ್ಲಿ 5 ರಿಂದ 10ನೇ ತರಗತಿಯಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Distance & Need Criteria",
          kn: "ದೂರದ ಮಿತಿ ನಿಯಮ",
        },
        description: {
          en: "Student's native village/residence must generally be at least 5 km away from the school or hostel location (local residents within town limits are usually ineligible unless special merit/orphan rules apply).",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಸ್ವಂತ ಮನೆ/ಗ್ರಾಮವು ಶಾಲೆ ಅಥವಾ ಹಾಸ್ಟೆಲ್ ಇರುವ ಸ್ಥಳದಿಂದ ಕನಿಷ್ಠ 5 ಕಿ.ಮೀ ದೂರದಲ್ಲಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Annual Family Income Limits",
          kn: "ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ",
        },
        description: {
          en: "SC/ST and OBC Category-1 students: Parent's annual income generally up to ₹1,00,000 (or ₹2,50,000 for notified schemes). OBC Categories 2A, 2B, 3A, 3B: Up to ₹44,500–₹1,00,000 as per department notification.",
          kn: "SC/ST ಮತ್ತು ಪ್ರವರ್ಗ-1: ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹1.00 ಲಕ್ಷ (ಕೆಲ ಯೋಜನೆಗಳಲ್ಲಿ ₹2.50 ಲಕ್ಷ) ಮಿತಿಯೊಳಗಿರಬೇಕು. ಪ್ರವರ್ಗ 2A, 2B, 3A, 3B: ಇಲಾಖಾ ಅಧಿಸೂಚನೆಯಂತೆ ₹44,500–₹1.00 ಲಕ್ಷ ಮಿತಿ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Student Aadhaar Card (e-KYC OTP)",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "Linked to active mobile number for SHP/SSP e-KYC verification.",
          kn: "SHP ಇ-ಕೆವೈಸಿ ಮತ್ತು OTP ದೃಢೀಕರಣಕ್ಕಾಗಿ.",
        },
      },
      {
        name: {
          en: "Caste & Income Certificates (Valid RD Numbers)",
          kn: "ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರಗಳು (RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Issued by Nadakacheri/Tahsildar verifying category and income limits.",
          kn: "ನಾಡಕಚೇರಿ / ತಹಶೀಲ್ದಾರ್ ನೀಡಿದ RD ಸಂಖ್ಯೆ ಸಹಿತ ಪ್ರಮಾಣಪತ್ರಗಳು.",
        },
      },
      {
        name: {
          en: "SATS ID & Previous Class Marks Card",
          kn: "SATS ಗುರುತಿನ ಸಂಖ್ಯೆ ಮತ್ತು ಹಿಂದಿನ ತರಗತಿ ಅಂಕಪಟ್ಟಿ",
        },
        notes: {
          en: "Current school enrolment proof / Study certificate and previous annual exam marks.",
          kn: "ಶಾಲಾ ಪ್ರವೇಶ/ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ.",
        },
      },
      {
        name: {
          en: "Residence / Distance Proof & Passport Photos",
          kn: "ನಿವಾಸ ಪುರಾವೆ ಮತ್ತು ಪಾಸ್‌ಪೋರ್ಟ್ ಭಾವಚಿತ್ರಗಳು",
        },
        notes: {
          en: "Ration card or residence certificate confirming home-to-school distance.",
          kn: "ಮನೆ ಮತ್ತು ಶಾಲೆಯ ನಡುವಿನ ದೂರ ದೃಢೀಕರಿಸುವ ರೇಷನ್ ಕಾರ್ಡ್ / ನಿವಾಸ ದಾಖಲೆ.",
        },
      },
      {
        name: {
          en: "UDID Disability Certificate / Orphan Certificate (if applicable)",
          kn: "ಅಂಗವಿಕಲರ UDID / ಅನಾಥ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)",
        },
        notes: {
          en: "For priority allotment under special quotas.",
          kn: "ವಿಶೇಷ ಮೀಸಲಾತಿ ಅಡಿಯಲ್ಲಿ ಆದ್ಯತೆಯ ಪ್ರವೇಶಕ್ಕಾಗಿ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Check District Hostel Availability on SHP",
          kn: "SHP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಜಿಲ್ಲಾವಾರು ಹಾಸ್ಟೆಲ್ ಸೀಟುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "Visit shp.karnataka.gov.in during the annual Pre-Matric admission window and check Taluk-wise SWD, TWD, BCWD, or Minorities hostel vacancies.",
          kn: "shp.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ ನಿಮ್ಮ ತಾಲ್ಲೂಕಿನ ಸಮಾಜ ಕಲ್ಯಾಣ, ಹಿಂದುಳಿದ ವರ್ಗ ಅಥವಾ ಅಲ್ಪಸಂಖ್ಯಾತರ ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ಹಾಸ್ಟೆಲ್ ಲಭ್ಯತೆ ನೋಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Apply Online with Aadhaar, SATS & RD Numbers",
          kn: "ಆಧಾರ್, SATS ಮತ್ತು RD ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Log in or register on SHP (linked with SSP profile), enter SATS ID, Caste/Income RD numbers, and select preferred hostels in priority order.",
          kn: "SHP ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ SATS ID, ಜಾತಿ/ಆದಾಯ RD ಸಂಖ್ಯೆಗಳನ್ನು ನಮೂದಿಸಿ ಆದ್ಯತೆಯ ಕ್ರಮದಲ್ಲಿ ಹಾಸ್ಟೆಲ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Submit Printed Slip to Hostel Warden",
          kn: "ಮುದ್ರಿತ ಅರ್ಜಿಯನ್ನು ಹಾಸ್ಟೆಲ್ ವಾರ್ಡನ್‌ಗೆ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Download the SHP acknowledgement slip and submit copies of marks cards, RD certificates, and photos to the Hostel Warden / Taluk Welfare Office for merit/distance verification and allotment.",
          kn: "ಅರ್ಜಿ ಸ್ವೀಕೃತಿ ಪತ್ರವನ್ನು ಪ್ರಿಂಟ್ ತೆಗೆದು ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರಗಳೊಂದಿಗೆ ಹಾಸ್ಟೆಲ್ ವಾರ್ಡನ್ ಅಥವಾ ತಾಲ್ಲೂಕು ಕಲ್ಯಾಣ ಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲನೆಗೆ ಸಲ್ಲಿಸಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Apply promptly when district notifications open (usually May–July each year); seats are allotted strictly by merit, category quota, and distance.",
        kn: "ಜಿಲ್ಲಾವಾರು ಅಧಿಸೂಚನೆ ಪ್ರಕಟವಾದ ತಕ್ಷಣ (ಸಾಮಾನ್ಯವಾಗಿ ಮೇ–ಜುಲೈ) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ; ದೂರ ಮತ್ತು ಅಂಕಗಳ ಆಧಾರದಲ್ಲಿ ಸೀಟು ಹಂಚಿಕೆಯಾಗುತ್ತದೆ.",
      },
      {
        en: "Existing pre-matric hostellers must submit renewal confirmation if required by their respective department.",
        kn: "ಈಗಾಗಲೇ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳು ಸಂಬಂಧಿತ ಇಲಾಖೆಯ ನಿಯಮದಂತೆ ನವೀಕರಣ ಸಲ್ಲಿಸಬೇಕು.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Nearest Govt Pre-Matric Hostel Warden, Taluk Social Welfare / BCWD / Minorities Office, Grama One, or Karnataka One.",
        kn: "ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ವಾರ್ಡನ್, ತಾಲ್ಲೂಕು ಸಮಾಜ ಕಲ್ಯಾಣ / BCWD ಕಚೇರಿ, ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಕರ್ನಾಟಕ ಒನ್.",
      },
      helpline: "1902 | SWD: 080-22634300 | BCWD: 8050770004 | Tribal: 080-22261702 | Minorities: 080-22535907",
    },
    officialPortalUrl: "https://shp.karnataka.gov.in",
    officialPortalName: {
      en: "State Hostel Portal (SHP) Karnataka",
      kn: "ರಾಜ್ಯ ವಸತಿ ನಿಲಯ ತಂತ್ರಾಂಶ (SHP) ಕರ್ನಾಟಕ",
    },
    source: {
      name: {
        en: "Social Welfare, Tribal Welfare, BCWD & Minorities Welfare Departments, Karnataka",
        kn: "ಸಮಾಜ ಕಲ್ಯಾಣ, ಪರಿಶಿಷ್ಟ ಪಂಗಡ, ಹಿಂದುಳಿದ ವರ್ಗ ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ ಇಲಾಖೆಗಳು",
      },
      url: "https://shp.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["hostel", "pre-matric hostel", "SHP", "free hostel", "Class 5 to 10", "BCWD", "SWD", "TWD", "minorities"],
      kn: ["ಹಾಸ್ಟೆಲ್", "ವಸತಿ ನಿಲಯ", "ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ಹಾಸ್ಟೆಲ್", "SHP", "ಉಚಿತ ವಸತಿ", "ಶಾಲಾ ಹಾಸ್ಟೆಲ್"],
    },
  },
  {
    id: "18",
    slug: "post-matric-hostel-admission-shp",
    title: {
      en: "Government Post-Matric Hostel Admission (PUC, Degree, PG & Professional — SHP)",
      kn: "ಸರ್ಕಾರಿ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಸತಿ ನಿಲಯ ಪ್ರವೇಶ (ಪಿಯುಸಿ, ಪದವಿ, ಪಿಜಿ — SHP)",
    },
    category: "education",
    shortDescription: {
      en: "Apply via SHP Karnataka for free Govt Post-Matric Hostels (SWD, TWD, BCWD & Minorities) for PUC, ITI, Diploma, UG, PG & Professional students.",
      kn: "ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಪಿಜಿ ಮತ್ತು ವೃತ್ತಿಪರ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ SHP ಮೂಲಕ ಉಚಿತ ಸರ್ಕಾರಿ ಮೆಟ್ರಿಕ್ ನಂತರದ ಹಾಸ್ಟೆಲ್ ಪ್ರವೇಶ.",
    },
    fullDescription: {
      en: "The Government of Karnataka offers free Post-Matric Student Hostels across all districts via the State Hostel Portal (SHP — shp.karnataka.gov.in) under Social Welfare (SC), Tribal Welfare (ST), Backward Classes Welfare (BCWD), and Minorities Welfare Departments. Eligible college and professional-course students get free boarding, lodging, library access, and competitive exam coaching.",
      kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಸತಿ ನಿಲಯ ತಂತ್ರಾಂಶ (SHP — shp.karnataka.gov.in) ಮೂಲಕ ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಸ್ನಾತಕೋತ್ತರ, ಇಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ವೈದ್ಯಕೀಯ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಮಾಜ ಕಲ್ಯಾಣ, ಪರಿಶಿಷ್ಟ ಪಂಗಡ, ಹಿಂದುಳಿದ ವರ್ಗ ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತರ ಇಲಾಖೆಗಳ ಸರ್ಕಾರಿ ಮೆಟ್ರಿಕ್ ನಂತರದ ಹಾಸ್ಟೆಲ್‌ಗಳಲ್ಲಿ ಉಚಿತ ಊಟ ಮತ್ತು ವಸತಿ ಸೌಲಭ್ಯ ದೊರೆಯುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Course & Residency",
          kn: "ಕೋರ್ಸ್ ಮತ್ತು ನಿವಾಸ",
        },
        description: {
          en: "Permanent Karnataka resident who passed SSLC/Class 10 and is admitted to a recognised PUC, ITI, Diploma, Degree, PG, Engineering, Medical, Law, Nursing, or PhD course.",
          kn: "ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು ಹಾಗೂ SSLC ನಂತರ ಮಾನ್ಯತೆ ಪಡೆದ ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಪಿಜಿ, ಇಂಜಿನಿಯರಿಂಗ್ ಅಥವಾ ವೈದ್ಯಕೀಯ ಕೋರ್ಸ್‌ಗೆ ಪ್ರವೇಶ ಪಡೆದಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Category & Family Income Ceilings",
          kn: "ಪ್ರವರ್ಗ ಮತ್ತು ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ",
        },
        description: {
          en: "SC / ST / OBC Category-1: Annual family income up to ₹2,50,000. OBC Categories 2A, 2B, 3A, 3B: Up to ₹1,00,000. Minorities: Up to ₹2,00,000–₹2,50,000 per department guidelines.",
          kn: "SC / ST / ಪ್ರವರ್ಗ-1: ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹2.50 ಲಕ್ಷದವರೆಗೆ. ಪ್ರವರ್ಗ 2A, 2B, 3A, 3B: ವಾರ್ಷಿಕ ₹1.00 ಲಕ್ಷದವರೆಗೆ. ಅಲ್ಪಸಂಖ್ಯಾತರು: ಇಲಾಖಾ ಮಾರ್ಗಸೂಚಿಯಂತೆ ₹2.00–₹2.50 ಲಕ್ಷ.",
        },
      },
      {
        label: {
          en: "Distance & Merit Priority",
          kn: "ದೂರ ಮತ್ತು ಮೆರಿಟ್ ಆದ್ಯತೆ",
        },
        description: {
          en: "Student's home/native residence must be outside the college city/town (typically 5–10+ km away). Selection is merit-based on previous qualifying marks.",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಸ್ವಂತ ಊರು ಕಾಲೇಜು ಇರುವ ನಗರ/ಪಟ್ಟಣದಿಂದ ಕನಿಷ್ಠ 5–10 ಕಿ.ಮೀ ದೂರದಲ್ಲಿರಬೇಕು. ಹಿಂದಿನ ತರಗತಿ ಅಂಕಗಳ ಆಧಾರದ ಮೇಲೆ ಆಯ್ಕೆ ನಡೆಯುತ್ತದೆ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Student Aadhaar Card (OTP / Biometric e-KYC)",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್ (ಇ-ಕೆವೈಸಿ)",
        },
        notes: {
          en: "Required for SHP / SSP synchronization and authentication.",
          kn: "SHP ಮತ್ತು SSP ಖಾತೆ ಪರಿಶೀಲನೆಗಾಗಿ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Caste Certificate (Valid RD Number)",
          kn: "ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Issued by Revenue Department confirming SC/ST/OBC/Minority category.",
          kn: "ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿಯಿಂದ ಪಡೆದ ಮಾನ್ಯ RD ಸಂಖ್ಯೆ.",
        },
      },
      {
        name: {
          en: "Income Certificate (Valid RD Number)",
          kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Valid within the income cap of your specific department.",
          kn: "ನಿಗದಿತ ಇಲಾಖಾ ಆದಾಯ ಮಿತಿಯೊಳಗಿರುವ ಪ್ರಮಾಣಪತ್ರ.",
        },
      },
      {
        name: {
          en: "SSLC & Previous Year / Semester Marks Cards",
          kn: "SSLC ಮತ್ತು ಹಿಂದಿನ ವರ್ಷದ / ಸೆಮಿಸ್ಟರ್ ಅಂಕಪಟ್ಟಿಗಳು",
        },
        notes: {
          en: "Used for automated merit ranking during seat allocation.",
          kn: "ಮೆರಿಟ್ ಪಟ್ಟಿ ತಯಾರಿಸಲು SSLC ಮತ್ತು ಹಿಂದಿನ ಪರೀಕ್ಷೆಯ ಅಂಕಪಟ್ಟಿ.",
        },
      },
      {
        name: {
          en: "Current Year College Admission / Fee Receipt & USN / Reg No",
          kn: "ಕಾಲೇಜು ಪ್ರವೇಶ ಪತ್ರ / ಶುಲ್ಕ ರಸೀದಿ ಮತ್ತು USN / ನೋಂದಣಿ ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "Study / Bonafide Certificate with SSP/UUCMS ID from college.",
          kn: "ಕಾಲೇಜು ಬೋನಫೈಡ್ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಶುಲ್ಕ ರಸೀದಿ.",
        },
      },
      {
        name: {
          en: "Aadhaar-Seeded Bank Passbook & UDID Card (if PwD)",
          kn: "ಆಧಾರ್ ಜೋಡಣೆ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ (ಹಾಗೂ UDID ಕಾರ್ಡ್ ಅನ್ವಯಿಸಿದಲ್ಲಿ)",
        },
        notes: {
          en: "Required for DBT stipends/allowances and disability quota claims.",
          kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ/ಭತ್ಯೆ ಮತ್ತು ಅಂಗವಿಕಲ ಮೀಸಲಾತಿಗಾಗಿ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Keep SSP Student ID & RD Numbers Ready",
          kn: "SSP ವಿದ್ಯಾರ್ಥಿ ID ಮತ್ತು RD ಸಂಖ್ಯೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ",
        },
        description: {
          en: "Ensure your SSP post-matric profile/Aadhaar e-KYC is active and keep Caste/Income RD numbers plus college admission details handy.",
          kn: "SSP ಮೆಟ್ರಿಕ್ ನಂತರದ ಪ್ರೊಫೈಲ್/ಇ-ಕೆವೈಸಿ ಸಕ್ರಿಯವಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ ಮತ್ತು ಕಾಲೇಜು ಪ್ರವೇಶ ಪತ್ರ ಸಿದ್ಧಪಡಿಸಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Apply on State Hostel Portal (SHP)",
          kn: "ರಾಜ್ಯ ವಸತಿ ನಿಲಯ ತಂತ್ರಾಂಶದಲ್ಲಿ (SHP) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Visit shp.karnataka.gov.in (or BCWD/SWD/Minorities hostel link), log in with Aadhaar/SSP credentials, enter academic & RD details, and select multiple hostel preferences in priority order.",
          kn: "shp.karnataka.gov.in ಗೆ ತೆರಳಿ ಆಧಾರ್/SSP ವಿವರಗಳೊಂದಿಗೆ ಲಾಗಿನ್ ಆಗಿ, ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ನಮೂದಿಸಿ ಆದ್ಯತೆಯ ಮೇರೆಗೆ ಹಾಸ್ಟೆಲ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Track Merit List & Report to Allotted Hostel",
          kn: "ಆಯ್ಕೆ ಪಟ್ಟಿ ಗಮನಿಸಿ ವಸತಿ ನಿಲಯಕ್ಕೆ ಹಾಜರಾಗಿ",
        },
        description: {
          en: "Download your SHP acknowledgement, monitor the merit selection list, and report to the allotted hostel Warden with original documents before the deadline.",
          kn: "ಅರ್ಜಿ ಸ್ವೀಕೃತಿ ಪತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ, ಆಯ್ಕೆ ಪಟ್ಟಿಯಲ್ಲಿ ಹೆಸರು ಬಂದ ನಂತರ ಮೂಲ ದಾಖಲೆಗಳೊಂದಿಗೆ ಹಾಸ್ಟೆಲ್ ವಾರ್ಡನ್ ಬಳಿ ಪ್ರವೇಶ ಪಡೆಯಿರಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Select multiple nearby hostels in preference order so you are considered for a second choice if your first-choice hostel is full.",
        kn: "ಮೊದಲ ಆದ್ಯತೆಯ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲಿ ಸೀಟು ಭರ್ತಿಯಾದರೆ ಮುಂದಿನ ಹಾಸ್ಟೆಲ್‌ಗೆ ಪರಿಗಣಿಸಲು ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಹಾಸ್ಟೆಲ್ ಆಯ್ಕೆಗಳನ್ನು ನೀಡಿ.",
      },
      {
        en: "Students who are eligible but miss a Govt hostel seat due to limited capacity can apply for Vidyasiri (OBC) or departmental food & accommodation assistance on SSP.",
        kn: "ಸೀಟು ಕೊರತೆಯಿಂದ ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಸಿಗದ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳು SSP ಮೂಲಕ ವಿದ್ಯಾಸಿರಿ (OBC) ಅಥವಾ ಊಟ/ವಸತಿ ಭತ್ಯೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Taluk/District Social Welfare, BCWD, Tribal Welfare, or Minorities Office, Karnataka One, and Grama One.",
        kn: "ತಾಲ್ಲೂಕು/ಜಿಲ್ಲಾ ಸಮಾಜ ಕಲ್ಯಾಣ, BCWD, ಪರಿಶಿಷ್ಟ ಪಂಗಡ ಅಥವಾ ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಚೇರಿ, ಕರ್ನಾಟಕ ಒನ್, ಗ್ರಾಮ ಒನ್.",
      },
      helpline: "1902 | SWD: 080-22634300 | BCWD: 8050770004 / 8050770005 | Minorities: 080-22535907",
    },
    officialPortalUrl: "https://shp.karnataka.gov.in",
    officialPortalName: {
      en: "State Hostel Portal (SHP) Karnataka",
      kn: "ರಾಜ್ಯ ವಸತಿ ನಿಲಯ ತಂತ್ರಾಂಶ (SHP) ಕರ್ನಾಟಕ",
    },
    source: {
      name: {
        en: "Centre for e-Governance & Karnataka Welfare Departments (SWD/BCWD/TWD/DMW)",
        kn: "ಇ-ಆಡಳಿತ ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಕಲ್ಯಾಣ ಇಲಾಖೆಗಳು",
      },
      url: "https://shp.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["hostel", "post-matric hostel", "SHP", "college hostel", "PUC", "degree", "PG", "BCWD", "SWD", "free hostel"],
      kn: ["ಹಾಸ್ಟೆಲ್", "ಮೆಟ್ರಿಕ್ ನಂತರದ ಹಾಸ್ಟೆಲ್", "ಕಾಲೇಜು ಹಾಸ್ಟೆಲ್", "SHP", "ವಸತಿ ನಿಲಯ", "ಉಚಿತ ಊಟ ವಸತಿ"],
    },
  },
  {
    id: "19",
    slug: "vidyasiri-scholarship-karnataka",
    title: {
      en: "Vidyasiri Food & Accommodation Scholarship (BCWD / OBC)",
      kn: "ವಿದ್ಯಾಸಿರಿ — ಊಟ ಮತ್ತು ವಸತಿ ಸಹಾಯಧನ ಯೋಜನೆ (ಹಿಂದುಳಿದ ವರ್ಗಗಳು)",
    },
    category: "education",
    shortDescription: {
      en: "₹1,500/month (₹15,000/year for 10 months) DBT stipend via SSP for Karnataka OBC post-matric students without Govt hostel seats.",
      kn: "ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಸಿಗದ ಹಿಂದುಳಿದ ವರ್ಗದ (OBC) ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ 10 ತಿಂಗಳು ತಿಂಗಳಿಗೆ ₹1,500 (ವಾರ್ಷಿಕ ₹15,000) ಸಹಾಯಧನ.",
    },
    fullDescription: {
      en: "The Vidyasiri Food and Accommodation Scholarship Scheme (VFAS), run by the Karnataka Backward Classes Welfare Department (BCWD) and processed through SSP, supports post-matric OBC students (Categories 1, 2A, 3A, 3B) who could not secure admission in a Government/aided hostel and stay in rented accommodation or PGs while studying away from home. Beneficiaries receive ₹1,500 per month for 10 academic months (₹15,000/year).",
      kn: "ಕರ್ನಾಟಕ ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಕಲ್ಯಾಣ ಇಲಾಖೆಯ (BCWD) ಮಹತ್ವಾಕಾಂಕ್ಷಿ 'ವಿದ್ಯಾಸಿರಿ' ಯೋಜನೆಯು ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲಿ ಪ್ರವೇಶ ಸಿಗದೆ ಬಾಡಿಗೆ ಮನೆ ಅಥವಾ ಪಿಜಿಯಲ್ಲಿ ಉಳಿದು ಉನ್ನತ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ಪ್ರವರ್ಗ-1, 2A, 3A ಮತ್ತು 3B ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವರ್ಷದ 10 ತಿಂಗಳು ತಿಂಗಳಿಗೆ ₹1,500 (ಒಟ್ಟು ₹15,000) ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆ ಮಾಡುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Caste & Course Requirement",
          kn: "ಪ್ರವರ್ಗ ಮತ್ತು ಕೋರ್ಸ್ ಅರ್ಹತೆ",
        },
        description: {
          en: "Permanent Karnataka resident belonging to Backward Classes (Category 1, 2A, 3A, or 3B) studying in a recognised Post-Matric course (PUC, ITI, Diploma, Degree, PG, or Professional).",
          kn: "ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿದ್ದು ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಪ್ರವರ್ಗ-1, 2A, 3A ಅಥವಾ 3B ಗೆ ಸೇರಿರಬೇಕು ಹಾಗೂ ಮಾನ್ಯತೆ ಪಡೆದ ಮೆಟ್ರಿಕ್ ನಂತರದ ಕೋರ್ಸ್‌ನಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Hostel Non-Allotment & Distance",
          kn: "ಹಾಸ್ಟೆಲ್ ಲಭ್ಯವಾಗದಿರುವುದು ಮತ್ತು ದೂರ ಮಿತಿ",
        },
        description: {
          en: "Student must NOT be residing in any Government or departmental hostel and must be studying at a college at least 5 km away from their permanent residence.",
          kn: "ವಿದ್ಯಾರ್ಥಿಯು ಯಾವುದೇ ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲಿ ವಾಸಿಸುತ್ತಿರಬಾರದು ಮತ್ತು ಕಾಲೇಜು ಸ್ವಂತ ಮನೆಯಿಂದ ಕನಿಷ್ಠ 5 ಕಿ.ಮೀ ದೂರದಲ್ಲಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Income Limit & Academic Marks",
          kn: "ಆದಾಯ ಮಿತಿ ಮತ್ತು ಕನಿಷ್ಠ ಅಂಕಗಳು",
        },
        description: {
          en: "Category 1: Family annual income up to ₹2,50,000 (minimum 55% previous marks in general norms / 40%+ in renewals). Categories 2A, 3A, 3B: Family income up to ₹1,00,000 (generally 65% minimum previous exam marks for fresh applicants).",
          kn: "ಪ್ರವರ್ಗ-1: ವಾರ್ಷಿಕ ಆದಾಯ ₹2.50 ಲಕ್ಷದವರೆಗೆ; ಪ್ರವರ್ಗ 2A, 3A, 3B: ವಾರ್ಷಿಕ ಆದಾಯ ₹1.00 ಲಕ್ಷದವರೆಗೆ (ಇಲಾಖಾ ಅಧಿಸೂಚನೆಯಂತೆ ಹಿಂದಿನ ತರಗತಿಯ ಕನಿಷ್ಠ ಅಂಕಗಳ ಅರ್ಹತೆ ಇರಬೇಕು).",
        },
      },
      {
        label: {
          en: "Minimum Attendance",
          kn: "ಕನಿಷ್ಠ ಹಾಜರಾತಿ",
        },
        description: {
          en: "Students must maintain at least 75% monthly college attendance verified digitally to receive regular ₹1,500 monthly DBT credits.",
          kn: "ಪ್ರತಿ ತಿಂಗಳು ₹1,500 ಭತ್ಯೆ ಪಡೆಯಲು ಕಾಲೇಜಿನಲ್ಲಿ ಕನಿಷ್ಠ ಶೇ. 75% ಹಾಜರಾತಿ ಹೊಂದಿರುವುದು ಕಡ್ಡಾಯ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Student Aadhaar Card & Kutumba Family ID",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಕುಟುಂಬ ಐಡಿ",
        },
        notes: {
          en: "Mandatory for SSP e-KYC and family linkage.",
          kn: "SSP ಇ-ಕೆವೈಸಿ ಮತ್ತು ಕುಟುಂಬ ಪರಿಶೀಲನೆಗೆ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Valid Caste & Income Certificates (RD Numbers)",
          kn: "ಮಾನ್ಯ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರಗಳು (RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Verifying Cat-1 (≤₹2.5L) or Cat-2A/3A/3B (≤₹1L) eligibility.",
          kn: "ನಿಗದಿತ ಪ್ರವರ್ಗ ಮತ್ತು ಆದಾಯ ಮಿತಿ ದೃಢೀಕರಿಸುವ ನಾಡಕಚೇರಿ RD ಸಂಖ್ಯೆ.",
        },
      },
      {
        name: {
          en: "Previous Year Marks Card & SSLC Reg No",
          kn: "ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ ಮತ್ತು SSLC ನೋಂದಣಿ ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "To verify minimum percentage requirement.",
          kn: "ಕನಿಷ್ಠ ಅಂಕಗಳ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಲು.",
        },
      },
      {
        name: {
          en: "College Admission / Bonafide Proof & Fee Receipt",
          kn: "ಕಾಲೇಜು ಪ್ರವೇಶ / ಬೋನಫೈಡ್ ಪತ್ರ ಮತ್ತು ಶುಲ್ಕ ರಸೀದಿ",
        },
        notes: {
          en: "With UUCMS / College Registration number and E-Attestation ID.",
          kn: "UUCMS/ಕಾಲೇಜು ನೋಂದಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ಇ-ದೃಢೀಕರಣ (E-Attestation) ಸಹಿತ.",
        },
      },
      {
        name: {
          en: "Self-Declaration / PG / Rental Address Proof (Distance > 5 km)",
          kn: "ಬಾಡಿಗೆ/ಪಿಜಿ ವಸತಿ ಪುರಾವೆ ಮತ್ತು ದೂರದ ಸ್ವಯಂ ಘೋಷಣೆ",
        },
        notes: {
          en: "Proof of residence away from home (or Hostel Non-Allotment status from SHP).",
          kn: "ಮನೆಯಿಂದ ದೂರವಿದ್ದು ಖಾಸಗಿ ವಸತಿ/ಪಿಜಿಯಲ್ಲಿರುವುದರ ಪುರಾವೆ ಅಥವಾ SHP ಹಾಸ್ಟೆಲ್ ಸಿಗದಿರುವ ವಿವರ.",
        },
      },
      {
        name: {
          en: "NPCI / Aadhaar-Seeded Bank Passbook",
          kn: "NPCI ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್",
        },
        notes: {
          en: "For ₹1,500/month DBT payouts over 10 months.",
          kn: "10 ತಿಂಗಳು ಮಾಸಿಕ ₹1,500 ನೇರ ಜಮೆಗಾಗಿ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Log In to SSP Post-Matric Portal",
          kn: "SSP ಮೆಟ್ರಿಕ್ ನಂತರದ ಪೋರ್ಟಲ್‌ಗೆ ಲಾಗಿನ್ ಆಗಿ",
        },
        description: {
          en: "Go to ssp.postmatric.karnataka.gov.in (applications formerly on ePASS are now unified inside SSP Karnataka) and sign in with your Student ID.",
          kn: "ssp.postmatric.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ (ಹಿಂದಿನ ePASS ಅರ್ಜಿಗಳು ಈಗ SSP ನಲ್ಲೇ ಲಭ್ಯವಿವೆ) ನಿಮ್ಮ ವಿದ್ಯಾರ್ಥಿ ID ಯಿಂದ ಲಾಗಿನ್ ಆಗಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Select BCWD Vidyasiri Option & Non-Hosteller Status",
          kn: "BCWD ವಿದ್ಯಾಸಿರಿ ಆಯ್ಕೆ ಮತ್ತು ವಸತಿ ವಿವರ ನಮೂದಿಸಿ",
        },
        description: {
          en: "In your SSP Post-Matric application, confirm you are NOT residing in a govt hostel, select Vidyasiri Food & Accommodation assistance under BCWD, and fill distance/accommodation details.",
          kn: "SSP ಅರ್ಜಿಯಲ್ಲಿ ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲಿಲ್ಲ ಎಂದು ದೃಢೀಕರಿಸಿ, BCWD 'ವಿದ್ಯಾಸಿರಿ' ಸೌಲಭ್ಯ ಆಯ್ಕೆಮಾಡಿ ವಸತಿ ಮತ್ತು ದೂರದ ಮಾಹಿತಿ ಭರ್ತಿ ಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Complete E-Attestation & College Verification",
          kn: "ಇ-ದೃಢೀಕರಣ ಮತ್ತು ಕಾಲೇಜು ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ",
        },
        description: {
          en: "Get required receipts/residence documents E-Attested by your college E-Attestation Officer and ensure your college updates monthly attendance for DBT disbursement.",
          kn: "ಕಾಲೇಜು ಇ-ದೃಢೀಕರಣ ಅಧಿಕಾರಿಯಿಂದ ದಾಖಲೆಗಳನ್ನು ಅನುಮೋದಿಸಿ, ಮಾಸಿಕ ಹಾಜರಾತಿ ಆಧಾರದಲ್ಲಿ DBT ಹಣ ಜಮೆಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Vidyasiri is now applied inside SSP (ssp.postmatric.karnataka.gov.in) rather than the legacy ePASS URL — use your single SSP login.",
        kn: "ವಿದ್ಯಾಸಿರಿ ಅರ್ಜಿಯನ್ನು ಹಳೆಯ ePASS ಬದಲಾಗಿ ಈಗ SSP ಪೋರ್ಟಲ್ (ssp.postmatric.karnataka.gov.in) ಒಳಗೇ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ.",
      },
      {
        en: "Ensure your bank account is NPCI Aadhaar-mapped and college attendance stays above 75% every month.",
        kn: "ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ NPCI ಮ್ಯಾಪಿಂಗ್ ಇರುವುದನ್ನು ಮತ್ತು ಕಾಲೇಜು ಹಾಜರಾತಿ ಶೇ. 75ಕ್ಕಿಂತ ಹೆಚ್ಚಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Taluk/District Backward Classes Welfare Office (BCWD), College Scholarship Cell, Grama One, or Karnataka One.",
        kn: "ತಾಲ್ಲೂಕು/ಜಿಲ್ಲಾ ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಕಲ್ಯಾಣ ಕಚೇರಿ (BCWD), ಕಾಲೇಜು ನೋಡಲ್ ಕೇಂದ್ರ, ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್.",
      },
      helpline: "8050770004 / 8050770005 (BCWD Helpline) | 1902 (SSP)",
    },
    officialPortalUrl: "https://ssp.postmatric.karnataka.gov.in",
    officialPortalName: {
      en: "SSP Karnataka (BCWD Vidyasiri)",
      kn: "SSP ಕರ್ನಾಟಕ (BCWD ವಿದ್ಯಾಸಿರಿ)",
    },
    source: {
      name: {
        en: "Backward Classes Welfare Department (BCWD), Government of Karnataka",
        kn: "ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಕಲ್ಯಾಣ ಇಲಾಖೆ (BCWD), ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
      },
      url: "https://bcwd.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["vidyasiri", "OBC", "BCWD", "epass", "food and accommodation", "15000", "SSP", "hostel stipend"],
      kn: ["ವಿದ್ಯಾಸಿರಿ", "ಹಿಂದುಳಿದ ವರ್ಗ", "BCWD", "ಇ-ಪಾಸ್", "ಊಟ ವಸತಿ ಸಹಾಯಧನ", "SSP"],
    },
  },
  {
    id: "20",
    slug: "raitha-vidya-nidhi-scholarship",
    title: {
      en: "Chief Minister Raitha Vidya Nidhi Scholarship (Farmers' Children)",
      kn: "ಮುಖ್ಯಮಂತ್ರಿ ರೈತ ವಿದ್ಯಾನಿಧಿ ವಿದ್ಯಾರ್ಥಿವೇತನ (ರೈತರ ಮಕ್ಕಳಿಗೆ)",
    },
    category: "education",
    shortDescription: {
      en: "Annual DBT scholarship (₹2,000 to ₹11,000) via SSP for children of Karnataka farmers (FRUITS ID) & agricultural labourers across all categories.",
      kn: "ಕರ್ನಾಟಕದ ರೈತರ (FRUITS ID) ಮತ್ತು ಕೃಷಿ ಕೂಲಿಕಾರ್ಮಿಕರ ಮಕ್ಕಳ ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕೆ ವಾರ್ಷಿಕ ₹2,000 ರಿಂದ ₹11,000 ವರೆಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
    },
    fullDescription: {
      en: "Chief Minister Raitha Vidya Nidhi is a dedicated Karnataka Government scholarship providing ₹2,000 to ₹11,000 annually via DBT to children of agricultural landholding farmers (registered with a FRUITS ID) and agricultural labourers. Available across all caste categories with no upper income bar, it encourages rural students—with higher incentives for girl students—to pursue secondary and higher education.",
      kn: "ಮುಖ್ಯಮಂತ್ರಿ ರೈತ ವಿದ್ಯಾನಿಧಿ ಯೋಜನೆಯು FRUITS ಗುರುತಿನ ಚೀಟಿ ಹೊಂದಿರುವ ಕರ್ನಾಟಕದ ರೈತರು ಹಾಗೂ ಕೃಷಿ ಕೂಲಿಕಾರ್ಮಿಕರ ಮಕ್ಕಳ ಶಿಕ್ಷಣವನ್ನು ಪ್ರೋತ್ಸಾಹಿಸಲು ವಾರ್ಷಿಕ ₹2,000 ರಿಂದ ₹11,000 ವರೆಗೆ ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ನೀಡುತ್ತದೆ. ಜಾತಿ ಅಥವಾ ಆದಾಯದ ಮಿತಿಯಿಲ್ಲದೆ ಎಲ್ಲಾ ವರ್ಗದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ (ಹೆಣ್ಣುಮಕ್ಕಳಿಗೆ ಹೆಚ್ಚುವರಿ ದರ) ಇದು ಲಭ್ಯವಿದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Farmer Parent (FRUITS ID) / Agri-Labourer",
          kn: "ಪೋಷಕರ ಕೃಷಿ ಭೂಮಿ (FRUITS ID) ಅರ್ಹತೆ",
        },
        description: {
          en: "Student must be a permanent resident of Karnataka whose parent/guardian holds agricultural land in Karnataka registered in the FRUITS portal (Farmer Registration and Unified Beneficiary Information System), or belongs to an eligible agricultural labourer family per notified guidelines.",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ತಂದೆ ಅಥವಾ ತಾಯಿ ಕರ್ನಾಟಕದಲ್ಲಿ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿದ್ದು FRUITS ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಾಯಿತ FRUITS ID ಹೊಂದಿರಬೇಕು (ಹಾಗೂ ಅಧಿಸೂಚಿತ ಕೃಷಿ ಕೂಲಿಕಾರ್ಮಿಕ ಕುಟುಂಬಗಳಿಗೂ ಅನ್ವಯ).",
        },
      },
      {
        label: {
          en: "Courses & Annual Scholarship Rates",
          kn: "ಕೋರ್ಸ್‌ಗಳು ಮತ್ತು ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮೊತ್ತ",
        },
        description: {
          en: "Class 8–10 (Girls only): ₹2,000 | PUC / ITI / Diploma: ₹2,500 (Boys), ₹3,000 (Girls) | Degree (BA/BSc/BCom/BCA/BBA): ₹5,000 (Boys), ₹5,500 (Girls) | LLB / Paramedical / Nursing / Pharmacy: ₹7,500 (Boys), ₹8,000 (Girls) | MBBS, BE/BTech, Agri/Vet & PG: ₹10,000 (Boys), ₹11,000 (Girls).",
          kn: "8–10ನೇ ತರಗತಿ (ಬಾಲಕಿಯರು): ₹2,000 | ಪಿಯುಸಿ/ಐಟಿಐ/ಡಿಪ್ಲೊಮಾ: ₹2,500 (ಬಾಲಕರು), ₹3,000 (ಬಾಲಕಿಯರು) | ಪದವಿ: ₹5,000 / ₹5,500 | ಎಲ್‌ಎಲ್‌ಬಿ/ನರ್ಸಿಂಗ್/ಫಾರ್ಮಸಿ: ₹7,500 / ₹8,000 | MBBS, ಇಂಜಿನಿಯರಿಂಗ್, ಕೃಷಿ ಮತ್ತು ಪಿಜಿ: ₹10,000 (ಬಾಲಕರು), ₹11,000 (ಬಾಲಕಿಯರು).",
        },
      },
      {
        label: {
          en: "No Caste / Income Bar (Clubbing Allowed)",
          kn: "ಜಾತಿ/ಆದಾಯ ಮಿತಿಯಿಲ್ಲ (ಇತರೆ ಸ್ಕಾಲರ್‌ಶಿಪ್‌ಗಳೊಂದಿಗೆ ಲಭ್ಯ)",
        },
        description: {
          en: "Applicable to all categories (General, OBC, SC, ST, Minority) with no income limit. Eligible even if receiving another state/central scholarship, for up to 2 years per course level.",
          kn: "ಎಲ್ಲಾ ಜಾತಿ/ವರ್ಗದವರಿಗೆ ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ ಲಭ್ಯವಿದೆ. ಬೇರೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪಡೆಯುತ್ತಿದ್ದರೂ ಸಹ ರೈತ ವಿದ್ಯಾನಿಧಿಗೆ ಅರ್ಹರಿರುತ್ತಾರೆ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Parent's FRUITS ID (FID Number)",
          kn: "ಪೋಷಕರ FRUITS ಗುರುತಿನ ಸಂಖ್ಯೆ (FID)",
        },
        notes: {
          en: "Farmer Registration ID obtained from Raitha Samparka Kendra / FRUITS portal.",
          kn: "ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ ಅಥವಾ FRUITS ಪೋರ್ಟಲ್‌ನಿಂದ ಪಡೆದ ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ.",
        },
      },
      {
        name: {
          en: "Student & Parent Aadhaar Cards",
          kn: "ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಪೋಷಕರ ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "Student Aadhaar must match FRUITS / Kutumba family mapping and bank account.",
          kn: "FRUITS / ಕುಟುಂಬ ಡೇಟಾಬೇಸ್ ಹಾಗೂ ಬ್ಯಾಂಕ್ ಖಾತೆಯೊಂದಿಗೆ ಹೊಂದಾಣಿಕೆಯಾಗಬೇಕು.",
        },
      },
      {
        name: {
          en: "SSLC Reg No / SATS ID / College UUCMS Registration No",
          kn: "SSLC ಸಂಖ್ಯೆ / SATS ID / ಕಾಲೇಜು UUCMS ನೋಂದಣಿ ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "Current academic year admission/enrolment verification.",
          kn: "ಪ್ರಸ್ತುತ ಶೈಕ್ಷಣಿಕ ವರ್ಷದ ದಾಖಲಾತಿ ದೃಢೀಕರಣಕ್ಕಾಗಿ.",
        },
      },
      {
        name: {
          en: "Previous Year Marks Card & Bonafide Proof",
          kn: "ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ",
        },
        notes: {
          en: "Must have passed previous qualifying exam (distance/correspondence courses ineligible).",
          kn: "ದೂರಶಿಕ್ಷಣ/ಅಂಚೆ ತೆರಪಿನ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ; ನಿಯಮಿತ ಕೋರ್ಸ್ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "NPCI / Aadhaar-Seeded Student Bank Passbook",
          kn: "NPCI / ಆಧಾರ್ ಜೋಡಣೆಯಾದ ವಿದ್ಯಾರ್ಥಿ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್",
        },
        notes: {
          en: "Required for automatic DBT credit under Raitha Vidya Nidhi.",
          kn: "DBT ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪಡೆಯಲು ಸಕ್ರಿಯ NPCI ಖಾತೆ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Ensure Parent Has FRUITS ID & Student Is Linked",
          kn: "ಪೋಷಕರ FRUITS ID ಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಜೋಡಣೆ ಖಚಿತಪಡಿಸಿ",
        },
        description: {
          en: "Verify at your nearest Raitha Samparka Kendra (RSK) or fruits.karnataka.gov.in that your parent's RTC/land record is linked with a FRUITS ID (FID) and family member Aadhaar.",
          kn: "ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) ಅಥವಾ fruits.karnataka.gov.in ನಲ್ಲಿ ಪೋಷಕರ ಪಹಣಿಗೆ FRUITS ID (FID) ರಚನೆಯಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Apply on SSP Portal Under Department of Agriculture",
          kn: "SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕೃಷಿ ಇಲಾಖೆ ವಿಭಾಗದಡಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Log in to ssp.postmatric.karnataka.gov.in (or ssp.karnataka.gov.in for Class 8–10 girls), select Raitha Vidya Nidhi, and enter your parent's FRUITS ID.",
          kn: "ssp.postmatric.karnataka.gov.in (ಅಥವಾ 8–10ನೇ ತರಗತಿ ಬಾಲಕಿಯರಿಗೆ ssp.karnataka.gov.in) ನಲ್ಲಿ ಲಾಗಿನ್ ಆಗಿ ಪೋಷಕರ FRUITS ID ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Verify Academic Data & Submit for Auto-DBT",
          kn: "ಶೈಕ್ಷಣಿಕ ವಿವರ ದೃಢೀಕರಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Confirm SATS/UUCMS college verification and submit. Subsequent year renewals are often auto-processed once college enrolment is updated on SSP.",
          kn: "SATS/UUCMS ಮೂಲಕ ವ್ಯಾಸಂಗ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಸಲ್ಲಿಸಿ; ನಂತರದ ವರ್ಷಗಳಲ್ಲಿ ಕಾಲೇಜು ದೃಢೀಕರಣದೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನವೀಕರಣಗೊಳ್ಳುತ್ತದೆ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Raitha Vidya Nidhi applies only to full-time regular students; distance education, part-time, and supplementary repeaters are not eligible.",
        kn: "ನಿಯಮಿತ (Regular) ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ; ದೂರಶಿಕ್ಷಣ ಅಥವಾ ಅನುತ್ತೀರ್ಣರಾದವರಿಗೆ ಲಭ್ಯವಿಲ್ಲ.",
      },
      {
        en: "Even General category farmer families qualify — no caste or income certificate is required solely for Raitha Vidya Nidhi if FRUITS ID is verified.",
        kn: "ಸಾಮಾನ್ಯ ವರ್ಗದ ರೈತರ ಮಕ್ಕಳೂ ಅರ್ಹರು; FRUITS ID ಇದ್ದರೆ ಜಾತಿ/ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಕಡ್ಡಾಯವಲ್ಲ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Raitha Samparka Kendra (for FRUITS ID linking), Grama One, Karnataka One, and Bapuji Seva Kendra.",
        kn: "ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (FRUITS ID ಜೋಡಣೆಗಾಗಿ), ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್ ಮತ್ತು ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರ.",
      },
      helpline: "1902 (SSP Helpline) | 1800-425-3553 (Krishi / Raitha Helpline)",
    },
    officialPortalUrl: "https://ssp.postmatric.karnataka.gov.in",
    officialPortalName: {
      en: "SSP Karnataka — Raitha Vidya Nidhi",
      kn: "SSP ಕರ್ನಾಟಕ — ರೈತ ವಿದ್ಯಾನಿಧಿ",
    },
    source: {
      name: {
        en: "Department of Agriculture, Government of Karnataka",
        kn: "ಕೃಷಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
      },
      url: "https://raitamitra.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["raitha vidya nidhi", "farmer scholarship", "FRUITS ID", "agriculture", "SSP", "girls incentive"],
      kn: ["ರೈತ ವಿದ್ಯಾನಿಧಿ", "ರೈತರ ಮಕ್ಕಳು", "FRUITS ID", "ವಿದ್ಯಾರ್ಥಿವೇತನ", "ಕೃಷಿ ಇಲಾಖೆ"],
    },
  },
  {
    id: "21",
    slug: "prize-money-scholarship-karnataka",
    title: {
      en: "Karnataka Prize Money Scholarship (Merit Incentive — SC/ST Toppers)",
      kn: "ಕರ್ನಾಟಕ ಪ್ರೋತ್ಸಾಹಧನ / ಪ್ರೈಜ್ ಮನಿ ವಿದ್ಯಾರ್ಥಿವೇತನ (SC/ST ಪ್ರಥಮ ಶ್ರೇಣಿ)",
    },
    category: "education",
    shortDescription: {
      en: "One-time merit cash award (₹7,000–₹35,000) for Karnataka SC/ST students passing SSLC, PUC, Diploma, Degree or PG in First Class on first attempt.",
      kn: "SSLC, PUC, ಡಿಪ್ಲೊಮಾ, ಪದವಿ ಅಥವಾ ಸ್ನಾತಕೋತ್ತರ ಪರೀಕ್ಷೆಯನ್ನು ಮೊದಲ ಪ್ರಯತ್ನದಲ್ಲಿ ಪ್ರಥಮ ದರ್ಜೆಯಲ್ಲಿ ಉತ್ತೀರ್ಣರಾದ SC/ST ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಒಂದು ಬಾರಿಯ ಪ್ರೋತ್ಸಾಹಧನ.",
    },
    fullDescription: {
      en: "Implemented by the Karnataka Social Welfare Department (SC) and Tribal Welfare Department (ST), the Prize Money Scholarship (Protsahadhana) awards a one-time merit cash incentive directly to SC/ST students who clear SSLC, II PUC, Polytechnic Diploma, Undergraduate Degree, Post-Graduate, or Professional (Engineering/Medical/Agri) examinations in the first attempt with First Class marks (60%+).",
      kn: "ಕರ್ನಾಟಕ ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆ (SC) ಮತ್ತು ಪರಿಶಿಷ್ಟ ಪಂಗಡಗಳ ಕಲ್ಯಾಣ ಇಲಾಖೆಯು (ST) SSLC, ದ್ವಿತೀಯ ಪಿಯುಸಿ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಪಿಜಿ ಹಾಗೂ ಇಂಜಿನಿಯರಿಂಗ್/ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆಗಳನ್ನು ಮೊದಲ ಪ್ರಯತ್ನದಲ್ಲೇ ಪ್ರಥಮ ದರ್ಜೆಯಲ್ಲಿ (60%+) ಉತ್ತೀರ್ಣರಾದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪ್ರೋತ್ಸಾಹಧನ (Prize Money) ನೀಡುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Category & Karnataka Domicile",
          kn: "ಪ್ರವರ್ಗ ಮತ್ತು ನಿವಾಸ",
        },
        description: {
          en: "Must belong to Scheduled Caste (SC) or Scheduled Tribe (ST) and be a permanent resident who studied the qualifying course in a recognised institution in Karnataka.",
          kn: "ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ಅಥವಾ ಪರಿಶಿಷ್ಟ ಪಂಗಡಕ್ಕೆ (ST) ಸೇರಿರಬೇಕು ಮತ್ತು ಕರ್ನಾಟಕದ ಮಾನ್ಯತೆ ಪಡೆದ ಸಂಸ್ಥೆಯಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "First Class on First Attempt",
          kn: "ಮೊದಲ ಪ್ರಯತ್ನದಲ್ಲಿ ಪ್ರಥಮ ದರ್ಜೆ",
        },
        description: {
          en: "Must have passed SSLC (where applicable per board/dept cycle), II PUC, 3-year Diploma, Degree, PG, or Professional exams in First Class (generally ≥60% aggregate) on the very first attempt.",
          kn: "ಅರ್ಹತಾ ಪರೀಕ್ಷೆಯನ್ನು (II PUC, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಪಿಜಿ ಇತ್ಯಾದಿ) ಮೊದಲ ಪ್ರಯತ್ನದಲ್ಲೇ ಕನಿಷ್ಠ ಶೇ. 60% ಅಥವಾ ಪ್ರಥಮ ದರ್ಜೆಯಲ್ಲಿ ಉತ್ತೀರ್ಣರಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Incentive Slabs (Illustrative Official Tiers)",
          kn: "ಪ್ರೋತ್ಸಾಹಧನದ ಮೊತ್ತದ ಹಂತಗಳು",
        },
        description: {
          en: "II PUC / Diploma: ₹20,000 | Undergraduate Degree (BA/BSc/BCom/etc.): ₹25,000 | Post-Graduation (MA/MSc/MCom): ₹30,000 | Professional Courses (BE/BTech/MBBS/BDS/Agri): ₹35,000 (SSLC toppers covered per annual notification).",
          kn: "II PUC / ಡಿಪ್ಲೊಮಾ: ₹20,000 | ಪದವಿ: ₹25,000 | ಸ್ನಾತಕೋತ್ತರ (PG): ₹30,000 | ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳು (BE/MBBS/Agri): ₹35,000 (SSLC ಅಧಿಸೂಚನೆಯಂತೆ ಪ್ರತ್ಯೇಕ ಮೊತ್ತ).",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Qualifying Marks Card (All Semesters / Consolidated)",
          kn: "ಅರ್ಹತಾ ಪರೀಕ್ಷೆಯ ಅಂಕಪಟ್ಟಿ (ಎಲ್ಲಾ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
        },
        notes: {
          en: "Must clearly establish passing in First Class in a single first attempt.",
          kn: "ಮೊದಲ ಪ್ರಯತ್ನದಲ್ಲಿ ಪ್ರಥಮ ದರ್ಜೆ ಉತ್ತೀರ್ಣವಾಗಿರುವುದನ್ನು ದೃಢೀಕರಿಸುವ ಅಂಕಪಟ್ಟಿ.",
        },
      },
      {
        name: {
          en: "Student Aadhaar Card",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "For e-KYC and Aadhaar-linked DBT verification.",
          kn: "ಇ-ಕೆವೈಸಿ ಮತ್ತು ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ ಪರಿಶೀಲನೆಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Caste Certificate (Valid RD Number)",
          kn: "ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಮಾನ್ಯ RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Valid SC or ST certificate issued by Revenue Department.",
          kn: "ಕಂದಾಯ ಇಲಾಖೆಯಿಂದ ಪಡೆದ SC ಅಥವಾ ST ಪ್ರಮಾಣಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Study / Bonafide Certificate & Passport Photo",
          kn: "ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಪಾಸ್‌ಪೋರ್ಟ್ ಭಾವಚಿತ್ರ",
        },
        notes: {
          en: "Attested by the institution Head/Principal where the exam was passed.",
          kn: "ಪರೀಕ್ಷೆ ಬರೆದ ಕಾಲೇಜಿನ ಪ್ರಾಂಶುಪಾಲರಿಂದ ದೃಢೀಕರಿಸಿದ ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ.",
        },
      },
      {
        name: {
          en: "NPCI / Aadhaar-Seeded Bank Passbook",
          kn: "NPCI / ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್",
        },
        notes: {
          en: "Front page showing IFSC and student account number.",
          kn: "IFSC ಕೋಡ್ ಮತ್ತು ಖಾತೆ ಸಂಖ್ಯೆ ಇರುವ ಪಾಸ್‌ಬುಕ್ ಮುಖಪುಟ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Visit Social Welfare / Tribal Welfare Prize Money Portal",
          kn: "ಸಮಾಜ ಕಲ್ಯಾಣ / ಪರಿಶಿಷ್ಟ ಪಂಗಡ ಪ್ರೋತ್ಸಾಹಧನ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
        },
        description: {
          en: "Open swdservices.karnataka.gov.in (for SC) or twd.karnataka.gov.in (for ST) after final qualifying results are declared.",
          kn: "ಫಲಿತಾಂಶ ಪ್ರಕಟವಾದ ನಂತರ swdservices.karnataka.gov.in (SC) ಅಥವಾ twd.karnataka.gov.in (ST) ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Enter Aadhaar, Caste RD & College / Exam Registration Details",
          kn: "ಆಧಾರ್, ಜಾತಿ RD ಮತ್ತು ಪರೀಕ್ಷಾ ನೋಂದಣಿ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",
        },
        description: {
          en: "Complete Aadhaar authentication, enter your SSLC/PUC/University Roll Number, passing month/year, percentage, and bank IFSC details.",
          kn: "ಆಧಾರ್ ದೃಢೀಕರಣ ಮಾಡಿ ಪರೀಕ್ಷಾ ನೋಂದಣಿ ಸಂಖ್ಯೆ, ಉತ್ತೀರ್ಣರಾದ ವರ್ಷ, ಶೇಕಡಾವಾರು ಅಂಕಗಳು ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರ ನಮೂದಿಸಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Upload Documents & Submit to Taluk/District SWD Office",
          kn: "ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ತಾಲ್ಲೂಕು ಕಲ್ಯಾಣ ಕಚೇರಿಗೆ ಪ್ರಿಂಟ್ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Upload clear PDFs/scans of marks cards and caste certificate, submit online, and submit the signed acknowledgement printout with self-attested copies to your Taluk Social Welfare / Tribal Welfare Officer for verification.",
          kn: "ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಸಲ್ಲಿಸಿ; ಸ್ವೀಕೃತಿ ಪತ್ರದ ಪ್ರಿಂಟ್‌ಔಟ್ ಅನ್ನು ತಾಲ್ಲೂಕು ಸಮಾಜ/ಬುಡಕಟ್ಟು ಕಲ್ಯಾಣ ಅಧಿಕಾರಿ ಕಚೇರಿಗೆ ನೀಡಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "No family income limit applies for Karnataka SC/ST Prize Money Scholarship — eligibility is purely based on first-attempt First Class merit.",
        kn: "ಪ್ರೋತ್ಸಾಹಧನಕ್ಕೆ ಕುಟುಂಬದ ಆದಾಯ ಮಿತಿ ಅನ್ವಯಿಸುವುದಿಲ್ಲ — ಮೊದಲ ಪ್ರಯತ್ನದ ಪ್ರಥಮ ದರ್ಜೆ ಅಂಕಗಳು ಮಾತ್ರ ಮಾನದಂಡ.",
      },
      {
        en: "Check the strict annual deadline on SWD/TWD portal; late applications after window closure are generally not accepted.",
        kn: "ಇಲಾಖೆಯು ನಿಗದಿಪಡಿಸುವ ಕೊನೆಯ ದಿನಾಂಕದೊಳಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಕಡ್ಡಾಯ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Taluk Assistant Director Social Welfare / Tribal Welfare Office, Karnataka One, Grama One.",
        kn: "ತಾಲ್ಲೂಕು ಸಮಾಜ ಕಲ್ಯಾಣ / ಪರಿಶಿಷ್ಟ ವರ್ಗಗಳ ಕಲ್ಯಾಣ ಕಚೇರಿ, ಕರ್ನಾಟಕ ಒನ್, ಗ್ರಾಮ ಒನ್.",
      },
      helpline: "SWD: 9482300400 / 080-22634300 | Tribal Welfare: 080-22261702",
    },
    officialPortalUrl: "https://swdservices.karnataka.gov.in",
    officialPortalName: {
      en: "Karnataka Social Welfare Portal (Prize Money)",
      kn: "ಕರ್ನಾಟಕ ಸಮಾಜ ಕಲ್ಯಾಣ ಪೋರ್ಟಲ್ (ಪ್ರೋತ್ಸಾಹಧನ)",
    },
    source: {
      name: {
        en: "Social Welfare Department & Tribal Welfare Department, Karnataka",
        kn: "ಸಮಾಜ ಕಲ್ಯಾಣ ಮತ್ತು ಪರಿಶಿಷ್ಟ ಪಂಗಡಗಳ ಕಲ್ಯಾಣ ಇಲಾಖೆ, ಕರ್ನಾಟಕ",
      },
      url: "https://swd.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["prize money", "protsahadhana", "merit scholarship", "SC", "ST", "first class", "PUC", "degree", "PG"],
      kn: ["ಪ್ರೋತ್ಸಾಹಧನ", "ಪ್ರೈಜ್ ಮನಿ", "ಪ್ರಥಮ ದರ್ಜೆ", "SC", "ST", "ಪಿಯುಸಿ", "ಪದವಿ"],
    },
  },
  {
    id: "22",
    slug: "klwb-student-scholarship-karnataka",
    title: {
      en: "Karnataka Labour Welfare Board Educational Assistance (KLWB Scholarship)",
      kn: "ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಮಂಡಳಿ ಶೈಕ್ಷಣಿಕ ಸಹಾಯಧನ (ಕಾರ್ಮಿಕರ ಮಕ್ಕಳಿಗೆ)",
    },
    category: "education",
    shortDescription: {
      en: "Annual scholarship via KLWB (klwbapps.karnataka.gov.in) for children of organized-sector workers from Class 8 through Degree, Engineering, Medical & PG.",
      kn: "ಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರ ಮಕ್ಕಳಿಗೆ (8ನೇ ತರಗತಿಯಿಂದ ಪದವಿ, ಇಂಜಿನಿಯರಿಂಗ್, ವೈದ್ಯಕೀಯ ಮತ್ತು ಪಿಜಿವರೆಗೆ) KLWB ವತಿಯಿಂದ ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
    },
    fullDescription: {
      en: "The Karnataka Labour Welfare Board (KLWB) provides annual educational scholarships for children of workers employed in registered factories, shops, commercial establishments, plantations, and motor transport undertakings that remit Labour Welfare Fund (LWF) contributions. Coverage spans High School (Classes 8–10), PUC, ITI, Diploma, Degree, Engineering, Medical, and Post-Graduate studies.",
      kn: "ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಮಂಡಳಿಯು (KLWB) ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ನಿಧಿಗೆ (LWF) ವಂತಿಗೆ ಪಾವತಿಸುವ ನೋಂದಾಯಿತ ಕಾರ್ಖಾನೆಗಳು, ಅಂಗಡಿ/ವಾಣಿಜ್ಯ ಸಂಸ್ಥೆಗಳು, ತೋಟಗಳು ಮತ್ತು ಸಾರಿಗೆ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಕೆಲಸ ಮಾಡುವ ಕಾರ್ಮಿಕರ ಮಕ್ಕಳಿಗೆ 8ನೇ ತರಗತಿಯಿಂದ ಪಿಜಿವರೆಗೆ ವಾರ್ಷಿಕ ಶೈಕ್ಷಣಿಕ ಸಹಾಯಧನ ನೀಡುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Parent's LWF-Contributing Employment",
          kn: "ಪೋಷಕರ ಉದ್ಯೋಗ ಮತ್ತು LWF ವಂತಿಗೆ ಅರ್ಹತೆ",
        },
        description: {
          en: "Parent/guardian must work in a Karnataka establishment registered under the Karnataka Labour Welfare Fund Act with annual LWF contribution duly paid by the employer.",
          kn: "ತಂದೆ/ತಾಯಿ ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ನಿಧಿ ಕಾಯ್ದೆಯಡಿ ನೋಂದಾಯಿತ ಸಂಸ್ಥೆಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದು, ಉದ್ಯೋಗದಾತರು ವಂತಿಗೆ (LWF) ಪಾವತಿಸಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Monthly Wage Limit & Family Cap",
          kn: "ಮಾಸಿಕ ವೇತನ ಮಿತಿ ಮತ್ತು ಕುಟುಂಬದ ಮಿತಿ",
        },
        description: {
          en: "Applicable to workers drawing monthly wages within the prescribed KLWB cap (generally up to ₹35,000/month per board notification). Maximum 2 children per worker family may receive assistance.",
          kn: "ಮಂಡಳಿಯ ಅಧಿಸೂಚಿತ ಮಾಸಿಕ ವೇತನ ಮಿತಿಯೊಳಗಿರುವ (ಸಾಮಾನ್ಯವಾಗಿ ₹35,000 ವರೆಗೆ) ಕಾರ್ಮಿಕರಿಗೆ ಹಾಗೂ ಕುಟುಂಬದ ಗರಿಷ್ಠ 2 ಮಕ್ಕಳಿಗೆ ಮಾತ್ರ ಲಭ್ಯ.",
        },
      },
      {
        label: {
          en: "Minimum Academic Marks",
          kn: "ಕನಿಷ್ಠ ಶೈಕ್ಷಣಿಕ ಅಂಕಗಳು",
        },
        description: {
          en: "Student must have passed the previous class with at least 50% marks (General/OBC) or 45% marks (SC/ST) in a recognised institution in Classes 8–10, PUC, ITI, Diploma, UG, PG, or Professional courses.",
          kn: "ಹಿಂದಿನ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಸಾಮಾನ್ಯ/OBC ವಿದ್ಯಾರ್ಥಿಗಳು ಕನಿಷ್ಠ ಶೇ. 50% ಹಾಗೂ SC/ST ವಿದ್ಯಾರ್ಥಿಗಳು ಕನಿಷ್ಠ ಶೇ. 45% ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿರಬೇಕು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Employer Employment Certificate & LWF Payment Receipt",
          kn: "ಉದ್ಯೋಗದಾತರ ಸೇವಾ ದೃಢೀಕರಣ ಪತ್ರ ಮತ್ತು LWF ಪಾವತಿ ರಸೀದಿ",
        },
        notes: {
          en: "Certifying monthly salary, worker ID/PF/ESI details, and LWF contribution remitted.",
          kn: "ಕಾರ್ಮಿಕರ ಮಾಸಿಕ ವೇತನ ಮತ್ತು LWF ವಂತಿಗೆ ಪಾವತಿಯನ್ನು ದೃಢೀಕರಿಸುವ ಸಂಸ್ಥೆಯ ಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Student & Worker Parent Aadhaar Cards",
          kn: "ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಕಾರ್ಮಿಕ ಪೋಷಕರ ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "For identity and OTP authentication on KLWB portal.",
          kn: "ಗುರುತು ಮತ್ತು KLWB ಪೋರ್ಟಲ್ ಲಾಗಿನ್‌ಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Previous Academic Marks Card",
          kn: "ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ",
        },
        notes: {
          en: "Proving ≥50% (General) or ≥45% (SC/ST) score.",
          kn: "ಕನಿಷ್ಠ ಶೇ. 50% (ಸಾಮಾನ್ಯ) / ಶೇ. 45% (SC/ST) ಅಂಕಗಳ ಪುರಾವೆ.",
        },
      },
      {
        name: {
          en: "School/College Fee Receipt & Bonafide Study Certificate",
          kn: "ಶಾಲಾ/ಕಾಲೇಜು ಶುಲ್ಕ ರಸೀದಿ ಮತ್ತು ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ",
        },
        notes: {
          en: "Signed/sealed by Principal or Head of Institution for current academic year.",
          kn: "ಪ್ರಸ್ತುತ ಸಾಲಿನ ಪ್ರವೇಶ ಮತ್ತು ಶುಲ್ಕ ಪಾವತಿಯನ್ನು ದೃಢೀಕರಿಸುವ ಪ್ರಾಂಶುಪಾಲರ ಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Income Certificate & Caste Certificate (if SC/ST)",
          kn: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (SC/ST ಆದಲ್ಲಿ)",
        },
        notes: {
          en: "Caste certificate mandatory if claiming 45% minimum mark relaxation.",
          kn: "ಶೇ. 45% ಅಂಕ ರಿಯಾಯಿತಿ ಪಡೆಯಲು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Student Bank Passbook (Aadhaar-Seeded)",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಜೋಡಣೆ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್",
        },
        notes: {
          en: "With clear account number and IFSC code for DBT credit.",
          kn: "DBT ಹಣ ಜಮೆಯಾಗಲು IFSC ಮತ್ತು ಖಾತೆ ಸಂಖ್ಯೆ ಇರುವ ಪಾಸ್‌ಬುಕ್.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Obtain Employer Attestation & LWF Details",
          kn: "ಉದ್ಯೋಗದಾತರಿಂದ ವೇತನ ಮತ್ತು LWF ವಂತಿಗೆ ವಿವರ ಪಡೆಯಿರಿ",
        },
        description: {
          en: "Collect the Worker Certificate / LWF registration number and salary slip from the parent's HR/employer before opening the portal.",
          kn: "ಪೋಷಕರ ಕಚೇರಿ/HR ವಿಭಾಗದಿಂದ ಸಂಸ್ಥೆಯ LWF ನೋಂದಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ವೇತನ ದೃಢೀಕರಣ ಪತ್ರ ಪಡೆಯಿರಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Register & Apply on KLWB Portal",
          kn: "KLWB ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Visit klwbapps.karnataka.gov.in, register using student mobile number/email, enter student & parent employment details, and upload attested certificates.",
          kn: "klwbapps.karnataka.gov.in ಗೆ ತೆರಳಿ ನೋಂದಾಯಿಸಿ, ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಪೋಷಕರ ಉದ್ಯೋಗ ವಿವರ ನಮೂದಿಸಿ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Track Verification & DBT Release",
          kn: "ಪರಿಶೀಲನೆ ಮತ್ತು DBT ಪಾವತಿ ಸ್ಥಿತಿ ಗಮನಿಸಿ",
        },
        description: {
          en: "Download the submitted PDF acknowledgement and track Labour Welfare Officer approval on the KLWB portal until scholarship is credited.",
          kn: "ಅರ್ಜಿ ಸ್ವೀಕೃತಿ ಪತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಅಧಿಕಾರಿಯ ಅನುಮೋದನೆ ಹಾಗೂ ಬ್ಯಾಂಕ್ ಜಮೆ ಸ್ಥಿತಿ ಗಮನಿಸಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Also check Building & Other Construction Workers Welfare Board (KBOCWWB) educational assistance on Seva Sindhu if the parent is a registered construction worker instead of an organized-sector LWF employee.",
        kn: "ಪೋಷಕರು ಕಟ್ಟಡ ಕಾರ್ಮಿಕರಾಗಿದ್ದರೆ ಸೇವಾ ಸಿಂಧು ಮೂಲಕ KBOCWWB ಶೈಕ್ಷಣಿಕ ಸಹಾಯಧನ ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.",
      },
      {
        en: "Only one parent needs to be employed in an LWF-covered company; employer must have deposited the annual LWF contribution.",
        kn: "ತಂದೆ ಅಥವಾ ತಾಯಿಯ ಪೈಕಿ ಒಬ್ಬರು LWF ವಂತಿಗೆ ಪಾವತಿಸುವ ಸಂಸ್ಥೆಯಲ್ಲಿ ಉದ್ಯೋಗಿಯಾಗಿದ್ದರೆ ಸಾಕು.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Karnataka Labour Welfare Board Office (Yeshwanthpur, Bengaluru), District Labour Officer / Labour Inspector Office, Karnataka One, Grama One.",
        kn: "ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಮಂಡಳಿ ಕಚೇರಿ, ಜಿಲ್ಲಾ ಕಾರ್ಮಿಕ ಅಧಿಕಾರಿ ಕಚೇರಿ, ಕರ್ನಾಟಕ ಒನ್, ಗ್ರಾಮ ಒನ್.",
      },
      helpline: "080-23570266 (KLWB Office) | 155214 (Karnataka Labour Helpline)",
    },
    officialPortalUrl: "https://klwbapps.karnataka.gov.in",
    officialPortalName: {
      en: "Karnataka Labour Welfare Board Portal",
      kn: "ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಮಂಡಳಿ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Karnataka Labour Welfare Board (Department of Labour)",
        kn: "ಕರ್ನಾಟಕ ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಮಂಡಳಿ (ಕಾರ್ಮಿಕ ಇಲಾಖೆ)",
      },
      url: "https://klwb.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["labour welfare", "KLWB", "workers children scholarship", "factory worker", "LWF", "education aid"],
      kn: ["ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಮಂಡಳಿ", "KLWB", "ಕಾರ್ಮಿಕರ ಮಕ್ಕಳು", "ವಿದ್ಯಾರ್ಥಿವೇತನ", "ಶೈಕ್ಷಣಿಕ ನೆರವು"],
    },
  },
  {
    id: "23",
    slug: "rte-25-admission-karnataka",
    title: {
      en: "Karnataka RTE 25% Free School Admission (LKG & Class 1)",
      kn: "ಕರ್ನಾಟಕ RTE ಶೇ. 25% ಉಚಿತ ಶಾಲಾ ಪ್ರವೇಶ (LKG ಮತ್ತು 1ನೇ ತರಗತಿ)",
    },
    category: "education",
    shortDescription: {
      en: "Apply online via Department of School Education for 25% reserved free seats in neighbourhood private/aided schools under the Right to Education Act.",
      kn: "ಶಿಕ್ಷಣ ಹಕ್ಕು ಕಾಯ್ದೆಯಡಿ (RTE) ಸಮೀಪದ ಖಾಸಗಿ/ಅನುದಾನಿತ ಶಾಲೆಗಳಲ್ಲಿ ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ ಮತ್ತು ವಂಚಿತ ವರ್ಗದ ಮಕ್ಕಳಿಗೆ ಶೇ. 25% ಉಚಿತ ಸೀಟುಗಳು.",
    },
    fullDescription: {
      en: "Under Section 12(1)(c) of the Right to Education (RTE) Act, the Department of School Education & Literacy, Government of Karnataka reserves 25% of entry-level seats (LKG or Class 1) in eligible private unaided and aided neighbourhood schools for children from disadvantaged groups and Economically Weaker Sections (EWS). Tuition fees are reimbursed directly by the Government.",
      kn: "ಉಚಿತ ಮತ್ತು ಕಡ್ಡಾಯ ಶಿಕ್ಷಣ ಹಕ್ಕು ಕಾಯ್ದೆ (RTE) ಸೆಕ್ಷನ್ 12(1)(c) ಅಡಿಯಲ್ಲಿ ಕರ್ನಾಟಕ ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆಯು ಸಮೀಪದ ಖಾಸಗಿ ಶಾಲೆಗಳ LKG ಅಥವಾ 1ನೇ ತರಗತಿಯ ಶೇ. 25% ಸೀಟುಗಳನ್ನು ವಂಚಿತ ಗುಂಪುಗಳು ಮತ್ತು ಆರ್ಥಿಕವಾಗಿ ದುರ್ಬಲ ವರ್ಗದ (EWS) ಮಕ್ಕಳಿಗೆ ಮೀಸಲಿಟ್ಟಿದೆ. ಮಕ್ಕಳ ಶಾಲಾ ಶುಲ್ಕವನ್ನು ಸರ್ಕಾರವೇ ಭರಿಸುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Child's Age Criteria",
          kn: "ಮಗುವಿನ ವಯೋಮಿತಿ",
        },
        description: {
          en: "Must meet the annual RTE age notification cut-off as of June 1: typically 3.5–4.5 years for LKG and 6–7 years for Class 1 (check exact dates in the current year's RTE circular).",
          kn: "ಜೂನ್ 1ಕ್ಕೆ ಅನ್ವಯವಾಗುವಂತೆ ಇಲಾಖಾ ಅಧಿಸೂಚಿತ ವಯೋಮಿತಿ ಹೊಂದಿರಬೇಕು (ಸಾಮಾನ್ಯವಾಗಿ LKG ಗೆ 3.5–4.5 ವರ್ಷ ಮತ್ತು 1ನೇ ತರಗತಿಗೆ 6–7 ವರ್ಷ).",
        },
      },
      {
        label: {
          en: "Disadvantaged & EWS Eligibility",
          kn: "ವಂಚಿತ ಗುಂಪು ಮತ್ತು ಆರ್ಥಿಕವಾಗಿ ದುರ್ಬಲ ವರ್ಗ (EWS)",
        },
        description: {
          en: "Covers SC, ST, Category-1, OBC (income below ₹3.50 Lakh), EWS families (annual income below ₹3.50 Lakh), differently-abled children, orphans, HIV-affected children, migrant children, and children of sanitation workers.",
          kn: "SC, ST, ಪ್ರವರ್ಗ-1, OBC ಮತ್ತು EWS ಕುಟುಂಬಗಳು (ವಾರ್ಷಿಕ ಆದಾಯ ₹3.50 ಲಕ್ಷದೊಳಗೆ), ಅಂಗವಿಕಲ ಮಕ್ಕಳು, ಅನಾಥ ಮಕ್ಕಳು, ವಲಸೆ ಕಾರ್ಮಿಕರ ಮತ್ತು ಪೌರಕಾರ್ಮಿಕರ ಮಕ್ಕಳು ಅರ್ಹರು.",
        },
      },
      {
        label: {
          en: "Neighbourhood Radius Rule",
          kn: "ನೆರೆಹೊರೆ ವ್ಯಾಪ್ತಿ ನಿಯಮ",
        },
        description: {
          en: "The child's residence must fall within the notified neighbourhood ward/gram panchayat radius (typically 1 km to 3 km / up to 5 km depending on rural/urban limits) of the chosen school, and per Karnataka rules applies where nearby govt/aided school availability norms apply.",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಮನೆಯು ಆಯ್ಕೆಮಾಡಿದ ಶಾಲೆಯ ಅಧಿಸೂಚಿತ ವಾರ್ಡ್/ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ (ಸಾಮಾನ್ಯವಾಗಿ 1–5 ಕಿ.ಮೀ ಒಳಗೆ) ಇರಬೇಕು.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Child's Birth Certificate",
          kn: "ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ",
        },
        notes: {
          en: "Official municipal / gram panchayat birth certificate verifying age.",
          kn: "ಮಗುವಿನ ವಯಸ್ಸನ್ನು ದೃಢೀಕರಿಸುವ ಅಧಿಕೃತ ಜನನ ಪ್ರಮಾಣಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Parent's Income & Caste Certificates (RD Numbers)",
          kn: "ಪೋಷಕರ ಆದಾಯ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Income certificate (< ₹3.5 Lakh) mandatory for EWS/OBC; Caste certificate for SC/ST/Cat-1.",
          kn: "EWS/OBC ಗೆ ₹3.5 ಲಕ್ಷದೊಳಗಿನ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು SC/ST/Cat-1 ಗೆ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Child & Parent Aadhaar Cards",
          kn: "ಮಗು ಮತ್ತು ಪೋಷಕರ ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "Used for deduplication, address check, and Aadhaar OTP.",
          kn: "ಗುರುತು ಮತ್ತು ವಿಳಾಸ ಪರಿಶೀಲನೆ ಹಾಗೂ OTP ಗಾಗಿ.",
        },
      },
      {
        name: {
          en: "Residential / Neighbourhood Address Proof",
          kn: "ವಾಸಸ್ಥಳ / ನೆರೆಹೊರೆ ವಿಳಾಸ ಪುರಾವೆ",
        },
        notes: {
          en: "Aadhaar, Ration Card, Voter ID, or Driving Licence showing ward/gram panchayat.",
          kn: "ವಾರ್ಡ್ ಅಥವಾ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವಿಳಾಸವಿರುವ ರೇಷನ್ ಕಾರ್ಡ್ / ಮತದಾರರ ಚೀಟಿ / ಆಧಾರ್.",
        },
      },
      {
        name: {
          en: "Special Category Proof & Child Passport Photo",
          kn: "ವಿಶೇಷ ಪ್ರವರ್ಗ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಮಗುವಿನ ಭಾವಚಿತ್ರ",
        },
        notes: {
          en: "Disability UDID / Medical Certificate or Orphan/Sanitation worker certificate if applicable.",
          kn: "ವಿಶೇಷ ಚೇತನ/ಅನಾಥ/ಪೌರಕಾರ್ಮಿಕ ಮಕ್ಕಳ ವರ್ಗಕ್ಕೆ ಸಂಬಂಧಪಟ್ಟ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯಿಸಿದಲ್ಲಿ).",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Check Neighbourhood Eligible Schools List",
          kn: "ನೆರೆಹೊರೆಯ ಅರ್ಹ ಶಾಲೆಗಳ ಪಟ್ಟಿ ಪರಿಶೀಲಿಸಿ",
        },
        description: {
          en: "Visit schooleducation.karnataka.gov.in during the RTE admission window and check the list of mapped private schools and seat vacancies in your ward/GP.",
          kn: "schooleducation.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ ನಿಮ್ಮ ವಾರ್ಡ್/ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯ RTE ಅರ್ಹ ಶಾಲೆಗಳು ಮತ್ತು ಸೀಟುಗಳ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Submit Online RTE Application",
          kn: "ಆನ್‌ಲೈನ್ RTE ಅರ್ಜಿ ಭರ್ತಿ ಮಾಡಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Enter child's details, Aadhaar, Caste/Income RD numbers, residential GPS/ward details, and select up to preferred eligible schools (you can also apply at BEO office, Karnataka One, or Grama One).",
          kn: "ಮಗುವಿನ ವಿವರ, ಆಧಾರ್, ಜಾತಿ/ಆದಾಯ RD ಸಂಖ್ಯೆ ಹಾಗೂ ಆದ್ಯತೆಯ ಶಾಲೆಗಳನ್ನು ನಮೂದಿಸಿ ಸಲ್ಲಿಸಿ (BEO ಕಚೇರಿ ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಮೂಲಕವೂ ಸಲ್ಲಿಸಬಹುದು).",
        },
      },
      {
        step: 3,
        title: {
          en: "Verify Documents, Lottery & Complete Admission",
          kn: "ದಾಖಲೆ ಪರಿಶೀಲನೆ, ಲಾಟರಿ ಆಯ್ಕೆ ಮತ್ತು ಶಾಲಾ ಪ್ರವೇಶ ಪಡೆಯಿರಿ",
        },
        description: {
          en: "Wait for BEO document verification and the transparent online lottery round; if allotted a seat, report to the allotted school with original documents before the due date.",
          kn: "BEO ದಾಖಲೆ ಪರಿಶೀಲನೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ಲಾಟರಿ ಫಲಿತಾಂಶದ ನಂತರ ಸೀಟು ಹಂಚಿಕೆಯಾದ ಶಾಲೆಗೆ ಮೂಲ ದಾಖಲೆಗಳೊಂದಿಗೆ ತೆರಳಿ ಪ್ರವೇಶ ಪಡೆಯಿರಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Apply carefully with accurate ward/village location — mismatch between Aadhaar/address proof and selected neighbourhood school leads to verification rejection.",
        kn: "ವಿಳಾಸ ಪುರಾವೆಯಲ್ಲಿರುವ ವಾರ್ಡ್/ಗ್ರಾಮಕ್ಕೆ ತಕ್ಕಂತೆ ಶಾಲೆಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ; ತಪ್ಪಾದ ವಿಳಾಸ ನಮೂದಿಸಿದರೆ ಅರ್ಜಿ ತಿರಸ್ಕೃತವಾಗಬಹುದು.",
      },
      {
        en: "Private schools cannot demand tuition fees or donation for RTE 25% allotted seats.",
        kn: "RTE ಶೇ. 25% ಕೋಟಾದಡಿ ಆಯ್ಕೆಯಾದ ಮಕ್ಕಳಿಂದ ಶಾಲೆಗಳು ಬೋಧನಾ ಶುಲ್ಕ ಅಥವಾ ದೇಣಿಗೆ ಕೇಳುವಂತಿಲ್ಲ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Block Education Officer (BEO) Office, Karnataka One, Bangalore One, Grama One, or Bapuji Seva Kendra.",
        kn: "ಕ್ಷೇತ್ರ ಶಿಕ್ಷಣಾಧಿಕಾರಿ (BEO) ಕಚೇರಿ, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್, ಗ್ರಾಮ ಒನ್.",
      },
      helpline: "1800-425-3456 / 080-22211079 (School Education RTE Helpline)",
    },
    officialPortalUrl: "https://schooleducation.karnataka.gov.in",
    officialPortalName: {
      en: "Department of School Education & Literacy (RTE Portal)",
      kn: "ಶಾಲಾ ಶಿಕ್ಷಣ ಮತ್ತು ಸಾಕ್ಷರತಾ ಇಲಾಖೆ (RTE ಪೋರ್ಟಲ್)",
    },
    source: {
      name: {
        en: "Department of School Education & Literacy, Karnataka",
        kn: "ಶಾಲಾ ಶಿಕ್ಷಣ ಮತ್ತು ಸಾಕ್ಷರತಾ ಇಲಾಖೆ, ಕರ್ನಾಟಕ",
      },
      url: "https://schooleducation.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["RTE", "25% free admission", "LKG", "Class 1", "private school", "EWS", "BEO", "school admission"],
      kn: ["RTE", "ಉಚಿತ ಶಾಲಾ ಪ್ರವೇಶ", "ಖಾಸಗಿ ಶಾಲೆ", "LKG", "1ನೇ ತರಗತಿ", "ಶಿಕ್ಷಣ ಹಕ್ಕು"],
    },
  },
  {
    id: "24",
    slug: "kreis-morarji-desai-school-admission",
    title: {
      en: "Morarji Desai & KREIS Residential School Admission (Class 6)",
      kn: "ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ಮತ್ತು KREIS ವಸತಿ ಶಾಲೆಗಳ ಪ್ರವೇಶ (6ನೇ ತರಗತಿ)",
    },
    category: "education",
    shortDescription: {
      en: "Free quality residential schooling (Classes 6–12) with hostel, meals, uniforms & books via KEA / KREIS entrance test across Karnataka.",
      kn: "ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ, ಕಿತ್ತೂರು ರಾಣಿ ಚೆನ್ನಮ್ಮ ಮತ್ತು ಅಂಬೇಡ್ಕರ್ ವಸತಿ ಶಾಲೆಗಳಲ್ಲಿ 6 ರಿಂದ 12ನೇ ತರಗತಿಯವರೆಗೆ ಉಚಿತ ವಸತಿ ಸಹಿತ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಪ್ರವೇಶ.",
    },
    fullDescription: {
      en: "The Karnataka Residential Educational Institutions Society (KREIS — kreis.karnataka.gov.in), through the Karnataka Examinations Authority (KEA — cetonline.karnataka.gov.in), conducts an annual state-wide entrance test for Class 6 admission into Morarji Desai, Kittur Rani Chennamma (Girls), Dr. B.R. Ambedkar, Atal Bihari Vajpayee, and Indira Gandhi Residential Schools. Selected students receive completely free education, hostel accommodation, nutritious food, uniforms, and textbooks through Class 12.",
      kn: "ಕರ್ನಾಟಕ ವಸತಿ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳ ಸಂಘವು (KREIS) ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರದ (KEA) ಮೂಲಕ ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ, ಕಿತ್ತೂರು ರಾಣಿ ಚೆನ್ನಮ್ಮ, ಡಾ. ಬಿ.ಆರ್. ಅಂಬೇಡ್ಕರ್ ಮತ್ತು ಅಟಲ್ ಬಿಹಾರಿ ವಾಜಪೇಯಿ ವಸತಿ ಶಾಲೆಗಳ 6ನೇ ತರಗತಿ ಪ್ರವೇಶಕ್ಕೆ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ನಡೆಸುತ್ತದೆ. ಆಯ್ಕೆಯಾದವರಿಗೆ 12ನೇ ತರಗತಿಯವರೆಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ಶಿಕ್ಷಣ, ಹಾಸ್ಟೆಲ್, ಊಟ ಮತ್ತು ಸಮವಸ್ತ್ರ ನೀಡಲಾಗುತ್ತದೆ.",
    },
    eligibility: [
      {
        label: {
          en: "Class & Age Limit",
          kn: "ತರಗತಿ ಮತ್ತು ವಯೋಮಿತಿ",
        },
        description: {
          en: "Student must be currently studying in Class 5 in a recognised school in Karnataka during the application year and typically aged between 9 and 13 years.",
          kn: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಶೈಕ್ಷಣಿಕ ವರ್ಷದಲ್ಲಿ ಕರ್ನಾಟಕದ ಮಾನ್ಯತೆ ಪಡೆದ ಶಾಲೆಯಲ್ಲಿ 5ನೇ ತರಗತಿಯಲ್ಲಿ ಕಲಿಯುತ್ತಿರಬೇಕು ಮತ್ತು ವಯಸ್ಸು 9 ರಿಂದ 13 ವರ್ಷದೊಳಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Category & Family Income Limit",
          kn: "ಪ್ರವರ್ಗ ಮತ್ತು ಕುಟುಂಬದ ಆದಾಯ ಮಿತಿ",
        },
        description: {
          en: "Seats are reserved across SC, ST, Cat-1, 2A, 2B, 3A, 3B, and Minority quotas (including 75% rural preference). Family annual income limit is typically up to ₹2,50,000 for SC/ST/Cat-1 and ₹1,00,000 for Cat-2A/2B/3A/3B as per KREIS/KEA prospectus.",
          kn: "SC, ST, ಪ್ರವರ್ಗ-1 (ವಾರ್ಷಿಕ ಆದಾಯ ₹2.50 ಲಕ್ಷದವರೆಗೆ), ಪ್ರವರ್ಗ 2A/2B/3A/3B (₹1.00 ಲಕ್ಷದವರೆಗೆ) ಮತ್ತು ಗ್ರಾಮೀಣ ಮಕ್ಕಳಿಗೆ ವಿಶೇಷ ಮೀಸಲಾತಿ ಲಭ್ಯವಿದೆ.",
        },
      },
      {
        label: {
          en: "Entrance Examination Merit",
          kn: "ಪ್ರವೇಶ ಪರೀಕ್ಷೆಯ ಮೆರಿಟ್",
        },
        description: {
          en: "Selection is strictly based on merit in the offline OMR-based Common Entrance Examination conducted by KEA across taluk/district centres.",
          kn: "ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (KEA) ನಡೆಸುವ OMR ಆಧಾರಿತ ಸಾಮಾನ್ಯ ಪ್ರವೇಶ ಪರೀಕ್ಷೆಯ ಅಂಕಗಳು ಮತ್ತು ಮೀಸಲಾತಿ ಆಧಾರದಲ್ಲಿ ಆಯ್ಕೆ ನಡೆಯುತ್ತದೆ.",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "SATS ID & Class 5 Study / Bonafide Certificate",
          kn: "SATS ಸಂಖ್ಯೆ ಮತ್ತು 5ನೇ ತರಗತಿ ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ",
        },
        notes: {
          en: "Obtained from current school Headmaster (certifying Class 1–5 study in Karnataka).",
          kn: "ಪ್ರಸ್ತುತ ಶಾಲೆಯ ಮುಖ್ಯೋಪಾಧ್ಯಾಯರಿಂದ ಪಡೆದ 1–5ನೇ ತರಗತಿ ವ್ಯಾಸಂಗ ಮತ್ತು SATS ವಿವರ.",
        },
      },
      {
        name: {
          en: "Student Aadhaar Card",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್",
        },
        notes: {
          en: "Mandatory for KEA online application registration.",
          kn: "KEA ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ನೋಂದಣಿಗೆ ಕಡ್ಡಾಯ.",
        },
      },
      {
        name: {
          en: "Caste & Income Certificates (RD Numbers)",
          kn: "ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರಗಳು (RD ಸಂಖ್ಯೆ)",
        },
        notes: {
          en: "Issued by Nadakacheri / Tahsildar for reservation and income verification.",
          kn: "ಮೀಸಲಾತಿ ಮತ್ತು ಆದಾಯ ಮಿತಿ ದೃಢೀಕರಣಕ್ಕಾಗಿ ನಾಡಕಚೇರಿ RD ಸಂಖ್ಯೆ.",
        },
      },
      {
        name: {
          en: "Rural Study Certificate / Special Quota Proof",
          kn: "ಗ್ರಾಮೀಣ ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ / ವಿಶೇಷ ಮೀಸಲಾತಿ ದಾಖಲೆ",
        },
        notes: {
          en: "Required if claiming rural quota, Kannada medium, PwD (UDID), or Devadasi/orphan priority.",
          kn: "ಗ್ರಾಮೀಣ ಮೀಸಲಾತಿ, ಕನ್ನಡ ಮಾಧ್ಯಮ ಅಥವಾ ವಿಶೇಷ ಚೇತನ ಕೋಟಾ ಪಡೆಯಲು ಅಗತ್ಯ.",
        },
      },
      {
        name: {
          en: "Passport-Size Photographs & Parent Signature",
          kn: "ಪಾಸ್‌ಪೋರ್ಟ್ ಭಾವಚಿತ್ರಗಳು ಮತ್ತು ಪೋಷಕರ ಸಹಿ",
        },
        notes: {
          en: "Required for OMR admit card and final school admission.",
          kn: "ಪ್ರವೇಶ ಪತ್ರ (Hall Ticket) ಮತ್ತು ಶಾಲಾ ದಾಖಲಾತಿಗಾಗಿ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Watch for KEA / KREIS Admission Notification (Jan–Feb)",
          kn: "KEA / KREIS ಪ್ರವೇಶ ಅಧಿಸೂಚನೆ ಗಮನಿಸಿ (ಜನವರಿ–ಫೆಬ್ರವರಿ)",
        },
        description: {
          en: "Check cetonline.karnataka.gov.in or kreis.karnataka.gov.in for the annual Class 6 residential school admission circular.",
          kn: "cetonline.karnataka.gov.in ಅಥವಾ kreis.karnataka.gov.in ನಲ್ಲಿ ವಾರ್ಷಿಕ 6ನೇ ತರಗತಿ ಪ್ರವೇಶ ಅಧಿಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Submit Online Application via SATS / KEA or Nearby Residential School",
          kn: "KEA ಪೋರ್ಟಲ್ ಅಥವಾ ಹತ್ತಿರದ ವಸತಿ ಶಾಲೆಯ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        },
        description: {
          en: "Fill the online form using SATS ID, Aadhaar, RD numbers, and preferred residential schools, or apply free with help at any Taluk KREIS/Morarji Desai school.",
          kn: "SATS ID, ಆಧಾರ್, RD ಸಂಖ್ಯೆ ಮತ್ತು ಇಷ್ಟದ ಶಾಲೆಗಳನ್ನು ನಮೂದಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (ತಾಲ್ಲೂಕಿನ ಯಾವುದೇ ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ಶಾಲೆಯಲ್ಲೂ ಉಚಿತ ಸಹಾಯ ಲಭ್ಯ).",
        },
      },
      {
        step: 3,
        title: {
          en: "Appear for Entrance Exam & Complete Counselling",
          kn: "ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಬರೆದು ಕೌನ್ಸೆಲಿಂಗ್‌ನಲ್ಲಿ ಶಾಲೆ ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "Download your KEA Admission Ticket, write the Class 6 OMR exam, check your rank, and complete seat allotment & document verification.",
          kn: "KEA ಹಾಲ್ ಟಿಕೆಟ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ OMR ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ, ಫಲಿತಾಂಶದ ನಂತರ ಕೌನ್ಸೆಲಿಂಗ್‌ನಲ್ಲಿ ಶಾಲೆ ಆಯ್ಕೆಮಾಡಿ ಪ್ರವೇಶ ಪಡೆಯಿರಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Parents can walk into any nearby Morarji Desai or Kittur Rani Chennamma residential school — teachers often assist with free online application entry using SATS ID.",
        kn: "ಹತ್ತಿರದ ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ಅಥವಾ ಕಿತ್ತೂರು ರಾಣಿ ಚೆನ್ನಮ್ಮ ವಸತಿ ಶಾಲೆಯ ಪ್ರಾಂಶುಪಾಲರು/ಶಿಕ್ಷಕರು SATS ID ಬಳಸಿ ಉಚಿತವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ನೆರವಾಗುತ್ತಾರೆ.",
      },
      {
        en: "Students admitted in Class 6 are supported all the way up to Class 10 and often Class 12 (PU Science/Commerce) in upgraded KREIS PU colleges.",
        kn: "6ನೇ ತರಗತಿಗೆ ಪ್ರವೇಶ ಪಡೆದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ 10ನೇ ತರಗತಿ ಮತ್ತು ಉನ್ನತೀಕರಿಸಿದ KREIS ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ 12ನೇ ತರಗತಿವರೆಗೂ ಉಚಿತ ವಸತಿ ಶಿಕ್ಷಣ ದೊರೆಯುತ್ತದೆ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Any Taluk Morarji Desai / Kittur Rani Chennamma / Ambedkar Residential School, District Social Welfare / BCWD Office, or BEO Office.",
        kn: "ಯಾವುದೇ ತಾಲ್ಲೂಕಿನ ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ / ಕಿತ್ತೂರು ರಾಣಿ ಚೆನ್ನಮ್ಮ ವಸತಿ ಶಾಲೆ, ಜಿಲ್ಲಾ ಸಮಾಜ ಕಲ್ಯಾಣ/BCWD ಅಥವಾ BEO ಕಚೇರಿ.",
      },
      helpline: "080-23460460 (KEA Helpline) | 080-22261914 (KREIS)",
    },
    officialPortalUrl: "https://kreis.karnataka.gov.in",
    officialPortalName: {
      en: "KREIS / KEA Residential School Portal",
      kn: "KREIS / KEA ವಸತಿ ಶಾಲಾ ಪ್ರವೇಶ ಪೋರ್ಟಲ್",
    },
    source: {
      name: {
        en: "Karnataka Residential Educational Institutions Society (KREIS) & KEA",
        kn: "ಕರ್ನಾಟಕ ವಸತಿ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳ ಸಂಘ (KREIS) ಮತ್ತು KEA",
      },
      url: "https://cetonline.karnataka.gov.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["Morarji Desai", "KREIS", "residential school", "Class 6", "Kittur Rani Chennamma", "KEA", "free school"],
      kn: ["ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ", "KREIS", "ವಸತಿ ಶಾಲೆ", "6ನೇ ತರಗತಿ", "ಕಿತ್ತೂರು ರಾಣಿ ಚೆನ್ನಮ್ಮ", "ಉಚಿತ ವಸತಿ ಶಿಕ್ಷಣ"],
    },
  },
  {
    id: "25",
    slug: "student-bus-pass-karnataka",
    title: {
      en: "Student Bus Pass (KSRTC / BMTC Free Commute Pass)",
      kn: "ವಿದ್ಯಾರ್ಥಿ ಬಸ್ ಪಾಸ್ (KSRTC / BMTC ಉಚಿತ ಪ್ರಯಾಣ ಪಾಸ್)",
    },
    category: "education",
    shortDescription: {
      en: "Apply via Seva Sindhu for KSRTC, BMTC, NWKRTC & KKRTC student bus passes covering School, PUC, ITI, Diploma, Degree, PG & PhD students.",
      kn: "ಶಾಲೆ, ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಪಿಜಿ ಮತ್ತು ಸಂಶೋಧನಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸೇವಾ ಸಿಂಧು ಮೂಲಕ KSRTC / BMTC ವಿದ್ಯಾರ್ಥಿ ಬಸ್ ಪಾಸ್.",
    },
    fullDescription: {
      en: "Karnataka state transport corporations — KSRTC, BMTC (Bengaluru), NWKRTC, and KKRTC — issue annual Student Bus Passes through the official Seva Sindhu portal (sevasindhu.karnataka.gov.in). It enables daily home-to-institution commuting for full-time students across Primary/High Schools, PU Colleges, ITIs, Polytechnics, Undergraduate/Postgraduate Colleges, Professional Colleges, and PhD scholars across Karnataka.",
      kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ರಸ್ತೆ ಸಾರಿಗೆ ನಿಗಮಗಳು (KSRTC, BMTC, NWKRTC, KKRTC) ಅಧಿಕೃತ ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ (sevasindhu.karnataka.gov.in) ಮೂಲಕ ಶಾಲಾ-ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾರ್ಷಿಕ ಬಸ್ ಪಾಸ್ ನೀಡುತ್ತವೆ. ಮನೆಯಿಂದ ಶಾಲೆ/ಕಾಲೇಜಿಗೆ ಪ್ರತಿದಿನ ಪ್ರಯಾಣಿಸಲು ಎಲ್ಲಾ ಹಂತದ ವಿದ್ಯಾರ್ಥಿಗಳು ಇದನ್ನು ಪಡೆಯಬಹುದು.",
    },
    eligibility: [
      {
        label: {
          en: "Regular Student Status",
          kn: "ನಿಯಮಿತ ವಿದ್ಯಾರ್ಥಿ ಅರ್ಹತೆ",
        },
        description: {
          en: "Must be a regular full-time student enrolled in a government, aided, or recognised School (Class 1–10), PU College, ITI, Diploma, Degree, PG, Medical/Engineering, Evening College, or PhD program in Karnataka.",
          kn: "ಕರ್ನಾಟಕದ ಮಾನ್ಯತೆ ಪಡೆದ ಶಾಲೆ, ಪಿಯು ಕಾಲೇಜು, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಪಿಜಿ, ವೃತ್ತಿಪರ ಕಾಲೇಜು ಅಥವಾ ಸಂಶೋಧನಾ ಸಂಸ್ಥೆಯಲ್ಲಿ ನಿಯಮಿತ ವಿದ್ಯಾರ್ಥಿಯಾಗಿರಬೇಕು.",
        },
      },
      {
        label: {
          en: "Route & Concession Rules",
          kn: "ಮಾರ್ಗ ಮತ್ತು ಶುಲ್ಕ ವಿನಾಯಿತಿ ನಿಯಮ",
        },
        description: {
          en: "Pass is issued for the specified commuting route (From Home to Institution via designated stops). Primary/High School and SC/ST/eligible student categories receive full pass fee waiver or concessional nominal smart-card processing fee per annual corporation circular.",
          kn: "ಮನೆಯಿಂದ ಶಾಲೆ/ಕಾಲೇಜು ಮಾರ್ಗಕ್ಕೆ ಮಾತ್ರ ಪಾಸ್ ಅನ್ವಯಿಸುತ್ತದೆ; ಪ್ರಾಥಮಿಕ/ಪ್ರೌಢಶಾಲೆ ಮತ್ತು ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶುಲ್ಕ ರಿಯಾಯಿತಿ/ಉಚಿತ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ (ನಿಗಮದ ಸ್ಮಾರ್ಟ್‌ಕಾರ್ಡ್ ಪ್ರಕ್ರಿಯೆ ಶುಲ್ಕ ಅನ್ವಯವಾಗಬಹುದು).",
        },
      },
    ],
    documents: [
      {
        name: {
          en: "Student Aadhaar Card & Passport Photo",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಪಾಸ್‌ಪೋರ್ಟ್ ಭಾವಚಿತ್ರ",
        },
        notes: {
          en: "Recent passport photo and Aadhaar for Seva Sindhu KYC.",
          kn: "ಸೇವಾ ಸಿಂಧು ಕೆವೈಸಿ ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಕಾರ್ಡ್ ಮುದ್ರಣಕ್ಕಾಗಿ.",
        },
      },
      {
        name: {
          en: "Current Year College/School Fee Receipt & ID Card",
          kn: "ಪ್ರಸ್ತುತ ಸಾಲಿನ ಶುಲ್ಕ ರಸೀದಿ ಮತ್ತು ಶಾಲಾ/ಕಾಲೇಜು ಗುರುತಿನ ಚೀಟಿ",
        },
        notes: {
          en: "Must clearly mention student name, course/class, and academic year.",
          kn: "ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು, ತರಗತಿ/ಕೋರ್ಸ್ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ವರ್ಷ ಸ್ಪಷ್ಟವಾಗಿರಬೇಕು.",
        },
      },
      {
        name: {
          en: "SATS ID (School) or UUCMS / College Reg No",
          kn: "SATS ಸಂಖ್ಯೆ (ಶಾಲೆ) ಅಥವಾ UUCMS / ಕಾಲೇಜು ನೋಂದಣಿ ಸಂಖ್ಯೆ",
        },
        notes: {
          en: "Used on Seva Sindhu for automated institution verification.",
          kn: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಶಾಲೆ/ಕಾಲೇಜು ದೃಢೀಕರಣಕ್ಕಾಗಿ.",
        },
      },
      {
        name: {
          en: "Signed Student Bus Pass Declaration / Attestation Form",
          kn: "ಪ್ರಾಂಶುಪಾಲರು ದೃಢೀಕರಿಸಿದ ವಿದ್ಯಾರ್ಥಿ ಬಸ್ ಪಾಸ್ ಘೋಷಣಾ ಪತ್ರ",
        },
        notes: {
          en: "Downloaded from Seva Sindhu and signed/sealed by the Principal or Headmaster (if required for non-SATS/college verification).",
          kn: "ಪೋರ್ಟಲ್‌ನಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಶಾಲೆ/ಕಾಲೇಜು ಮುಖ್ಯಸ್ಥರಿಂದ ಸಹಿ ಮತ್ತು ಮೊಹರು ಹಾಕಿಸಿದ ಪತ್ರ.",
        },
      },
      {
        name: {
          en: "Address Proof (if different from Aadhaar)",
          kn: "ವಿಳಾಸ ಪುರಾವೆ (ಆಧಾರ್‌ಗಿಂತ ಭಿನ್ನವಾಗಿದ್ದಲ್ಲಿ)",
        },
        notes: {
          en: "Ration card, hostel bonafide letter, or utility proof for route boarding stop.",
          kn: "ಹಾಸ್ಟೆಲ್ ಅಥವಾ ಬಾಡಿಗೆ ವಿಳಾಸದಿಂದ ಪ್ರಯಾಣಿಸುವವರಿಗೆ ವಿಳಾಸ ಪುರಾವೆ.",
        },
      },
    ],
    applicationSteps: [
      {
        step: 1,
        title: {
          en: "Open Student Bus Pass Service on Seva Sindhu",
          kn: "ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿ ಬಸ್ ಪಾಸ್ ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ",
        },
        description: {
          en: "Log in to sevasindhu.karnataka.gov.in (or visit Karnataka One / Bangalore One / Grama One) and search for 'Student Bus Pass — KSRTC' or 'BMTC Student Pass'.",
          kn: "sevasindhu.karnataka.gov.in ಗೆ ಲಾಗಿನ್ ಆಗಿ (ಅಥವಾ ಕರ್ನಾಟಕ ಒನ್ / ಬೆಂಗಳೂರು ಒನ್ / ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ) KSRTC ಅಥವಾ BMTC ವಿದ್ಯಾರ್ಥಿ ಬಸ್ ಪಾಸ್ ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 2,
        title: {
          en: "Enter Institution Details & Travel Route",
          kn: "ಶಾಲೆ/ಕಾಲೇಜು ವಿವರ ಮತ್ತು ಪ್ರಯಾಣದ ಮಾರ್ಗ ನಮೂದಿಸಿ",
        },
        description: {
          en: "Enter SATS/UUCMS/College Reg ID, exact boarding point, institution stop, and select your preferred pass collection counter / Bangalore One center.",
          kn: "SATS/UUCMS ಸಂಖ್ಯೆ, ಹತ್ತುವ ಮತ್ತು ಇಳಿಯುವ ಬಸ್ ನಿಲ್ದಾಣಗಳು ಹಾಗೂ ಪಾಸ್ ಪಡೆಯುವ ಕೌಂಟರ್ ಆಯ್ಕೆಮಾಡಿ.",
        },
      },
      {
        step: 3,
        title: {
          en: "Upload Documents, Wait for SMS & Collect Smart Card Pass",
          kn: "ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ SMS ಬಂದ ನಂತರ ಬಸ್ ಪಾಸ್ ಪಡೆಯಿರಿ",
        },
        description: {
          en: "Upload fee receipt, photo, and attested declaration form; submit. Once verified by your college & KSRTC/BMTC (confirmed via SMS), pay any applicable card fee and collect your pass from the selected counter.",
          kn: "ಶುಲ್ಕ ರಸೀದಿ, ಭಾವಚಿತ್ರ ಮತ್ತು ದೃಢೀಕೃತ ಘೋಷಣಾ ಪತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಸಲ್ಲಿಸಿ; SMS ಬಂದ ನಂತರ ಆಯ್ದ ಕೌಂಟರ್‌ನಲ್ಲಿ ಸ್ಮಾರ್ಟ್‌ಕಾರ್ಡ್ ಪಾಸ್ ಪಡೆಯಿರಿ.",
        },
      },
    ],
    beforeYouApply: [
      {
        en: "Select the exact transport corporation matching your city/route: BMTC for Bengaluru Metropolitan area, KSRTC/NWKRTC/KKRTC for inter-city/district routes.",
        kn: "ಬೆಂಗಳೂರು ನಗರ ವ್ಯಾಪ್ತಿಗೆ BMTC ಹಾಗೂ ಇತರೆ ಜಿಲ್ಲಾ/ತಾಲ್ಲೂಕು ಮಾರ್ಗಗಳಿಗೆ KSRTC / NWKRTC / KKRTC ಆಯ್ಕೆಮಾಡಿ.",
      },
      {
        en: "Keep your original College ID card and Seva Sindhu acknowledgement printout ready when visiting the pass counter to collect your physical pass.",
        kn: "ಪಾಸ್ ಕೌಂಟರ್‌ಗೆ ಹೋಗುವಾಗ ಮೂಲ ಕಾಲೇಜು ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಸೇವಾ ಸಿಂಧು ಸ್ವೀಕೃತಿ ಪತ್ರವನ್ನು ತೆಗೆದುಕೊಂಡು ಹೋಗಿ.",
      },
    ],
    accessInfo: {
      offlineCenters: {
        en: "Bangalore One, Karnataka One, Grama One, and designated KSRTC / BMTC / NWKRTC / KKRTC Bus Pass Issuing Counters.",
        kn: "ಬೆಂಗಳೂರು ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಗ್ರಾಮ ಒನ್ ಮತ್ತು KSRTC / BMTC / NWKRTC / KKRTC ಬಸ್ ಪಾಸ್ ವಿತರಣಾ ಕೌಂಟರ್‌ಗಳು.",
      },
      helpline: "080-24410574 (Seva Sindhu) | KSRTC: 080-26252625 | BMTC: 080-22483777",
    },
    officialPortalUrl: "https://sevasindhu.karnataka.gov.in",
    officialPortalName: {
      en: "Seva Sindhu Portal (KSRTC / BMTC Student Pass)",
      kn: "ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ (KSRTC / BMTC ವಿದ್ಯಾರ್ಥಿ ಪಾಸ್)",
    },
    source: {
      name: {
        en: "KSRTC / BMTC & Directorate of e-Governance (Seva Sindhu), Karnataka",
        kn: "KSRTC / BMTC ಮತ್ತು ಸೇವಾ ಸಿಂಧು (ಇ-ಆಡಳಿತ ನಿರ್ದೇಶನಾಲಯ), ಕರ್ನಾಟಕ",
      },
      url: "https://ksrtc.in",
    },
    lastVerifiedDate: "2026-12-06",
    isVerified: true,
    isFeatured: false,
    tags: {
      en: ["student bus pass", "KSRTC", "BMTC", "NWKRTC", "KKRTC", "Seva Sindhu", "free bus pass", "commute"],
      kn: ["ವಿದ್ಯಾರ್ಥಿ ಬಸ್ ಪಾಸ್", "KSRTC", "BMTC", "ಸೇವಾ ಸಿಂಧು", "ಉಚಿತ ಬಸ್ ಪಾಸ್", "ಪ್ರಯಾಣ ಪಾಸ್"],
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
