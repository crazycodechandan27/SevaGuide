import type { CategoryMeta } from "@/types/service";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "identity",
    label: {
      en: "Identity & Documents",
      kn: "ಗುರುತು ಮತ್ತು ದಾಖಲೆಗಳು",
    },
    description: {
      en: "Aadhaar, voter ID, PAN card, passport and related documents",
      kn: "ಆಧಾರ್, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ, ಪಾನ್‌ಕಾರ್ಡ್, ಪಾಸ್‌ಪೋರ್ಟ್ ಹಾಗೂ ಸಂಬಂಧಿತ ದಾಖಲೆಗಳು",
    },
    icon: "IdCard",
    color: "blue",
  },
  {
    id: "land-revenue",
    label: {
      en: "Land & Revenue",
      kn: "ಭೂಮಿ ಮತ್ತು ಕಂದಾಯ",
    },
    description: {
      en: "Land records, property registration, mutation and RTC",
      kn: "ಪಹಣಿ (RTC), ಭೂ ದಾಖಲೆಗಳು, ಆಸ್ತಿ ನೋಂದಣಿ ಹಾಗೂ ಖಾತಾ ಬದಲಾವಣೆ",
    },
    icon: "MapPin",
    color: "amber",
  },
  {
    id: "social-welfare",
    label: {
      en: "Social Welfare",
      kn: "ಸಮಾಜ ಕಲ್ಯಾಣ",
    },
    description: {
      en: "Pensions, scholarships, disability benefits and welfare schemes",
      kn: "ಮಾಸಾಶನ, ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು, ಅಂಗವಿಕಲರ ಸವಲತ್ತು ಹಾಗೂ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು",
    },
    icon: "HeartHandshake",
    color: "rose",
  },
  {
    id: "education",
    label: {
      en: "Education",
      kn: "ಶಿಕ್ಷಣ",
    },
    description: {
      en: "School admissions, scholarships, certificates and training",
      kn: "ಶಾಲಾ-ಕಾಲೇಜು ಪ್ರವೇಶ, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಪ್ರಮಾಣಪತ್ರಗಳು ಹಾಗೂ ತರಬೇತಿ",
    },
    icon: "GraduationCap",
    color: "violet",
  },
  {
    id: "health",
    label: {
      en: "Health",
      kn: "ಆರೋಗ್ಯ",
    },
    description: {
      en: "Health insurance, medical certificates and hospital services",
      kn: "ಆರೋಗ್ಯ ವಿಮೆ, ಚಿಕಿತ್ಸಾ ಸೌಲಭ್ಯಗಳು, ಆಸ್ಪತ್ರೆ ಸೇವೆಗಳು ಹಾಗೂ ಆರೋಗ್ಯ ಕಾರ್ಡ್",
    },
    icon: "Stethoscope",
    color: "green",
  },
  {
    id: "business",
    label: {
      en: "Business & Trade",
      kn: "ವ್ಯಾಪಾರ ಮತ್ತು ವ್ಯವಹಾರ",
    },
    description: {
      en: "Trade licences, GST registration, MSME and business permits",
      kn: "ವ್ಯಾಪಾರ ಪರವಾನಗಿ, ಜಿಎಸ್‌ಟಿ ನೋಂದಣಿ, ಎಂಎಸ್‌ಎಂಇ ಹಾಗೂ ಉದ್ಯಮ ಅನುಮತಿಗಳು",
    },
    icon: "Briefcase",
    color: "orange",
  },
  {
    id: "utilities",
    label: {
      en: "Utilities",
      kn: "ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು",
    },
    description: {
      en: "Water, electricity, gas connections and bill payments",
      kn: "ಕುಡಿಯುವ ನೀರು, ವಿದ್ಯುತ್ ಸಂಪರ್ಕ, ಅನಿಲ ಸಂಪರ್ಕ ಹಾಗೂ ಬಿಲ್ ಪಾವತಿ",
    },
    icon: "Zap",
    color: "cyan",
  },
  {
    id: "agriculture",
    label: {
      en: "Agriculture",
      kn: "ಕೃಷಿ ಸೇವೆಗಳು",
    },
    description: {
      en: "Farmer schemes, crop insurance, subsidies and Kisan services",
      kn: "ರೈತ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು, ಬೆಳೆ ವಿಮೆ, ಸಹಾಯಧನ ಹಾಗೂ ಕಿಸಾನ್ ಸೇವೆಗಳು",
    },
    icon: "Wheat",
    color: "lime",
  },
];
