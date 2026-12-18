import { useEffect, useState } from "react";
import {
  Accessibility,
  ArrowDownRight,
  ArrowRight,
  CalendarDays,
  Check,
  GraduationCap,
  HandHeart,
  Heart,
  HeartHandshake,
  Image as ImageIcon,
  Mail,
  MapPin,
  Menu,
  Phone,
  Ribbon,
  ShieldCheck,
  Stethoscope,
  UsersRound,
  X,
} from "lucide-react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import AdminPage from "./pages/AdminPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";

const emailAddress = "info@hemophiliadindigul.org";
const phoneNumber = "+91 93677 12345";
const phoneLink = "+919367712345";

const aboutContent = {
  en: {
    aboutEyebrow: "About HSD · Hemophilia Society Dindigul",
    brandLine: "Support and opportunity for people living with bleeding disorders.",
    aboutAction: "Learn about our work",
    whoTitle: "Who We Are",
    historyTitle: "From local support group to registered society",
    homeLabel: "Home",
    breadcrumbLabel: "Breadcrumb",
    exploreStory: "Read our story",
    originCaption: "2019 · The support group begins",
    communityPhotoAlt: "People coming together as a community",
    logoAlt: "Hemophilia Society Dindigul logo",
    principlesLabel: "Our mission and vision",
    storyParagraphs: [
      "Hemophilia Society Dindigul (HSD) is a registered non-profit supporting people living with hemophilia and other bleeding disorders, and their families.",
      "For years, people with hemophilia in Dindigul district found it difficult to access timely care close to home. Many travelled to neighbouring districts for treatment, facing long journeys, physical strain and added expense. Delays were especially concerning during emergencies.",
      "In response, a local Hemophilia Support Group was formed in 2019 under the leadership of Mr. A. Kaviyarasan, B.Sc. Its aim was to help ensure that no one in the district had to manage hemophilia without medical guidance or community support.",
      "In 2023, the group was officially registered under the Government of Tamil Nadu and became Hemophilia Society Dindigul (HSD).",
      "Today, HSD works to connect people with timely medical guidance, raise awareness and support education—helping individuals and families build healthier, more independent lives.",
    ],
    missionTitle: "Our Mission",
    missionBody:
      "To help people living with hemophilia access timely medical care, trusted guidance and practical support.",
    missionFurther:
      "We share information, encourage education, coordinate emergency help where possible and work towards an inclusive community where everyone can pursue their goals.",
    visionTitle: "Our Vision",
    visionBody:
      "A community where hemophilia does not stand in the way of education, work, healthcare or personal growth.",
    visionFurther:
      "We work towards equal opportunities, quality healthcare and social acceptance, so people can live with independence and dignity.",
    objectivesTitle: "Our Objectives",
    objectivesIntro:
      "We want everyone affected by a bleeding disorder to have access to care, opportunity and respect.",
    objectives: [
      "Raise awareness of hemophilia and other bleeding disorders.",
      "Help people access appropriate medical care in a timely way.",
      "Offer guidance and awareness programmes for individuals and families.",
      "Encourage education and provide scholarship support to eligible students.",
      "Coordinate emergency medical and financial assistance where possible.",
      "Advocate for better healthcare facilities and reliable access to essential clotting factor medicines.",
      "Promote inclusion, equal opportunities and confidence.",
    ],
    activitiesTitle: "What We Do",
    activitiesIntro:
      "Information, connection and practical support for individuals and families.",
    activities: [
      ["Medical Guidance", "Helping individuals and families find care, understand treatment options and seek support during medical emergencies.", Stethoscope],
      ["Awareness Meetings", "Sharing information about hemophilia, treatment, preventive care and healthcare updates at regular meetings.", CalendarDays],
      ["Education & Scholarships", "Encouraging students affected by hemophilia to continue their studies through educational guidance and scholarship support.", GraduationCap],
      ["Emergency Support", "Coordinating help for urgent medical needs and unexpected healthcare expenses where possible.", HeartHandshake],
      ["Family & Community", "Bringing individuals and families together through guidance, awareness and community participation.", UsersRound],
    ],
    journeyTitle: "Our Journey",
    journeyIntro:
      "Our work has grown through the involvement and support of the local community.",
    milestones: [
      ["2019", "The Support Group Begins", "A Hemophilia Support Group was formed under the leadership of Mr. A. Kaviyarasan, B.Sc., to respond to local healthcare needs."],
      ["2023", "HSD Is Registered", "The group was registered under the Government of Tamil Nadu as Hemophilia Society Dindigul."],
      ["Ongoing", "Continuing the Work", "HSD continues to share awareness, provide educational support and offer medical guidance to members."],
      ["Today", "Growing Together", "With 70 members, HSD continues working to improve access to care and opportunity."],
    ],
    leadershipTitle: "Our Leadership",
    leadershipLabel: "Committee Members",
    leadershipIntro:
      "Our committee guides the Society’s work and supports the wellbeing of people living with hemophilia.",
    leaders: [
      ["Mr. A. Kaviyarasan", "Founding leader"],
      ["Mrs. G. Parameswari", "Committee member"],
      ["Mr. M. Pravin Selva Prabhu", "Committee member"],
      ["Mr. P. Ayyanar", "Committee member"],
      ["Mr. M. James John Paul", "Committee member"],
      ["Mr. T. Praveen", "Committee member"],
      ["Mr. R. Karthikeyan", "Committee member"],
      ["Dr. T. Kasiviswanathan", "Hematologist"],
    ],
    strengthTitle: "Our Strength",
    strengths: [
      ["2019", "Year the support group began"],
      ["2023", "Year HSD was registered"],
      ["70+", "Registered members"],
      ["Ongoing", "Community support initiatives"],
    ],
    joinEyebrow: "Be Part of the Community",
    joinTitle: "Together, we can make support stronger.",
    joinParagraphs: [
      "Hemophilia should not define a person’s future or limit their goals. Timely care, guidance, education and community support can help people build fulfilling and independent lives.",
      "Individuals, healthcare professionals, institutions, organizations and well-wishers are welcome to connect with us. Together, we can strengthen support for people and families in our community.",
    ],
    joinAction: "Get involved",
    careTagline: "Care · Support · Opportunity",
  },
  ta: {
    aboutEyebrow: "HSD பற்றி · ஹீமோபிலியா சொசைட்டி திண்டுக்கல்",
    brandLine: "இரத்தப்போக்கு குறைபாடுகளுடன் வாழ்பவர்களுக்கு ஆதரவும் வாய்ப்பும்.",
    aboutAction: "எங்கள் பணியை அறியுங்கள்",
    whoTitle: "நாங்கள் யார்",
    historyTitle: "உள்ளூர் ஆதரவு குழுவிலிருந்து பதிவு செய்யப்பட்ட சங்கம் வரை",
    homeLabel: "முகப்பு",
    breadcrumbLabel: "வழிகாட்டிப் பாதை",
    exploreStory: "எங்கள் கதையைப் படியுங்கள்",
    originCaption: "2019 · ஆதரவு குழுவின் தொடக்கம்",
    communityPhotoAlt: "சமூகமாக ஒன்றிணைந்துள்ள மக்கள்",
    logoAlt: "ஹீமோபிலியா சொசைட்டி திண்டுக்கல் சின்னம்",
    principlesLabel: "எங்கள் நோக்கமும் தொலைநோக்கும்",
    storyParagraphs: [
      "ஹீமோபிலியா சொசைட்டி திண்டுக்கல் (HSD), ஹீமோபிலியா மற்றும் பிற இரத்தப்போக்கு குறைபாடுகளுடன் வாழ்பவர்களுக்கும் அவர்களது குடும்பங்களுக்கும் ஆதரவு அளிக்கும் பதிவு செய்யப்பட்ட இலாப நோக்கமற்ற அமைப்பு.",
      "பல ஆண்டுகளாக, திண்டுக்கல் மாவட்டத்தில் ஹீமோபிலியாவுடன் வாழ்பவர்கள் அருகிலேயே உரிய நேரத்தில் சிகிச்சை பெறுவதில் சிரமங்களை எதிர்கொண்டனர். சிகிச்சைக்காக அண்டை மாவட்டங்களுக்குப் பயணம் செய்ய வேண்டியதால் உடல் சிரமமும் கூடுதல் செலவும் ஏற்பட்டன. அவசரநிலைகளில் சிகிச்சை தாமதமாவது குறிப்பாகக் கவலைக்குரியதாக இருந்தது.",
      "இந்தத் தேவையை உணர்ந்து, திரு. A. Kaviyarasan, B.Sc. தலைமையில் 2019-ஆம் ஆண்டு உள்ளூர் ஹீமோபிலியா ஆதரவு குழு தொடங்கப்பட்டது. யாரும் மருத்துவ வழிகாட்டுதலும் சமூக ஆதரவும் இன்றி இருக்கக்கூடாது என்பதே அதன் நோக்கம்.",
      "2023-ஆம் ஆண்டு, இந்தக் குழு தமிழ்நாடு அரசின் கீழ் அதிகாரப்பூர்வமாகப் பதிவு செய்யப்பட்டு ஹீமோபிலியா சொசைட்டி திண்டுக்கல் (HSD) ஆனது.",
      "இன்று, உரிய நேரத்தில் மருத்துவ வழிகாட்டுதல் பெற உதவுதல், விழிப்புணர்வை ஏற்படுத்துதல் மற்றும் கல்விக்கு ஆதரவளித்தல் மூலம் தனிநபர்களும் குடும்பங்களும் ஆரோக்கியமாகவும் தன்னம்பிக்கையுடனும் வாழ HSD செயல்படுகிறது.",
    ],
    missionTitle: "எங்கள் நோக்கம்",
    missionBody:
      "ஹீமோபிலியாவுடன் வாழ்பவர்கள் உரிய நேரத்தில் மருத்துவப் பராமரிப்பு, நம்பகமான வழிகாட்டுதல் மற்றும் நடைமுறை ஆதரவைப் பெற உதவுவது.",
    missionFurther:
      "தகவல்களைப் பகிர்ந்து, கல்வியை ஊக்குவித்து, இயன்றவரை அவசர உதவியை ஒருங்கிணைக்கிறோம். அனைவரும் தங்கள் இலக்குகளை அடையக்கூடிய உள்ளடக்கிய சமூகத்தை உருவாக்கவும் முயல்கிறோம்.",
    visionTitle: "எங்கள் தொலைநோக்கு",
    visionBody:
      "கல்வி, வேலை, சுகாதாரம் அல்லது தனிநபர் வளர்ச்சிக்கு ஹீமோபிலியா தடையாக இல்லாத சமூகத்தை உருவாக்குவது.",
    visionFurther:
      "சம வாய்ப்புகள், தரமான சுகாதாரப் பராமரிப்பு மற்றும் சமூக ஏற்றுக்கொள்ளுதல் கிடைத்து, அனைவரும் சுதந்திரமாகவும் கண்ணியத்துடனும் வாழும் எதிர்காலத்திற்காகச் செயல்படுகிறோம்.",
    objectivesTitle: "எங்கள் நோக்கங்கள்",
    objectivesIntro:
      "இரத்தப்போக்கு குறைபாடுகளுடன் வாழ்பவர்கள் பராமரிப்பு, வாய்ப்பு மற்றும் மரியாதையைப் பெறுவதை நோக்கமாகக் கொண்டுள்ளோம்.",
    objectives: [
      "ஹீமோபிலியா மற்றும் பிற இரத்தப்போக்கு குறைபாடுகள் குறித்த விழிப்புணர்வை ஏற்படுத்துதல்.",
      "தகுந்த மருத்துவப் பராமரிப்பை உரிய நேரத்தில் பெற உதவுதல்.",
      "தனிநபர்களுக்கும் குடும்பங்களுக்கும் வழிகாட்டுதல் மற்றும் விழிப்புணர்வு நிகழ்ச்சிகள் மூலம் ஆதரவளித்தல்.",
      "கல்வியை ஊக்குவித்து, தகுதியுள்ள மாணவர்களுக்கு உதவித்தொகை ஆதரவு வழங்குதல்.",
      "இயன்றவரை அவசர மருத்துவ மற்றும் நிதி உதவியை ஒருங்கிணைத்தல்.",
      "சிறந்த சுகாதார வசதிகளுக்கும் தேவையான இரத்த உறைதல் காரணி மருந்துகள் தொடர்ந்து கிடைப்பதற்கும் வலியுறுத்துதல்.",
      "சமூக உள்ளடக்கம், சம வாய்ப்புகள் மற்றும் தன்னம்பிக்கையை ஊக்குவித்தல்.",
    ],
    activitiesTitle: "நாங்கள் என்ன செய்கிறோம்",
    activitiesIntro:
      "தனிநபர்களுக்கும் குடும்பங்களுக்கும் தகவல், தொடர்பு மற்றும் நடைமுறை ஆதரவு.",
    activities: [
      ["மருத்துவ வழிகாட்டுதல்", "மருத்துவப் பராமரிப்பைக் கண்டறியவும், சிகிச்சை முறைகளைப் புரிந்துகொள்ளவும், அவசர நேரங்களில் ஆதரவு பெறவும் உதவுதல்.", Stethoscope],
      ["விழிப்புணர்வு கூட்டங்கள்", "ஹீமோபிலியா, சிகிச்சை, தடுப்பு பராமரிப்பு மற்றும் சுகாதாரத் தகவல்களை வழக்கமான கூட்டங்களில் பகிர்தல்.", CalendarDays],
      ["கல்வி மற்றும் உதவித்தொகை", "ஹீமோபிலியாவுடன் வாழும் மாணவர்கள் கல்வியைத் தொடர வழிகாட்டுதல் மற்றும் உதவித்தொகை ஆதரவு அளித்தல்.", GraduationCap],
      ["அவசரகால ஆதரவு", "அவசர மருத்துவத் தேவைகள் மற்றும் எதிர்பாராத சுகாதாரச் செலவுகளுக்கு இயன்றவரை உதவியை ஒருங்கிணைத்தல்.", HeartHandshake],
      ["குடும்பம் மற்றும் சமூகம்", "வழிகாட்டுதல், விழிப்புணர்வு மற்றும் சமூகப் பங்கேற்பின் மூலம் தனிநபர்களையும் குடும்பங்களையும் ஒன்றிணைத்தல்.", UsersRound],
    ],
    journeyTitle: "எங்கள் பயணம்",
    journeyIntro:
      "உள்ளூர் சமூகத்தின் பங்கேற்பும் ஆதரவும் எங்கள் வளர்ச்சிக்கு துணைநின்றுள்ளன.",
    milestones: [
      ["2019", "ஆதரவு குழுவின் தொடக்கம்", "உள்ளூர் சுகாதாரத் தேவைகளுக்கு ஆதரவளிக்க திரு. A. Kaviyarasan, B.Sc. தலைமையில் ஹீமோபிலியா ஆதரவு குழு தொடங்கப்பட்டது."],
      ["2023", "HSD பதிவு", "இந்தக் குழு தமிழ்நாடு அரசின் கீழ் ஹீமோபிலியா சொசைட்டி திண்டுக்கல் எனப் பதிவு செய்யப்பட்டது."],
      ["தொடர்ந்து", "தொடரும் பணி", "உறுப்பினர்களுக்காக விழிப்புணர்வு, கல்வி ஆதரவு மற்றும் மருத்துவ வழிகாட்டுதல் தொடர்ந்து வழங்கப்படுகிறது."],
      ["இன்று", "ஒன்றிணைந்து வளர்ச்சி", "70 உறுப்பினர்களுடன், சிகிச்சை அணுகலையும் வாய்ப்புகளையும் மேம்படுத்த HSD தொடர்ந்து செயல்படுகிறது."],
    ],
    leadershipTitle: "எங்கள் தலைமை",
    leadershipLabel: "நிர்வாகக் குழு உறுப்பினர்கள்",
    leadershipIntro:
      "ஹீமோபிலியாவுடன் வாழ்பவர்களின் நலனுக்காக அர்ப்பணிப்புடன் செயல்படும் நிர்வாகக் குழு சங்கத்தின் பணிகளை வழிநடத்துகிறது.",
    leaders: [
      ["Mr. A. Kaviyarasan", "நிறுவனர் மற்றும் வழிகாட்டி"],
      ["Mrs. G. Parameswari", "நிர்வாகக் குழு உறுப்பினர்"],
      ["Mr. M. Pravin Selva Prabhu", "நிர்வாகக் குழு உறுப்பினர்"],
      ["Mr. P. Ayyanar", "நிர்வாகக் குழு உறுப்பினர்"],
      ["Mr. M. James John Paul", "நிர்வாகக் குழு உறுப்பினர்"],
      ["Mr. T. Praveen", "நிர்வாகக் குழு உறுப்பினர்"],
      ["Mr. R. Karthikeyan", "நிர்வாகக் குழு உறுப்பினர்"],
      ["Dr. T. Kasiviswanathan", "இரத்தவியல் நிபுணர்"],
    ],
    strengthTitle: "எங்கள் வலிமை",
    strengths: [
      ["2019", "ஆதரவு குழு தொடங்கிய ஆண்டு"],
      ["2023", "HSD பதிவு செய்யப்பட்ட ஆண்டு"],
      ["70+", "பதிவு செய்யப்பட்ட உறுப்பினர்கள்"],
      ["தொடர்ந்து", "சமூக ஆதரவு முயற்சிகள்"],
    ],
    joinEyebrow: "சமூகத்தில் இணையுங்கள்",
    joinTitle: "ஒன்றிணைந்து ஆதரவை வலுப்படுத்துவோம்.",
    joinParagraphs: [
      "ஹீமோபிலியா ஒருவரின் எதிர்காலத்தையோ இலக்குகளையோ தீர்மானிக்கக்கூடாது. உரிய சிகிச்சை, வழிகாட்டுதல், கல்வி மற்றும் சமூக ஆதரவு, நிறைவான சுதந்திரமான வாழ்வை உருவாக்க உதவும்.",
      "தனிநபர்கள், சுகாதார நிபுணர்கள், நிறுவனங்கள் மற்றும் நலன் விரும்பிகள் எங்களுடன் இணையலாம். ஒன்றிணைந்து நம் சமூகத்தில் உள்ள தனிநபர்களுக்கும் குடும்பங்களுக்கும் ஆதரவை வலுப்படுத்துவோம்.",
    ],
    joinAction: "எங்களுடன் இணையுங்கள்",
    careTagline: "அக்கறை · ஆதரவு · வாய்ப்பு",
  },
};

const translations = {
  en: {
    location: "Dindigul, Tamil Nadu, India",
    nav: ["Home", "About", "Hemophilia", "Services", "Events", "Gallery", "Contact"],
    join: "Join our community",
    heroEyebrow: "Together for a better life",
    heroTitle: ["Empowering lives.", "Supporting hope."],
    heroBody:
      "Together for a better tomorrow—for people affected by hemophilia and other bleeding disorders.",
    donate: "Support our work",
    learn: "Get to know us",
    communityNote: "Local care. A stronger community.",
    trustLine: "A community-led society serving Dindigul District",
    pillars: [
      ["Medical guidance", "Helping families find the right support"],
      ["Awareness", "Building understanding in our community"],
      ["Peer connection", "Bringing people and families together"],
      ["Education", "Encouraging learning and opportunity"],
    ],
    hemophiliaLabel: "Understand hemophilia",
    hemophiliaTitle: "Knowledge makes a difference",
    hemophiliaBody:
      "Hemophilia is a rare inherited bleeding disorder in which blood does not clot as it should. With timely diagnosis, appropriate care and a supportive community, people affected can find better ways to manage their health.",
    hemophiliaLink: "Learn the essentials",
    medicalNotice:
      "This is general educational information, not medical advice. Always consult a qualified healthcare professional about diagnosis or treatment.",
    servicesLabel: "How we help",
    servicesTitle: "Support for every step",
    servicesIntro:
      "We connect individuals and families with information, community and practical support.",
    services: [
      ["Medical support & guidance", "Help navigating care and finding reliable information.", Stethoscope],
      ["Awareness programmes", "Community sessions and health awareness activities.", Ribbon],
      ["Support groups & networking", "A welcoming space to learn from one another.", UsersRound],
      ["Education & scholarships", "Encouraging learning and access to opportunity.", GraduationCap],
      ["Physiotherapy support", "Promoting movement, wellbeing and informed support.", Accessibility],
      ["Community welfare", "Bringing people together through care and shared action.", HandHeart],
    ],
    eventsLabel: "Together in action",
    eventsTitle: "Community events & updates",
    eventsIntro:
      "A look back at awareness programmes and activities shared by the society.",
    pastEvents: "Past activities",
    events: [
      ["14", "JUN", "2026", "Physiotherapy kit distribution & awareness programme", "Dindigul"],
      ["10", "MAY", "2026", "World Hemophilia Day celebration", "Dindigul"],
      ["23", "MAR", "2025", "Factor assay camp", "Dindigul"],
    ],
    eventLink: "Ask about future events",
    supportEyebrow: "Stand with our community",
    supportTitle: "Your support helps us reach more families",
    supportBody:
      "Your encouragement helps grow awareness, connection and practical support for people affected by hemophilia.",
    supportLink: "Talk with us about supporting",
    noPayments: "For now, please contact us to discuss ways to support. Online payments are not enabled.",
    membershipLabel: "Become part of our community",
    membershipTitle: "We’re stronger together.",
    membershipBody:
      "Connect with the society to learn about membership and how you can take part in our work.",
    membershipLink: "Enquire about membership",
    enquiryTitle: "Send us an enquiry",
    enquiryIntro: "Fill in the form and our team will get back to you.",
    enquiryTopicLabel: "What would you like to enquire about?",
    supportOption: "Ways to support",
    membershipOption: "Membership",
    generalOption: "General enquiry",
    nameLabel: "Your name",
    emailFieldLabel: "Email address",
    phoneFieldLabel: "Phone number (optional)",
    messageLabel: "How can we help?",
    submitEnquiry: "Send enquiry",
    submittingEnquiry: "Sending...",
    enquirySuccess: "Thank you. Your enquiry has been sent.",
    enquiryError: "We couldn’t send your enquiry. Please try again or email us directly.",
    enquiryPrivacy:
      "Your details will be used to respond to this enquiry. Please do not include sensitive medical information.",
    galleryLabel: "Moments of care",
    galleryTitle: "A community built on connection",
    galleryBody:
      "Every conversation, awareness programme and shared experience brings us closer.",
    galleryLink: "Get in touch to share your story",
    contactLabel: "We’re here to help",
    contactTitle: "Let’s start a conversation",
    contactBody:
      "Have a question, need information or want to get involved? We’d be glad to hear from you.",
    addressLabel: "Find us",
    phoneLabel: "Call us",
    emailLabel: "Email us",
    contactButton: "Send us an email",
    footerSummary:
      "Together, we can build a more informed, supported and hopeful community.",
    quickLinks: "Quick links",
    privacy: "Privacy & information",
    privacyBody:
      "Information submitted through the enquiry form is stored so we can respond to your message. Please do not include sensitive medical information.",
    copyright: "A non-profit charitable society",
    tagline: "Together for a better life",
  },
  ta: {
    location: "திண்டுக்கல், தமிழ்நாடு, இந்தியா",
    nav: ["முகப்பு", "எங்களைப் பற்றி", "ஹீமோபிலியா", "சேவைகள்", "நிகழ்வுகள்", "புகைப்படங்கள்", "தொடர்பு"],
    join: "எங்கள் சமூகத்தில் இணையுங்கள்",
    heroEyebrow: "ஒன்றாக, சிறந்த வாழ்விற்காக",
    heroTitle: ["வாழ்வை வலுப்படுத்தி,", "நம்பிக்கையை வளர்ப்போம்."],
    heroBody:
      "ஹீமோபிலியா மற்றும் பிற இரத்தப்போக்கு குறைபாடுகளால் பாதிக்கப்பட்டவர்களுக்கு சிறந்த நாளையை உருவாக்குவோம்.",
    donate: "எங்கள் பணிக்கு ஆதரவு",
    learn: "எங்களை அறிந்துகொள்ளுங்கள்",
    communityNote: "உள்ளூர் ஆதரவு. வலுவான சமூகம்.",
    trustLine: "திண்டுக்கல் மாவட்ட மக்களுடன் இணைந்து செயல்படும் அமைப்பு",
    pillars: [
      ["மருத்துவ வழிகாட்டுதல்", "சரியான ஆதரவைப் பெற உதவுகிறோம்"],
      ["விழிப்புணர்வு", "சமூகத்தில் புரிதலை வளர்க்கிறோம்"],
      ["பரஸ்பர இணைப்பு", "குடும்பங்களை ஒன்றிணைக்கிறோம்"],
      ["கல்வி", "கற்றல் மற்றும் வாய்ப்புகளை ஊக்குவிக்கிறோம்"],
    ],
    hemophiliaLabel: "ஹீமோபிலியாவைப் புரிந்துகொள்வோம்",
    hemophiliaTitle: "அறிவு மாற்றத்தை உருவாக்கும்",
    hemophiliaBody:
      "ஹீமோபிலியா என்பது இரத்தம் இயல்பாக உறையாத அரிய பரம்பரை இரத்தப்போக்கு குறைபாடாகும். சரியான நேரத்தில் கண்டறிதல், தகுந்த பராமரிப்பு மற்றும் சமூக ஆதரவு முக்கியமானவை.",
    hemophiliaLink: "அடிப்படை தகவல்களை அறியுங்கள்",
    medicalNotice:
      "இது பொதுவான கல்வித் தகவல் மட்டுமே; மருத்துவ ஆலோசனை அல்ல. நோயறிதல் மற்றும் சிகிச்சைக்கு தகுதியான சுகாதார நிபுணரை அணுகவும்.",
    servicesLabel: "எங்கள் உதவிகள்",
    servicesTitle: "ஒவ்வொரு படியிலும் ஆதரவு",
    servicesIntro:
      "தனிநபர்களையும் குடும்பங்களையும் தகவல், சமூகம் மற்றும் நடைமுறை ஆதரவுடன் இணைக்கிறோம்.",
    services: [
      ["மருத்துவ ஆதரவு & வழிகாட்டுதல்", "பராமரிப்பு மற்றும் நம்பகமான தகவல்களைப் பெற உதவி.", Stethoscope],
      ["விழிப்புணர்வு நிகழ்ச்சிகள்", "சமூக அமர்வுகள் மற்றும் சுகாதார விழிப்புணர்வு.", Ribbon],
      ["ஆதரவு குழுக்கள்", "ஒருவரிடமிருந்து ஒருவர் கற்றுக்கொள்ளும் இடம்.", UsersRound],
      ["கல்வி & உதவித்தொகை", "கல்வி மற்றும் வாய்ப்புகளை ஊக்குவித்தல்.", GraduationCap],
      ["உடற்பயிற்சி ஆதரவு", "இயக்கம் மற்றும் நலனை ஊக்குவித்தல்.", Accessibility],
      ["சமூக நலன்", "அக்கறை மற்றும் கூட்டு முயற்சியால் இணைதல்.", HandHeart],
    ],
    eventsLabel: "செயல்பாட்டில் ஒன்றிணைவோம்",
    eventsTitle: "சமூக நிகழ்வுகள் & செய்திகள்",
    eventsIntro:
      "சங்கம் நடத்திய விழிப்புணர்வு நிகழ்ச்சிகள் மற்றும் செயல்பாடுகளின் நினைவுகள்.",
    pastEvents: "நடைபெற்ற நிகழ்வுகள்",
    events: [
      ["14", "ஜூன்", "2026", "உடற்பயிற்சி சாதனங்கள் வழங்கல் & விழிப்புணர்வு நிகழ்ச்சி", "திண்டுக்கல்"],
      ["10", "மே", "2026", "உலக ஹீமோபிலியா தினக் கொண்டாட்டம்", "திண்டுக்கல்"],
      ["23", "மார்", "2025", "காரணி பரிசோதனை முகாம்", "திண்டுக்கல்"],
    ],
    eventLink: "எதிர்கால நிகழ்வுகள் பற்றி கேளுங்கள்",
    supportEyebrow: "எங்கள் சமூகத்துடன் துணைநிற்கவும்",
    supportTitle: "உங்கள் ஆதரவு மேலும் பல குடும்பங்களைச் சென்றடையும்",
    supportBody:
      "உங்கள் ஊக்கம், ஹீமோபிலியாவால் பாதிக்கப்பட்டவர்களுக்கான விழிப்புணர்வு, இணைப்பு மற்றும் ஆதரவை வளர்க்க உதவும்.",
    supportLink: "ஆதரவு குறித்து பேசுங்கள்",
    noPayments: "ஆதரவு வழிகளைப் பற்றி எங்களைத் தொடர்புகொள்ளுங்கள். இணையவழி பணப்பரிவர்த்தனை வசதி இன்னும் இல்லை.",
    membershipLabel: "எங்கள் சமூகத்தின் ஓர் அங்கமாகுங்கள்",
    membershipTitle: "ஒன்றிணைந்தால் வலிமை அதிகம்.",
    membershipBody:
      "உறுப்பினர் சேர்க்கை மற்றும் எங்கள் பணிகளில் பங்கேற்பது குறித்து அறிய சங்கத்தைத் தொடர்புகொள்ளுங்கள்.",
    membershipLink: "உறுப்பினர் சேர்க்கை பற்றி கேளுங்கள்",
    enquiryTitle: "எங்களிடம் விசாரிக்கவும்",
    enquiryIntro: "படிவத்தை நிரப்புங்கள்; எங்கள் குழு உங்களைத் தொடர்புகொள்ளும்.",
    enquiryTopicLabel: "எதைப் பற்றி விசாரிக்க விரும்புகிறீர்கள்?",
    supportOption: "ஆதரவு வழிகள்",
    membershipOption: "உறுப்பினர் சேர்க்கை",
    generalOption: "பொதுவான விசாரணை",
    nameLabel: "உங்கள் பெயர்",
    emailFieldLabel: "மின்னஞ்சல் முகவரி",
    phoneFieldLabel: "தொலைபேசி எண் (விருப்பத்தேர்வு)",
    messageLabel: "எவ்வாறு உதவலாம்?",
    submitEnquiry: "விசாரணையை அனுப்புங்கள்",
    submittingEnquiry: "அனுப்பப்படுகிறது...",
    enquirySuccess: "நன்றி. உங்கள் விசாரணை அனுப்பப்பட்டது.",
    enquiryError: "விசாரணையை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது நேரடியாக மின்னஞ்சல் அனுப்பவும்.",
    enquiryPrivacy:
      "உங்கள் விசாரணைக்கு பதிலளிக்க உங்கள் விவரங்கள் பயன்படுத்தப்படும். முக்கியமான மருத்துவத் தகவல்களைப் பகிர வேண்டாம்.",
    galleryLabel: "அக்கறையின் தருணங்கள்",
    galleryTitle: "இணைப்பால் உருவாகும் சமூகம்",
    galleryBody:
      "ஒவ்வொரு உரையாடலும், விழிப்புணர்வு நிகழ்ச்சியும், பகிரப்பட்ட அனுபவமும் நம்மை நெருக்கமாக்குகின்றன.",
    galleryLink: "உங்கள் கதையைப் பகிர தொடர்புகொள்ளுங்கள்",
    contactLabel: "உதவ நாங்கள் இருக்கிறோம்",
    contactTitle: "உரையாடலைத் தொடங்குவோம்",
    contactBody:
      "கேள்வி, தகவல் அல்லது பங்கேற்க விருப்பமா? உங்களிடமிருந்து கேட்க மகிழ்வோம்.",
    addressLabel: "எங்கள் இருப்பிடம்",
    phoneLabel: "தொலைபேசி",
    emailLabel: "மின்னஞ்சல்",
    contactButton: "மின்னஞ்சல் அனுப்புங்கள்",
    footerSummary:
      "அறிவும் ஆதரவும் நம்பிக்கையும் நிறைந்த சமூகத்தை ஒன்றாக உருவாக்குவோம்.",
    quickLinks: "விரைவு இணைப்புகள்",
    privacy: "தனியுரிமை & தகவல்",
    privacyBody:
      "உங்கள் செய்திக்கு பதிலளிக்க விசாரணைப் படிவத்தில் அளிக்கும் தகவல்கள் சேமிக்கப்படும். முக்கியமான மருத்துவத் தகவல்களைப் பகிர வேண்டாம்.",
    copyright: "இலாப நோக்கமற்ற தொண்டு அமைப்பு",
    tagline: "ஒன்றாக, சிறந்த வாழ்விற்காக",
  },
};

const navTargets = ["home", "about", "hemophilia", "services", "events", "gallery", "contact"];

function LogoMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <img src="/images/hsd-logo.png" alt="" />
    </span>
  );
}

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`section-heading${centered ? " is-centered" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function ContactLink({ children, href, icon: Icon }) {
  return (
    <a className="contact-link" href={href}>
      <span className="contact-link-icon">
        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span>{children}</span>
    </a>
  );
}

function App() {
  const [language, setLanguage] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState("general");
  const [enquiryStatus, setEnquiryStatus] = useState("");
  const [isSubmittingEnquiry, setIsSubmittingEnquiry] = useState(false);
  const t = translations[language];
  const about = aboutContent[language];
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const isAboutPage = location.pathname === "/about";
  const isAdminPage = location.pathname === "/admin";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    setMenuOpen(false);
    if (location.hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  function closeMenu() {
    setMenuOpen(false);
  }

  async function submitEnquiry(event) {
    event.preventDefault();
    setEnquiryStatus("");
    setIsSubmittingEnquiry(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const topicLabels = {
      support: t.supportOption,
      membership: t.membershipOption,
      general: t.generalOption,
    };

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          subject: topicLabels[enquiryTopic],
          message: formData.get("message"),
        }),
      });

      if (!response.ok) {
        throw new Error(t.enquiryError);
      }

      form.reset();
      setEnquiryStatus(t.enquirySuccess);
    } catch {
      setEnquiryStatus(t.enquiryError);
    } finally {
      setIsSubmittingEnquiry(false);
    }
  }

  if (isAdminPage) {
    return <AdminPage />;
  }

  return (
    <div className="site-shell">
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <div className="utility-contact">
            <span className="utility-item">
              <MapPin size={14} aria-hidden="true" />
              {t.location}
            </span>
            <a className="utility-item" href={`tel:${phoneLink}`}>
              <Phone size={14} aria-hidden="true" />
              {phoneNumber}
            </a>
            <a className="utility-item utility-email" href={`mailto:${emailAddress}`}>
              <Mail size={14} aria-hidden="true" />
              {emailAddress}
            </a>
          </div>
          <div className="language-switch" aria-label="Select language">
            <button
              type="button"
              onClick={() => setLanguage("ta")}
              aria-pressed={language === "ta"}
            >
              தமிழ்
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              English
            </button>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="site-container header-inner">
          <Link className="brand" to="/" onClick={closeMenu} aria-label="Hemophilia Society Dindigul home">
            <LogoMark />
            <span className="brand-copy">
              <span className="brand-name">HEMOPHILIA SOCIETY</span>
              <span className="brand-place">DINDIGUL</span>
              <span className="brand-tagline">{t.tagline}</span>
            </span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

          <nav
            id="primary-navigation"
            className={`primary-navigation${menuOpen ? " is-open" : ""}`}
            aria-label="Primary navigation"
          >
            {t.nav.map((label, index) => (
              <Link
                key={navTargets[index]}
                to={
                  index === 1
                    ? "/about"
                    : isAboutPage
                      ? `/#${navTargets[index]}`
                      : `#${navTargets[index]}`
                }
                onClick={closeMenu}
              >
                {label}
              </Link>
            ))}
            <Link className="nav-join" to={isAboutPage ? "/#membership" : "#membership"} onClick={closeMenu}>
              {t.join}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/about" element={<AboutPage content={about} />} />
          <Route path="*" element={
            <>
        <section className="hero-section" id="home">
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="site-container hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow">
                <span className="eyebrow-line" />
                {t.heroEyebrow}
              </p>
              <h1>
                <span className="hero-heading-line hero-heading-line-first">{t.heroTitle[0]}</span>
                <span className="hero-heading-line hero-heading-line-second">{t.heroTitle[1]}</span>
              </h1>
              <p className="hero-description">{t.heroBody}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#support">
                  <Heart size={18} fill="currentColor" aria-hidden="true" />
                  {t.donate}
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <Link className="button button-outline" to="/about">
                  {t.learn}
                  <ArrowDownRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <div className="hero-trust">
                <span className="trust-check"><Check size={14} aria-hidden="true" /></span>
                <span>{t.trustLine}</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-visual-frame">
                <img
                  src="/images/hope-hero.svg"
                  alt=""
                  className="hero-illustration"
                  fetchPriority="high"
                />
                <div className="hero-note">
                  <span className="hero-note-icon"><HeartHandshake size={20} aria-hidden="true" /></span>
                  <span>
                    <strong>{t.communityNote}</strong>
                    <small>Hemophilia Society Dindigul</small>
                  </span>
                </div>
                <div className="hero-orbit" aria-hidden="true" />
              </div>
              <span className="hero-vertical-label">CARE · COMMUNITY · CONFIDENCE</span>
            </div>
          </div>
          <div className="hero-bottom-rule" aria-hidden="true" />
        </section>

        <section className="pillars-section" aria-label="Our focus">
          <div className="site-container pillars-grid">
            {t.pillars.map(([title, detail], index) => {
              const icons = [Stethoscope, Ribbon, UsersRound, GraduationCap];
              const Icon = icons[index];
              return (
                <div className="pillar" key={title}>
                  <span className={`pillar-icon pillar-icon-${index + 1}`}>
                    <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="pillar-copy">
                    <strong>{title}</strong>
                    <small>{detail}</small>
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="about-teaser section-space" id="about">
          <div className="site-container about-teaser-grid">
            <div className="about-teaser-visual">
              <img
                src="/images/hsd-logo.png"
                alt="Hemophilia Society Dindigul logo"
                loading="lazy"
              />
              <span className="about-teaser-year">
                <strong>2019</strong>
                <small>{about.milestones[0][1]}</small>
              </span>
            </div>
            <div className="about-teaser-copy">
              <p className="eyebrow">{about.aboutEyebrow}</p>
              <h2>{about.brandLine}</h2>
              <p>{about.storyParagraphs[0]}</p>
              <div className="about-teaser-facts">
                <span><strong>2023</strong>{about.strengths[1][1]}</span>
                <span><strong>70+</strong>{about.strengths[2][1]}</span>
              </div>
              <Link className="button button-primary" to="/about">
                {about.aboutAction}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="hemophilia-section section-space" id="hemophilia">
          <div className="site-container">
            <div className="hemophilia-card">
              <div className="hemophilia-symbol" aria-hidden="true">
                <span className="symbol-ring"><Ribbon size={44} strokeWidth={1.6} /></span>
                <span className="symbol-dot symbol-dot-one" />
                <span className="symbol-dot symbol-dot-two" />
              </div>
              <div className="hemophilia-copy">
                <p className="eyebrow">{t.hemophiliaLabel}</p>
                <h2>{t.hemophiliaTitle}</h2>
                <p>{t.hemophiliaBody}</p>
                <a className="hemophilia-link" href="#contact">
                  {t.hemophiliaLink}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="medical-notice">
                <ShieldCheck size={17} aria-hidden="true" />
                <p>{t.medicalNotice}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-space" id="services">
          <div className="site-container">
            <SectionHeading
              eyebrow={t.servicesLabel}
              title={t.servicesTitle}
              description={t.servicesIntro}
            />
            <div className="services-grid">
              {t.services.map(([title, description, Icon], index) => (
                <article className="service-card" key={title}>
                  <span className={`service-icon service-icon-${index + 1}`}>
                    <Icon size={27} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="service-card-index">0{index + 1}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="events-section section-space" id="events">
          <div className="site-container events-layout">
            <div className="events-intro">
              <p className="eyebrow">{t.eventsLabel}</p>
              <h2>{t.eventsTitle}</h2>
              <p>{t.eventsIntro}</p>
              <a className="text-link" href={`mailto:${emailAddress}?subject=${encodeURIComponent(t.eventLink)}`}>
                {t.eventLink}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <div className="events-calendar-badge" aria-hidden="true">
                <CalendarDays size={28} />
                <span>COMMUNITY<br />IN ACTION</span>
              </div>
            </div>
            <div className="events-list-wrap">
              <div className="events-list-heading">
                <span className="events-list-icon"><CalendarDays size={19} aria-hidden="true" /></span>
                <h3>{t.pastEvents}</h3>
              </div>
              <div className="events-list">
                {t.events.map(([day, month, year, title, place]) => (
                  <article className="event-item" key={`${day}-${month}-${year}`}>
                    <div className="event-date">
                      <strong>{day}</strong>
                      <span>{month}</span>
                    </div>
                    <div className="event-details">
                      <p className="event-title">{title}</p>
                      <span className="event-place"><MapPin size={13} aria-hidden="true" />{place}</span>
                    </div>
                    <span className="event-year">{year}</span>
                  </article>
                ))}
              </div>
              <p className="events-footnote">
                <CalendarDays size={14} aria-hidden="true" />
                {language === "en" ? "Dates shown are completed activities." : "காட்டப்பட்டுள்ள தேதிகள் நிறைவடைந்த நிகழ்வுகளுக்கானவை."}
              </p>
            </div>
          </div>
        </section>

        <section className="support-section" id="support">
          <div className="site-container">
            <div className="support-card">
              <div className="support-art" aria-hidden="true">
                <span className="support-heart"><Heart size={44} fill="currentColor" /></span>
                <span className="support-art-orbit" />
              </div>
              <div className="support-copy">
                <p className="eyebrow">{t.supportEyebrow}</p>
                <h2>{t.supportTitle}</h2>
                <p>{t.supportBody}</p>
                <small className="payment-note">{t.noPayments}</small>
              </div>
              <a
                className="button button-light"
                href="#contact-form"
                onClick={() => {
                  setEnquiryTopic("support");
                  setEnquiryStatus("");
                }}
              >
                {t.supportLink}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="membership-section section-space" id="membership">
          <div className="site-container membership-grid">
            <div className="membership-copy">
              <div className="membership-graphic" aria-hidden="true">
                <UsersRound size={52} strokeWidth={1.5} />
                <span><Heart size={16} fill="currentColor" /></span>
              </div>
              <div>
                <p className="eyebrow">{t.membershipLabel}</p>
                <h2>{t.membershipTitle}</h2>
                <p>{t.membershipBody}</p>
                <a
                  className="button button-primary"
                  href="#contact-form"
                  onClick={() => {
                    setEnquiryTopic("membership");
                    setEnquiryStatus("");
                  }}
                >
                  {t.membershipLink}
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="gallery-preview" id="gallery">
              <div className="gallery-preview-copy">
                <p className="eyebrow">{t.galleryLabel}</p>
                <h2>{t.galleryTitle}</h2>
                <p>{t.galleryBody}</p>
                <a className="text-link" href={`mailto:${emailAddress}?subject=${encodeURIComponent(t.galleryLink)}`}>
                  {t.galleryLink}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="gallery-art" aria-hidden="true">
                <span className="gallery-art-sun" />
                <span className="gallery-art-person person-one" />
                <span className="gallery-art-person person-two" />
                <span className="gallery-art-person person-three" />
                <span className="gallery-art-ground" />
                <ImageIcon className="gallery-art-icon" size={18} />
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-space" id="contact">
          <div className="site-container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">{t.contactLabel}</p>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactBody}</p>
              <a className="button button-primary" href={`mailto:${emailAddress}`}>
                <Mail size={17} aria-hidden="true" />
                {t.contactButton}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-card">
              <ContactLink icon={MapPin} href="https://maps.google.com/?q=Dindigul%2C+Tamil+Nadu%2C+India">
                <small>{t.addressLabel}</small>
                <strong>{t.location}</strong>
              </ContactLink>
              <ContactLink icon={Phone} href={`tel:${phoneLink}`}>
                <small>{t.phoneLabel}</small>
                <strong>{phoneNumber}</strong>
              </ContactLink>
              <ContactLink icon={Mail} href={`mailto:${emailAddress}`}>
                <small>{t.emailLabel}</small>
                <strong>{emailAddress}</strong>
              </ContactLink>
            </div>
          </div>
          <div className="site-container enquiry-form-wrap" id="contact-form">
            <form className="enquiry-form" onSubmit={submitEnquiry}>
              <div className="enquiry-form-heading">
                <p className="eyebrow">{t.contactLabel}</p>
                <h2>{t.enquiryTitle}</h2>
                <p>{t.enquiryIntro}</p>
              </div>
              <label>
                {t.enquiryTopicLabel}
                <select
                  value={enquiryTopic}
                  onChange={(event) => setEnquiryTopic(event.target.value)}
                >
                  <option value="support">{t.supportOption}</option>
                  <option value="membership">{t.membershipOption}</option>
                  <option value="general">{t.generalOption}</option>
                </select>
              </label>
              <div className="enquiry-form-fields">
                <label>
                  {t.nameLabel}
                  <input name="name" type="text" autoComplete="name" maxLength="160" required />
                </label>
                <label>
                  {t.emailFieldLabel}
                  <input name="email" type="email" autoComplete="email" maxLength="191" required />
                </label>
                <label>
                  {t.phoneFieldLabel}
                  <input name="phone" type="tel" autoComplete="tel" maxLength="30" />
                </label>
                <label className="enquiry-message-field">
                  {t.messageLabel}
                  <textarea name="message" rows="5" maxLength="10000" required />
                </label>
              </div>
              <p className="enquiry-privacy">{t.enquiryPrivacy}</p>
              <div className="enquiry-form-actions">
                <button className="button button-primary" type="submit" disabled={isSubmittingEnquiry}>
                  {isSubmittingEnquiry ? t.submittingEnquiry : t.submitEnquiry}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
                {enquiryStatus && (
                  <p
                    className={`enquiry-status${enquiryStatus === t.enquirySuccess ? " is-success" : " is-error"}`}
                    role={enquiryStatus === t.enquirySuccess ? "status" : "alert"}
                  >
                    {enquiryStatus}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
            </>
          } />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <div className="footer-brand">
            <Link className="brand brand-footer" to="/">
              <LogoMark />
              <span className="brand-copy">
                <span className="brand-name">HEMOPHILIA SOCIETY</span>
                <span className="brand-place">DINDIGUL</span>
                <span className="brand-tagline">{t.tagline}</span>
              </span>
            </Link>
            <p>{t.footerSummary}</p>
          </div>
          <div className="footer-links">
            <h2>{t.quickLinks}</h2>
            <Link to="/about">{t.nav[1]}</Link>
            <Link to={isAboutPage ? "/#hemophilia" : "#hemophilia"}>{t.nav[2]}</Link>
            <Link to={isAboutPage ? "/#services" : "#services"}>{t.nav[3]}</Link>
            <Link to={isAboutPage ? "/#events" : "#events"}>{t.nav[4]}</Link>
            <Link to={isAboutPage ? "/#membership" : "#membership"}>{t.join}</Link>
          </div>
          <div className="footer-contact">
            <h2>{t.contactLabel}</h2>
            <a href={`tel:${phoneLink}`}><Phone size={15} aria-hidden="true" />{phoneNumber}</a>
            <a href={`mailto:${emailAddress}`}><Mail size={15} aria-hidden="true" />{emailAddress}</a>
            <span><MapPin size={15} aria-hidden="true" />{t.location}</span>
          </div>
          <div className="footer-privacy" id="privacy">
            <h2>{t.privacy}</h2>
            <p>{t.privacyBody}</p>
            <a href={`mailto:${emailAddress}?subject=${encodeURIComponent(t.privacy)}`}>
              {t.contactButton}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="site-container footer-bottom-inner">
            <p>© {currentYear} Hemophilia Society Dindigul</p>
            <span>{t.copyright}</span>
            <span className="footer-tagline">{t.tagline} <Heart size={14} fill="currentColor" aria-hidden="true" /></span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
