import type { GovernmentService, LocalizedString } from "@/types/service";
import type { UserEligibilityProfile } from "@/types/auth";

export interface MatchedService {
  service: GovernmentService;
  score: number;
  matchReasons: {
    en: string[];
    kn: string[];
  };
}

interface RuleContext {
  profile: UserEligibilityProfile;
  isSchoolStudent: boolean;
  isCollegeStudent: boolean;
  isAnyStudent: boolean;
  isReservedCategory: boolean;
  isScSt: boolean;
  isObc: boolean;
  isMinority: boolean;
  isLowIncomeUnder1L: boolean;
  isIncomeUnder2_5L: boolean;
  isIncomeUnder3_5L: boolean;
}

type MatchRule = {
  score: number;
  when: (ctx: RuleContext) => boolean;
  reason: LocalizedString;
};

const SERVICE_RULES: Record<string, MatchRule[]> = {
  "income-certificate": [
    {
      score: 4,
      when: (c) => c.isAnyStudent || c.isIncomeUnder3_5L,
      reason: {
        en: "Required RD proof for scholarships, hostels & RTE",
        kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ, ಹಾಸ್ಟೆಲ್ ಮತ್ತು RTE ಅರ್ಜಿಗಳಿಗೆ ಅಗತ್ಯ ದಾಖಲೆ",
      },
    },
    {
      score: 2,
      when: () => true,
      reason: {
        en: "Essential Karnataka Revenue document for welfare schemes",
        kn: "ಕಲ್ಯಾಣ ಯೋಜನೆಗಳಿಗೆ ಅಗತ್ಯವಿರುವ ಕಂದಾಯ ಇಲಾಖೆ ಪ್ರಮಾಣಪತ್ರ",
      },
    },
  ],
  "caste-certificate": [
    {
      score: 4,
      when: (c) => c.isReservedCategory,
      reason: {
        en: "Essential RD proof for your reserved/minority category benefits",
        kn: "ಮೀಸಲಾತಿ/ಅಲ್ಪಸಂಖ್ಯಾತರ ಸವಲತ್ತುಗಳಿಗೆ ಅಗತ್ಯ RD ಪ್ರಮಾಣಪತ್ರ",
      },
    },
    {
      score: 2,
      when: (c) => c.isAnyStudent,
      reason: {
        en: "Needed for SSP scholarship & hostel verification",
        kn: "SSP ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಹಾಸ್ಟೆಲ್ ಪರಿಶೀಲನೆಗೆ ಅಗತ್ಯ",
      },
    },
  ],
  "pre-matric-scholarship-sc-st": [
    {
      score: 6,
      when: (c) =>
        c.isSchoolStudent &&
        (c.isReservedCategory || c.isIncomeUnder2_5L) &&
        (c.profile.age === null || (c.profile.age >= 5 && c.profile.age <= 17)),
      reason: {
        en: "Matches Class 1–10 school student & income/category criteria",
        kn: "1–10ನೇ ತರಗತಿ ಶಾಲಾ ವಿದ್ಯಾರ್ಥಿ ಹಾಗೂ ಆದಾಯ/ಪ್ರವರ್ಗ ಅರ್ಹತೆಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ",
      },
    },
    {
      score: 3,
      when: (c) => c.profile.age !== null && c.profile.age >= 5 && c.profile.age <= 16,
      reason: {
        en: "Matches school-going age group (Class 1–10)",
        kn: "ಶಾಲಾ ವಯೋಮಿತಿಗೆ (1–10ನೇ ತರಗತಿ) ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ",
      },
    },
  ],
  "post-matric-scholarship-ssp": [
    {
      score: 7,
      when: (c) =>
        c.isCollegeStudent &&
        (c.isReservedCategory || c.isIncomeUnder2_5L),
      reason: {
        en: "Matches Post-Matric study level & SSP scholarship criteria",
        kn: "ಮೆಟ್ರಿಕ್ ನಂತರದ ವ್ಯಾಸಂಗ ಮತ್ತು SSP ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ",
      },
    },
    {
      score: 3,
      when: (c) => c.isCollegeStudent,
      reason: {
        en: "Matches college / ITI / diploma / PG student profile",
        kn: "ಕಾಲೇಜು / ಐಟಿಐ / ಡಿಪ್ಲೊಮಾ / ಪಿಜಿ ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್‌ಗೆ ಸರಿಹೊಂದುತ್ತದೆ",
      },
    },
  ],
  "pre-matric-hostel-admission-shp": [
    {
      score: 6,
      when: (c) =>
        c.isSchoolStudent &&
        c.isIncomeUnder2_5L &&
        (c.profile.age === null || (c.profile.age >= 9 && c.profile.age <= 17)),
      reason: {
        en: "Free school hostel (Class 5–10) matching your income & student profile",
        kn: "ನಿಮ್ಮ ಆದಾಯ ಮತ್ತು ಶಾಲಾ ವಿದ್ಯಾರ್ಥಿ ವಿವರಗಳಿಗೆ ತಕ್ಕಂತೆ ಉಚಿತ ಹಾಸ್ಟೆಲ್",
      },
    },
  ],
  "post-matric-hostel-admission-shp": [
    {
      score: 6,
      when: (c) => c.isCollegeStudent && c.isIncomeUnder2_5L,
      reason: {
        en: "Free Govt college hostel matching your study level & income limit",
        kn: "ನಿಮ್ಮ ಕಾಲೇಜು ಹಂತ ಮತ್ತು ಆದಾಯ ಮಿತಿಗೆ ತಕ್ಕಂತೆ ಉಚಿತ ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್",
      },
    },
  ],
  "vidyasiri-scholarship-karnataka": [
    {
      score: 7,
      when: (c) => c.isCollegeStudent && c.isObc && c.isIncomeUnder2_5L,
      reason: {
        en: "Matches OBC Post-Matric student eligibility (₹15,000/yr if no hostel)",
        kn: "OBC ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿ ಅರ್ಹತೆಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ (ವಾರ್ಷಿಕ ₹15,000)",
      },
    },
  ],
  "raitha-vidya-nidhi-scholarship": [
    {
      score: 7,
      when: (c) =>
        c.profile.isFarmerFamily &&
        (c.isAnyStudent || (c.profile.age !== null && c.profile.age >= 13 && c.profile.age <= 26)),
      reason: {
        en: "Matches Farmer Family student profile (no income/caste bar)",
        kn: "ರೈತ ಕುಟುಂಬದ ವಿದ್ಯಾರ್ಥಿ ಅರ್ಹತೆಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ (ಆದಾಯ ಮಿತಿಯಿಲ್ಲ)",
      },
    },
    {
      score: 4,
      when: (c) => c.profile.occupation === "farmer",
      reason: {
        en: "Applicable for children of registered FRUITS farmers",
        kn: "FRUITS ನೋಂದಾಯಿತ ರೈತರ ಮಕ್ಕಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ",
      },
    },
  ],
  "prize-money-scholarship-karnataka": [
    {
      score: 6,
      when: (c) => c.isScSt && (c.isCollegeStudent || c.profile.occupation === "unemployed-graduate"),
      reason: {
        en: "One-time SC/ST merit reward (₹20k–₹35k) for First Class passers",
        kn: "ಪ್ರಥಮ ದರ್ಜೆಯಲ್ಲಿ ಉತ್ತೀರ್ಣರಾದ SC/ST ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪ್ರೋತ್ಸಾಹಧನ",
      },
    },
  ],
  "klwb-student-scholarship-karnataka": [
    {
      score: 6,
      when: (c) =>
        (c.profile.occupation === "worker-lwf" || c.isAnyStudent) &&
        c.isIncomeUnder3_5L,
      reason: {
        en: "Covers organized-sector LWF workers' children (Class 8 to PG)",
        kn: "ಸಂಘಟಿತ ಕಾರ್ಮಿಕರ ಮಕ್ಕಳಿಗೆ (8ನೇ ತರಗತಿಯಿಂದ ಪಿಜಿವರೆಗೆ) ಸಹಾಯಧನ",
      },
    },
  ],
  "rte-25-admission-karnataka": [
    {
      score: 7,
      when: (c) =>
        c.profile.age !== null &&
        c.profile.age <= 8 &&
        (c.isIncomeUnder3_5L || c.isReservedCategory || c.profile.isPwD),
      reason: {
        en: "Matches LKG / Class 1 age (≤8) & RTE 25% EWS/reserved criteria",
        kn: "LKG / 1ನೇ ತರಗತಿ ವಯೋಮಿತಿ ಮತ್ತು RTE 25% ಅರ್ಹತೆಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ",
      },
    },
    {
      score: 3,
      when: (c) => c.isIncomeUnder3_5L && c.isSchoolStudent && (c.profile.age === null || c.profile.age <= 10),
      reason: {
        en: "Matches EWS / disadvantaged family school entry scheme",
        kn: "EWS / ವಂಚಿತ ವರ್ಗದ ಉಚಿತ ಶಾಲಾ ಪ್ರವೇಶ ಯೋಜನೆಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ",
      },
    },
  ],
  "kreis-morarji-desai-school-admission": [
    {
      score: 6,
      when: (c) =>
        c.profile.age !== null &&
        c.profile.age >= 8 &&
        c.profile.age <= 13 &&
        c.isIncomeUnder2_5L,
      reason: {
        en: "Matches Class 6 residential school age (9–13 yrs) & income limit",
        kn: "ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ವಸತಿ ಶಾಲೆಯ 6ನೇ ತರಗತಿ ವಯೋಮಿತಿ ಮತ್ತು ಆದಾಯಕ್ಕೆ ತಕ್ಕಂತಿದೆ",
      },
    },
  ],
  "student-bus-pass-karnataka": [
    {
      score: 6,
      when: (c) => c.isAnyStudent,
      reason: {
        en: "Matches regular student commute benefit across KSRTC / BMTC",
        kn: "ಶಾಲೆ/ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳ ದೈನಂದಿನ KSRTC / BMTC ಪ್ರಯಾಣಕ್ಕೆ ಸರಿಹೊಂದುತ್ತದೆ",
      },
    },
  ],
  "shakti-scheme": [
    {
      score: 6,
      when: (c) => c.profile.gender === "female",
      reason: {
        en: "Free Karnataka non-luxury RTC bus travel for women & girl students",
        kn: "ಮಹಿಳೆಯರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ಉಚಿತ ಸರ್ಕಾರಿ ಬಸ್ ಪ್ರಯಾಣ",
      },
    },
  ],
  "gruha-lakshmi": [
    {
      score: 6,
      when: (c) =>
        c.profile.gender === "female" &&
        (c.profile.age === null || c.profile.age >= 21) &&
        (c.profile.occupation === "homemaker" || c.isIncomeUnder3_5L),
      reason: {
        en: "₹2,000/month support for women heads of households (non-taxpayer families)",
        kn: "ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಯರಿಗೆ ತಿಂಗಳಿಗೆ ₹2,000 ಗೃಹಲಕ್ಷ್ಮಿ ನೆರವು",
      },
    },
  ],
  "gruha-jyothi": [
    {
      score: 4,
      when: (c) => c.profile.age === null || c.profile.age >= 18,
      reason: {
        en: "Up to 200 units free domestic electricity for Karnataka households",
        kn: "ಕರ್ನಾಟಕದ ಪ್ರತಿ ಗೃಹ ಬಳಕೆದಾರರಿಗೆ 200 ಯೂನಿಟ್‌ವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್",
      },
    },
  ],
  "anna-bhagya": [
    {
      score: 5,
      when: (c) => c.isLowIncomeUnder1L || c.isIncomeUnder2_5L,
      reason: {
        en: "Food grain / DBT support for eligible BPL & AAY ration card households",
        kn: "BPL ಮತ್ತು ಅಂತ್ಯೋದಯ ಕುಟುಂಬಗಳಿಗೆ ಅನ್ನ ಭಾಗ್ಯ ಪಡಿತರ ಸೌಲಭ್ಯ",
      },
    },
  ],
  "yuva-nidhi": [
    {
      score: 7,
      when: (c) =>
        c.profile.occupation === "unemployed-graduate" ||
        (c.profile.age !== null &&
          c.profile.age >= 20 &&
          c.profile.age <= 28 &&
          c.isCollegeStudent),
      reason: {
        en: "₹3,000/mo (Degree) or ₹1,500/mo (Diploma) support for eligible graduates",
        kn: "ಪದವಿ (₹3,000) ಮತ್ತು ಡಿಪ್ಲೊಮಾ (₹1,500) ನಿರುದ್ಯೋಗಿ ಯುವಕರಿಗೆ ನೆರವು",
      },
    },
  ],
  "sandhya-suraksha-pension": [
    {
      score: 8,
      when: (c) =>
        c.profile.occupation === "senior-citizen" ||
        (c.profile.age !== null && c.profile.age >= 65),
      reason: {
        en: "Matches Senior Citizen age (65+) monthly pension scheme",
        kn: "65+ ವರ್ಷದ ಹಿರಿಯ ನಾಗರಿಕರ ಮಾಸಿಕ ಪಿಂಚಣಿ ಯೋಜನೆಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ",
      },
    },
  ],
  "ayushman-bharat-pmjay": [
    {
      score: 4,
      when: (c) => c.isIncomeUnder2_5L || c.profile.occupation === "senior-citizen",
      reason: {
        en: "Up to ₹5 lakh cashless hospital coverage under Arogya Karnataka",
        kn: "ಆರೋಗ್ಯ ಕರ್ನಾಟಕ ಅಡಿ ₹5 ಲಕ್ಷದವರೆಗೆ ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ",
      },
    },
  ],
  "pm-kisan-samman-nidhi": [
    {
      score: 7,
      when: (c) => c.profile.occupation === "farmer" || c.profile.isFarmerFamily,
      reason: {
        en: "₹6,000/year annual income support for farmer households",
        kn: "ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ₹6,000 ಪಿಎಂ-ಕಿಸಾನ್ ನೆರವು",
      },
    },
  ],
  "bhoomi-rtc": [
    {
      score: 5,
      when: (c) =>
        c.profile.occupation === "farmer" ||
        c.profile.isFarmerFamily ||
        c.profile.residenceType === "rural",
      reason: {
        en: "Digital Pahani / RTC land record needed by rural & farmer households",
        kn: "ಗ್ರಾಮೀಣ ಮತ್ತು ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಅಗತ್ಯವಿರುವ ಡಿಜಿಟಲ್ ಪಹಣಿ (RTC)",
      },
    },
  ],
  "e-swathu-form-9-11b": [
    {
      score: 5,
      when: (c) =>
        c.profile.residenceType === "rural" &&
        (c.profile.age === null || c.profile.age >= 18),
      reason: {
        en: "Rural Gram Panchayat property khata (Form 9 & 11B)",
        kn: "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯ ಆಸ್ತಿಗಳ ಇ-ಖಾತಾ (ನಮೂನೆ 9 ಮತ್ತು 11B)",
      },
    },
  ],
  "driving-licence-karnataka": [
    {
      score: 4,
      when: (c) => c.profile.age !== null && c.profile.age >= 18 && c.profile.age <= 60,
      reason: {
        en: "Eligible age (18+) to apply for Learner's & Permanent Driving Licence",
        kn: "ಚಾಲನಾ ಪರವಾನಗಿ (LLR / DL) ಪಡೆಯಲು 18+ ವರ್ಷ ವಯೋಮಿತಿಗೆ ಅರ್ಹ",
      },
    },
  ],
  "trade-licence-bbmp": [
    {
      score: 6,
      when: (c) =>
        c.profile.occupation === "self-employed" &&
        c.profile.residenceType !== "rural",
      reason: {
        en: "Matches urban business / self-employed trade registration",
        kn: "ನಗರ ಪ್ರದೇಶದ ವ್ಯಾಪಾರ ಮತ್ತು ಸ್ವ-ಉದ್ಯೋಗಿಗಳಿಗೆ ಅಗತ್ಯ ಪರವಾನಗಿ",
      },
    },
  ],
};

/**
 * Evaluates all services against a registered user's non-PII eligibility profile
 * and returns matched services sorted by relevance score.
 */
export function matchServicesForProfile(
  services: GovernmentService[],
  profile: UserEligibilityProfile
): MatchedService[] {
  const ctx: RuleContext = {
    profile,
    isSchoolStudent: profile.occupation === "student-school",
    isCollegeStudent:
      profile.occupation === "student-puc-iti-diploma" ||
      profile.occupation === "student-ug-pg",
    isAnyStudent:
      profile.occupation === "student-school" ||
      profile.occupation === "student-puc-iti-diploma" ||
      profile.occupation === "student-ug-pg",
    isReservedCategory:
      profile.socialCategory !== null && profile.socialCategory !== "general",
    isScSt:
      profile.socialCategory === "sc" || profile.socialCategory === "st",
    isObc:
      profile.socialCategory === "obc-cat1" ||
      profile.socialCategory === "obc-2a-3a-3b",
    isMinority: profile.socialCategory === "minority",
    isLowIncomeUnder1L: profile.incomeBracket === "below-1l",
    isIncomeUnder2_5L:
      profile.incomeBracket === "below-1l" ||
      profile.incomeBracket === "1l-to-2.5l",
    isIncomeUnder3_5L:
      profile.incomeBracket === "below-1l" ||
      profile.incomeBracket === "1l-to-2.5l" ||
      profile.incomeBracket === "2.5l-to-3.5l",
  };

  const results: MatchedService[] = [];

  for (const service of services) {
    const rules = SERVICE_RULES[service.slug];
    if (!rules) continue;

    let totalScore = 0;
    const reasonsEn: string[] = [];
    const reasonsKn: string[] = [];

    for (const rule of rules) {
      if (rule.when(ctx)) {
        totalScore += rule.score;
        reasonsEn.push(rule.reason.en);
        reasonsKn.push(rule.reason.kn);
      }
    }

    // Bonus signal when PwD applies to education/hostel/welfare schemes
    if (
      profile.isPwD &&
      (service.category === "education" ||
        service.category === "social-welfare")
    ) {
      totalScore += 2;
      reasonsEn.push("Includes priority / UDID PwD provisions");
      reasonsKn.push("ವಿಶೇಷ ಚೇತನರಿಗೆ (UDID) ಆದ್ಯತೆ/ವಿಶೇಷ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ");
    }

    if (totalScore > 0) {
      results.push({
        service,
        score: totalScore,
        matchReasons: {
          en: reasonsEn,
          kn: reasonsKn,
        },
      });
    }
  }

  return results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.service.isVerified !== a.service.isVerified) {
      return Number(b.service.isVerified) - Number(a.service.isVerified);
    }
    return a.service.title.en.localeCompare(b.service.title.en);
  });
}
