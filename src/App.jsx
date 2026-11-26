import { useState, useEffect } from "react";
import "./index.css";
import { supabase } from "./supabase";
import logo from "./assets/awasar-logo-transparent.png";
import founderPhoto from "./assets/yogesh.jpg";

const translations = {
  english: {
    chooseLanguage: "Choose your language",
    chooseLanguageNepali: "आफ्नो सुविधाअनुसार भाषा छान्नुहोस्",
    selectLanguage: "Select your preferred language to continue.",
    continue: "Continue",
    continueEnglish: "Continue in English",
    continueNepali: "नेपालीमा जारी राख्नुहोस्",
    changeLanguageAnytime: "You can change your language anytime.",
    back: "← Back",
    close: "Close",
    opportunityForEveryone: "Opportunity for everyone",
    opportunity: "Opportunity",
    displayAccessibility: "DISPLAY & ACCESSIBILITY",
    aboutAwasarNepal: "ABOUT AWASAR NEPAL",
    heroBadge: "🇳🇵 Built for Nepal · Open opportunities for everyone",
    heroTitle: "Find the opportunity",
    heroTitleAccent: " made for you.",
    heroTitleMain: "Find the opportunity",
    heroDescription: "Scholarships, jobs, internships, training, competitions and more — discover opportunities that match your goals.",
    builtForNepal: "🇳🇵 Built for Nepal · Open opportunities for everyone",
    getStarted: "Get Started",
    scholarshipShort: "Scholarship",
    internshipShort: "Internship",
    jobShort: "Job",
    trainingShort: "Training",
    newJob: "New Job",
    justAdded: "Just added",
    forYou: "For you",
    opportunities: "Opportunities",
    organizations: "Organizations",
    categories: "Categories",
    madeForNepal: "Made for Nepal",
    heroDescription: "Scholarships, jobs, internships, training, competitions and more — discover opportunities that match your goals.",
    searchOpportunities: "Search opportunities...",
    search: "Search",
    exploreOpportunities: "🔎 Explore Opportunities",
    findMyOpportunity: "🤖 Find My Opportunity",
    popular: "Popular:",
    exploreBackHome: "← Back to Home",
    exploreBadge: "AWASAR NEPAL OPPORTUNITIES",
    exploreTitleMain: "Find your next",
    exploreTitleAccent: " opportunity.",
    exploreDescription: "Explore scholarships, jobs, internships, training, competitions and business opportunities in one place.",
    exploreSearchPlaceholder: "Search opportunities, organizations or locations...",
    exploreDiscover: "DISCOVER",
    exploreOpportunitiesForYou: "Opportunities for you",
    exploreOpportunitiesFound: "opportunities found",
    exploreAllCategories: "All Categories",
    exploreAllLocations: "All Locations",
    exploreNepal: "Nepal",
    exploreKathmandu: "Kathmandu",
    exploreLalitpur: "Lalitpur",
    exploreInternational: "International",
    exploreOnline: "Online",
    exploreClearFilters: "Clear Filters",
    exploreNoOpportunities: "No opportunities found",
    exploreTryAnotherSearch: "Try another search or change your filters.",
    exploreNew: "New",
    exploreAwasarPartner: "Awasar Nepal Partner",
    scholarship: "Scholarship",
    internship: "Internship",
    job: "Job",
    training: "Training",
    categoryScholarships: "Scholarships",
    categoryScholarshipsText: "Find scholarships & funding",
    categoryJobs: "Jobs",
    categoryJobsText: "Discover your next career",
    categoryInternships: "Internships",
    categoryInternshipsText: "Build real-world experience",
    categoryTraining: "Training",
    categoryTrainingText: "Learn new skills for free",
    categoryCompetitions: "Competitions",
    categoryCompetitionsText: "Show your talent",
    categoryBusiness: "Business",
    categoryBusinessText: "Grow your business ideas",
    explore: "EXPLORE",
    whatLookingFor: "What are you looking for?",
    viewAll: "View all",
    discover: "DISCOVER",
    opportunitiesForYou: "Opportunities for you",
    showLess: "Show Less",
    exploreAll: "Explore All",
    allCategories: "All Categories",
    scholarships: "Scholarships",
    jobs: "Jobs",
    internships: "Internships",
    training: "Training",
    competitions: "Competitions",
    business: "Business",
    allLocations: "All Locations",
    nepal: "Nepal",
    kathmandu: "Kathmandu",
    lalitpur: "Lalitpur",
    international: "International",
    online: "Online",
    remote: "Remote",
    clearFilters: "Clear Filters",
    noOpportunitiesFound: "No opportunities found. Try another search.",
    match: "Match",
    awasarNepalPartner: "Awasar Nepal Partner",
    viewOpportunity: "View Opportunity",
    aiPoweredMatching: "AI POWERED MATCHING",
    opportunitiesMatched: "Opportunities matched for you.",
    basedOnProfile: "Based on your education, location, interests and goals, here are your best matches.",
    whyMatchesYou: "Why this matches you",
    unlockMoreOpportunities: "Unlock more opportunities.",
    premiumDescription: "Get powerful tools to help you find, save and manage opportunities more easily.",
    aiOpportunityFinder: "AI Opportunity Finder",
    aiOpportunityFinderText: "Tell us your goals and discover opportunities that match you.",
    tryNow: "Try Now",
    resumeChecker: "Resume Checker",
    resumeCheckerText: "Get helpful feedback to improve your CV and resume.",
    comingSoon: "Coming Soon",
    personalizedMatches: "Personalized Matches",
    personalizedMatchesText: "Get opportunity recommendations based on your interests.",
    savedOpportunities: "Saved Opportunities",
    savedOpportunitiesText: "Save opportunities and keep track of the ones you love.",
    saved: "Saved",
    morePowerfulFeatures: "More powerful features are coming soon 🚀",
    getPremium: "Get Premium",
    yourNextStep: "YOUR NEXT STEP",
    stopSearchingEverywhere: "Stop searching everywhere.",
    ctaDescription: "Create your profile and let Awasar Nepal help you discover opportunities that fit you.",
    myDashboard: "My Dashboard",
    settingsPrivacy: "Settings & Privacy",
accountSecurity: "Account & Security",
profilePrivacy: "Profile Privacy",
notifications: "Notifications",
accountManagement: "Account Management",
changePassword: "Change Password",
changePasswordDescription: "Update your password to keep your account secure.",
newPassword: "New Password",
enterNewPassword: "Enter new password",
confirmNewPassword: "Confirm New Password",
confirmNewPasswordPlaceholder: "Confirm new password",
passwordRequirement: "Password must be at least 6 characters.",
enterConfirmPasswordAlert: "Please enter and confirm your new password.",
passwordMinLengthAlert: "Password must be at least 6 characters.",
passwordMismatchAlert: "Passwords do not match.",
emailPhone: "Email & Phone",
loginSecurity: "Login & Security",
profileVisibility: "Profile Visibility",
personalInformation: "Personal Information",
opportunityAlerts: "Opportunity Alerts",
applicationUpdates: "Application Updates",
emailNotifications: "Email Notifications",
downloadMyData: "Download My Data",
deleteAccount: "Delete Account",
deleteAccountWarning: "Are you sure you want to delete your Awasar Nepal account?",
deleteAccountInfo: "Account deletion is a permanent action. Your account information may no longer be available after deletion.",
cancel: "Cancel",
accountDeletionUnavailable: "Account deletion is not available yet. Your account has not been deleted.",
youMustBeLoggedIn: "You must be logged in.",
loginSecurityComingSoon: "Login & Security settings are coming soon.",
profileVisibilityComingSoon: "Profile Visibility settings are coming soon.",
personalInformationComingSoon: "Personal Information settings are coming soon.",
opportunityAlertsComingSoon: "Opportunity Alerts settings are coming soon.",
applicationUpdatesComingSoon: "Application Updates settings are coming soon.",
emailNotificationsComingSoon: "Email Notifications settings are coming soon.",
accountDataDownloaded: "Your Awasar Nepal account data has been downloaded.",
location: "Location",
deadline: "Deadline",
education: "Education",
fundingSalary: "Funding / Salary",
aboutThisOpportunity: "About this opportunity",
whoCanApply: "Who can apply?",
requirements: "Requirements",
requirementsProvidedByOrganization: "Please follow the requirements provided by the organization.",
submitOpportunityTitle: "Submit an Opportunity",
submitOpportunityDescription: "Share a genuine opportunity with the Awasar Nepal community. Every submission is reviewed before publishing.",
opportunityTitleLabel: "Opportunity Title",
opportunityTitlePlaceholder: "Example: Global Scholarship 2026",
organizationNameLabel: "Organization Name",
organizationNamePlaceholder: "Organization offering this opportunity",
selectCategory: "Select Category",
locationPlaceholder: "Example: Kathmandu / Online / International",
applicationDeadline: "Application Deadline",
opportunityDescriptionLabel: "Opportunity Description",
opportunityDescriptionPlaceholder: "Describe the opportunity...",
officialApplicationLink: "Official Application Link",
submitForReview: "Submit for Review →",
aiFinderTitle: "AI Opportunity Finder",
aiFinderDescription: "Tell us about yourself and we’ll find opportunities that match you.",
educationLevel: "Education Level",
selectYourEducation: "Select your education",
plusTwoHighSchool: "+2 / High School",
bachelor: "Bachelor",
master: "Master",
graduate: "Graduate",
preferredLocation: "Preferred Location",
selectLocation: "Select location",
online: "Online",
abroad: "Abroad",
opportunityType: "Opportunity Type",
selectOpportunityType: "Select opportunity type",
yourInterest: "Your Interest",
interestPlaceholder: "Example: IT, programming, business, marketing...",
yourGoal: "Your Goal",
goalPlaceholder: "Example: I want to gain experience and build my career...",
completeRequiredFields: "Please complete all required fields.",
findMyOpportunities: "Find My Opportunities →",
    helpSupport: "Help & Support",
    giveFeedback: "Give Feedback",
rateYourExperience: "Rate Your Experience",
suggestAFeature: "Suggest a Feature",
reportABug: "Report a Bug",
generalFeedback: "General Feedback",
rateExperienceComingSoon: "Rate Your Experience is coming soon.",
suggestFeatureComingSoon: "Suggest a Feature is coming soon.",
reportBugComingSoon: "Report a Bug is coming soon.",
generalFeedbackComingSoon: "General Feedback is coming soon.",
editProfile: "Edit Profile",
myApplications: "My Applications",
recentlyViewed: "Recently Viewed",
myDeadlineAlerts: "My Deadline Alerts",
recentlyViewedComingSoon: "Recently Viewed is coming soon.",
myDeadlineAlertsComingSoon: "My Deadline Alerts is coming soon.",
    logOut: "Log Out",
    helpCenter: "Help Center",
    contactSupport: "Contact Support",
    reportProblem: "Report a Problem",
    howAwasarWorks: "How Awasar Nepal Works",
    appearance: "Appearance",
    language: "Language",
    textSize: "Text Size",
    accessibility: "Accessibility",
    helpCenterDescription: "Find answers and learn how to use Awasar Nepal.",
    searchHelp: "Search help...",
    backToHelpCenter: "← Back to Help Center",
gettingStarted: "Getting Started",
howToCreateAccount: "How to create an account",
howToFindOpportunities: "How to find opportunities",
howToSaveOpportunities: "How to save opportunities",
howToApply: "How to apply",
findingOpportunities: "Finding Opportunities",
browseOpportunitiesByCategory: "Browse opportunities by category",
searchFilterOpportunities: "Search & filter opportunities",
checkOpportunityDeadlines: "Check opportunity deadlines",
frequentlyAskedQuestions: "Frequently Asked Questions",
faqWhatIsAwasar: "What is Awasar Nepal?",
faqWhatIsAwasarAnswer:
  "Awasar Nepal is a platform designed to help students and job seekers find and manage scholarships, jobs, internships, training, competitions and other opportunities.",
faqCreateAccount: "How do I create an account?",
faqCreateAccountAnswer:
  "Open Sign Up from the Profile menu and create your account by entering the required basic information.",
faqFindOpportunity: "How do I find an opportunity?",
faqFindOpportunityAnswer:
  "Use the search box and category filters to find the opportunities you need.",
stillNeedHelp: "Still need help?",
contactSupportTeam: "Contact our support team for assistance.",
contactSupportComingSoon: "Contact Support is coming soon.",
textSizeComingSoon: "Text Size settings are coming soon.",
accessibilityComingSoon: "Accessibility settings are coming soon.",
howWorksTitle: "How Awasar Nepal Works",
howWorksIntro:
  "Awasar Nepal helps students and job seekers easily find different opportunities.",
howWorksStep1Title: "1. Find Opportunities",
howWorksStep1Text:
  "Find opportunities such as Scholarships, Jobs, Internships, Training and Competitions.",
howWorksStep2Title: "2. Filter What You Need",
howWorksStep2Text:
  "Use categories, search and available filters to find the opportunities you need.",
howWorksStep3Title: "3. Check the Details",
howWorksStep3Text:
  "Check the opportunity description, requirements and deadline to see if it is suitable for you.",
howWorksStep4Title: "4. Apply",
howWorksStep4Text:
  "After finding a suitable opportunity, follow the organization's application process.",
howWorksNote: "A platform that makes it easier to find opportunities.",
exploreOpportunities: "Explore Opportunities",
reportProblemTitle: "Report a Problem",
reportProblemDescription:
  "Tell us about a problem you experienced while using Awasar Nepal.",
selectProblemType: "Select a problem type",
problemType: "Problem Type",
websiteBug: "Website Bug",
loginAccountProblem: "Login / Account Problem",
opportunityInformation: "Opportunity Information",
searchFilterProblem: "Search / Filter Problem",
savedOpportunitiesProblem: "Saved Opportunities",
otherProblem: "Other",
describeProblem: "Describe the Problem",
problemDescriptionPlaceholder: "Please describe what went wrong...",
submitReport: "Submit Report",
reportProblemValidation:
  "Please select a problem type and describe the problem.",
reportProblemSubmitError:
  "Could not submit your report. Please try again.",
reportProblemSuccess:
  "Thank you! Your problem report has been received.",
    createAccountTitle: "How to create an account",
    createAccountDescription: "Create your Awasar Nepal account in a few simple steps.",
    signUpOption: "Sign Up",
    enterBasicInformation: "Enter your basic information.",
    chooseSecurePassword: "Choose a secure password.",
    submitRegistrationForm: "Submit the registration form.",
    afterSigningUp: "After signing up, you can use your account to save and manage opportunities.",
    findOpportunitiesTitle: "How to find opportunities",
    findOpportunitiesDescription:
      "Find scholarships, jobs, internships, training programs and other opportunities on Awasar Nepal.",
    openAwasarHomepage: "Open the Awasar Nepal homepage.",
    useSearchBox: "Use the search box to search for an opportunity.",
    selectOpportunityCategory:
      "Select a category such as Scholarships, Jobs or Internships.",
    useFiltersToNarrow:
      "Use filters to narrow down the opportunities.",
    openOpportunityDetails:
      "Open an opportunity to view its details and deadline.",
    saveOpportunitiesTitle: "How to save opportunities",
    saveOpportunitiesDescription:
      "Save opportunities that you want to check again later.",
    openInterestedOpportunity: "Open an opportunity you are interested in.",
    clickSaveOption: "Click the Save option.",
    opportunityAddedToSavedList:
      "The opportunity will be added to your saved list.",
    openDashboardSavedOpportunities:
      "Open your Dashboard to view your saved opportunities.",
    applyTitle: "How to apply",
    applyDescription:
      "Apply for opportunities by following the application instructions provided by the organization.",
    openOpportunityToApply:
      "Open the opportunity you want to apply for.",
    readEligibilityRequirements:
      "Read the eligibility requirements carefully.",
    checkApplicationDeadline:
      "Check the application deadline.",
    clickApplicationLink:
      "Click the application link or Apply option.",
    completeApplicationOfficialPlatform:
      "Complete the application on the organization's official platform.",
    browseCategoriesTitle: "Browse opportunities by category",
    openOpportunitiesSection: "Open the opportunities section.",
    selectCategory:
      "Select a category such as Scholarships, Jobs, Internships or Training.",
    browseAvailableOpportunities:
      "Browse the available opportunities in that category.",
    browseOpenOpportunityDetails:
      "Open an opportunity to view its details and deadline.",
    searchFilterTitle: "How to search & filter opportunities",
    openAwasarHomepageSearch: "Open the Awasar Nepal homepage.",
    enterKeywordSearchBox: "Enter a keyword in the search box.",
    selectSearchCategory:
      "Select a category such as Scholarships, Jobs, Internships or Training.",
    useAvailableFilters:
      "Use the available filters to narrow down the results.",
    openOpportunityEligibility:
      "Open an opportunity to view its details, eligibility and deadline.",
    english: "English",
    nepali: "नेपाली",
  },

  nepali: {
    chooseLanguage: "आफ्नो भाषा छान्नुहोस्",
    chooseLanguageNepali: "आफ्नो सुविधाअनुसार भाषा छान्नुहोस्",
    selectLanguage: "जारी राख्न आफ्नो मनपर्ने भाषा छान्नुहोस्।",
    continue: "जारी राख्नुहोस्",
    continueEnglish: "English मा जारी राख्नुहोस्",
    continueNepali: "नेपालीमा जारी राख्नुहोस्",
    changeLanguageAnytime: "तपाईंले आफ्नो भाषा जुनसुकै बेला परिवर्तन गर्न सक्नुहुन्छ।",
    back: "← पछाडि",
    close: "बन्द गर्नुहोस्",
    opportunityForEveryone: "सबैका लागि अवसर",
    opportunity: "अवसर",
    displayAccessibility: "प्रदर्शन तथा पहुँच",
    aboutAwasarNepal: "अवसर नेपाल बारे",
    heroBadge: "🇳🇵 नेपालका लागि निर्मित · सबैका लागि खुला अवसरहरू",
    heroTitle: "तपाईंका लागि बनाइएको",
    heroTitleAccent: " अवसर खोज्नुहोस्।",
    heroTitleMain: "तपाईंका लागि बनाइएको",
    heroDescription: "छात्रवृत्ति, जागिर, इन्टर्नशिप, तालिम, प्रतियोगिता तथा अन्य अवसरहरू — तपाईंका लक्ष्यसँग मिल्ने अवसरहरू खोज्नुहोस्।",
    builtForNepal: "🇳🇵 नेपालका लागि निर्मित · सबैका लागि खुला अवसरहरू",
    getStarted: "सुरु गर्नुहोस्",
    scholarshipShort: "छात्रवृत्ति",
    internshipShort: "इन्टर्नशिप",
    jobShort: "जागिर",
    trainingShort: "तालिम",
    newJob: "नयाँ जागिर",
    justAdded: "भर्खरै थपिएको",
    forYou: "तपाईंका लागि",
    opportunities: "अवसरहरू",
    organizations: "संस्थाहरू",
    categories: "श्रेणीहरू",
    madeForNepal: "नेपालका लागि निर्मित",
    heroDescription: "छात्रवृत्ति, जागिर, इन्टर्नशिप, तालिम, प्रतियोगिता तथा अन्य अवसरहरू — तपाईंका लक्ष्यसँग मिल्ने अवसरहरू खोज्नुहोस्।",
    searchOpportunities: "अवसरहरू खोज्नुहोस्...",
    search: "खोज्नुहोस्",
    exploreOpportunities: "🔎 अवसरहरू हेर्नुहोस्",
    findMyOpportunity: "🤖 मेरो अवसर खोज्नुहोस्",
    popular: "लोकप्रिय:",
    exploreBackHome: "← गृहपृष्ठमा फर्कनुहोस्",
    exploreBadge: "अवसर नेपालका अवसरहरू",
    exploreTitleMain: "आफ्नो अर्को",
    exploreTitleAccent: " अवसर खोज्नुहोस्।",
    exploreDescription: "छात्रवृत्ति, जागिर, इन्टर्नशिप, तालिम, प्रतियोगिता तथा व्यवसायिक अवसरहरू एउटै ठाउँमा खोज्नुहोस्।",
    exploreSearchPlaceholder: "अवसर, संस्था वा स्थान खोज्नुहोस्...",
    exploreDiscover: "खोज्नुहोस्",
    exploreOpportunitiesForYou: "तपाईंका लागि अवसरहरू",
    exploreOpportunitiesFound: "अवसरहरू भेटिए",
    exploreAllCategories: "सबै श्रेणी",
    exploreAllLocations: "सबै स्थान",
    exploreNepal: "नेपाल",
    exploreKathmandu: "काठमाडौं",
    exploreLalitpur: "ललितपुर",
    exploreInternational: "अन्तर्राष्ट्रिय",
    exploreOnline: "अनलाइन",
    exploreClearFilters: "फिल्टर हटाउनुहोस्",
    exploreNoOpportunities: "कुनै अवसर भेटिएन",
    exploreTryAnotherSearch: "अर्को खोज प्रयास गर्नुहोस् वा आफ्नो फिल्टर परिवर्तन गर्नुहोस्।",
    exploreNew: "नयाँ",
    exploreAwasarPartner: "अवसर नेपाल साझेदार",
    scholarship: "छात्रवृत्ति",
    internship: "इन्टर्नशिप",
    job: "जागिर",
    training: "तालिम",
    categoryScholarships: "छात्रवृत्ति",
    categoryScholarshipsText: "छात्रवृत्ति तथा आर्थिक सहयोग खोज्नुहोस्",
    categoryJobs: "जागिर",
    categoryJobsText: "आफ्नो अर्को करियर अवसर खोज्नुहोस्",
    categoryInternships: "इन्टर्नशिप",
    categoryInternshipsText: "वास्तविक कामको अनुभव हासिल गर्नुहोस्",
    categoryTraining: "तालिम",
    categoryTrainingText: "निःशुल्क नयाँ सीपहरू सिक्नुहोस्",
    categoryCompetitions: "प्रतियोगिता",
    categoryCompetitionsText: "आफ्नो प्रतिभा प्रदर्शन गर्नुहोस्",
    categoryBusiness: "व्यवसाय",
    categoryBusinessText: "आफ्ना व्यवसायिक विचारहरू अगाडि बढाउनुहोस्",
    explore: "अन्वेषण गर्नुहोस्",
    whatLookingFor: "तपाईं के खोज्दै हुनुहुन्छ?",
    viewAll: "सबै हेर्नुहोस्",
    discover: "खोज्नुहोस्",
    opportunitiesForYou: "तपाईंका लागि अवसरहरू",
    showLess: "कम देखाउनुहोस्",
    exploreAll: "सबै अवसर हेर्नुहोस्",
    allCategories: "सबै श्रेणी",
    scholarships: "छात्रवृत्ति",
    jobs: "जागिर",
    internships: "इन्टर्नशिप",
    training: "तालिम",
    competitions: "प्रतियोगिता",
    business: "व्यवसाय",
    allLocations: "सबै स्थान",
    nepal: "नेपाल",
    kathmandu: "काठमाडौं",
    lalitpur: "ललितपुर",
    international: "अन्तर्राष्ट्रिय",
    online: "अनलाइन",
    remote: "रिमोट",
    clearFilters: "फिल्टर हटाउनुहोस्",
    noOpportunitiesFound: "कुनै अवसर भेटिएन। अर्को खोज प्रयास गर्नुहोस्।",
    match: "मिल्दो",
    awasarNepalPartner: "अवसर नेपाल साझेदार",
    viewOpportunity: "अवसर हेर्नुहोस्",
    aiPoweredMatching: "AI द्वारा मिलान",
    opportunitiesMatched: "तपाईंका लागि मिल्ने अवसरहरू।",
    basedOnProfile: "तपाईंको शिक्षा, स्थान, रुचि तथा लक्ष्यका आधारमा यहाँ तपाईंका लागि सबैभन्दा मिल्ने अवसरहरू छन्।",
    whyMatchesYou: "यो तपाईंका लागि किन मिल्छ",
    unlockMoreOpportunities: "अझ धेरै अवसरहरू अनलक गर्नुहोस्।",
    premiumDescription: "अवसरहरू अझ सजिलै खोज्न, सुरक्षित गर्न तथा व्यवस्थापन गर्न उपयोगी शक्तिशाली उपकरणहरू प्रयोग गर्नुहोस्।",
    aiOpportunityFinder: "AI अवसर खोजकर्ता",
    aiOpportunityFinderText: "आफ्ना लक्ष्यहरू बताउनुहोस् र तपाईंलाई मिल्ने अवसरहरू खोज्नुहोस्।",
    tryNow: "अहिले प्रयास गर्नुहोस्",
    resumeChecker: "रिजुमे जाँचकर्ता",
    resumeCheckerText: "आफ्नो CV तथा रिजुमे सुधार गर्न उपयोगी सुझावहरू प्राप्त गर्नुहोस्।",
    comingSoon: "चाँडै आउँदैछ",
    personalizedMatches: "व्यक्तिगत मिलान",
    personalizedMatchesText: "आफ्ना रुचिका आधारमा अवसरहरूको सिफारिस प्राप्त गर्नुहोस्।",
    savedOpportunities: "सुरक्षित गरिएका अवसरहरू",
    savedOpportunitiesText: "अवसरहरू सुरक्षित गर्नुहोस् र आफूलाई मन परेका अवसरहरूको रेकर्ड राख्नुहोस्।",
    saved: "सुरक्षित",
    morePowerfulFeatures: "अझ शक्तिशाली सुविधाहरू चाँडै आउँदैछन् 🚀",
    getPremium: "Premium लिनुहोस्",
    yourNextStep: "तपाईंको अर्को कदम",
    stopSearchingEverywhere: "जहाँतहीँ खोज्न छोड्नुहोस्।",
    ctaDescription: "आफ्नो प्रोफाइल बनाउनुहोस् र तपाईंलाई मिल्ने अवसरहरू खोज्न अवसर नेपाललाई सहयोग गर्न दिनुहोस्।",
    myDashboard: "मेरो ड्यासबोर्ड",
    settingsPrivacy: "सेटिङ तथा गोपनीयता",
accountSecurity: "खाता तथा सुरक्षा",
profilePrivacy: "प्रोफाइल गोपनीयता",
notifications: "सूचनाहरू",
accountManagement: "खाता व्यवस्थापन",
changePassword: "पासवर्ड परिवर्तन गर्नुहोस्",
changePasswordDescription: "आफ्नो खाता सुरक्षित राख्न पासवर्ड अपडेट गर्नुहोस्।",
newPassword: "नयाँ पासवर्ड",
enterNewPassword: "नयाँ पासवर्ड लेख्नुहोस्",
confirmNewPassword: "नयाँ पासवर्ड पुष्टि गर्नुहोस्",
confirmNewPasswordPlaceholder: "नयाँ पासवर्ड फेरि लेख्नुहोस्",
passwordRequirement: "पासवर्ड कम्तीमा ६ अक्षरको हुनुपर्छ।",
enterConfirmPasswordAlert: "कृपया नयाँ पासवर्ड लेख्नुहोस् र पुष्टि गर्नुहोस्।",
passwordMinLengthAlert: "पासवर्ड कम्तीमा ६ अक्षरको हुनुपर्छ।",
passwordMismatchAlert: "पासवर्डहरू मेल खाएनन्।",
emailPhone: "इमेल तथा फोन",
loginSecurity: "लगइन तथा सुरक्षा",
profileVisibility: "प्रोफाइल दृश्यता",
personalInformation: "व्यक्तिगत जानकारी",
opportunityAlerts: "अवसर सूचनाहरू",
applicationUpdates: "आवेदन अपडेटहरू",
emailNotifications: "इमेल सूचनाहरू",
downloadMyData: "मेरो डेटा डाउनलोड गर्नुहोस्",
deleteAccount: "खाता मेटाउनुहोस्",
deleteAccountWarning: "के तपाईं आफ्नो अवसर नेपाल खाता मेटाउन चाहनुहुन्छ?",
deleteAccountInfo: "खाता मेटाउनु स्थायी प्रक्रिया हो। खाता मेटाएपछि तपाईंको खाता सम्बन्धी जानकारी उपलब्ध नहुन सक्छ।",
cancel: "रद्द गर्नुहोस्",
accountDeletionUnavailable: "खाता मेटाउने सुविधा अझै उपलब्ध छैन। तपाईंको खाता मेटिएको छैन।",
youMustBeLoggedIn: "तपाईं लगइन भएको हुनुपर्छ।",
loginSecurityComingSoon: "लगइन तथा सुरक्षा सम्बन्धी सेटिङहरू छिट्टै उपलब्ध हुनेछन्।",
profileVisibilityComingSoon: "प्रोफाइल दृश्यता सम्बन्धी सेटिङहरू छिट्टै उपलब्ध हुनेछन्।",
personalInformationComingSoon: "व्यक्तिगत जानकारी सम्बन्धी सेटिङहरू छिट्टै उपलब्ध हुनेछन्।",
opportunityAlertsComingSoon: "अवसर सूचनाहरू सम्बन्धी सेटिङहरू छिट्टै उपलब्ध हुनेछन्।",
applicationUpdatesComingSoon: "आवेदन अपडेट सम्बन्धी सेटिङहरू छिट्टै उपलब्ध हुनेछन्।",
emailNotificationsComingSoon: "इमेल सूचनाहरू सम्बन्धी सेटिङहरू छिट्टै उपलब्ध हुनेछन्।",
accountDataDownloaded: "तपाईंको अवसर नेपाल खाता डेटा डाउनलोड भएको छ।",
location: "स्थान",
deadline: "अन्तिम मिति",
education: "शिक्षा",
fundingSalary: "आर्थिक सहयोग / तलब",
aboutThisOpportunity: "यस अवसरबारे",
whoCanApply: "कसले आवेदन दिन सक्छ?",
requirements: "आवश्यकताहरू",
requirementsProvidedByOrganization: "सम्बन्धित संस्थाले दिएको आवश्यकताहरू पालना गर्नुहोस्।",
submitOpportunityTitle: "अवसर बुझाउनुहोस्",
submitOpportunityDescription: "अवसर नेपाल समुदायसँग वास्तविक अवसर साझा गर्नुहोस्। प्रकाशन गर्नुअघि प्रत्येक बुझाइएको अवसरको समीक्षा गरिन्छ।",
opportunityTitleLabel: "अवसरको शीर्षक",
opportunityTitlePlaceholder: "उदाहरण: ग्लोबल छात्रवृत्ति २०२६",
organizationNameLabel: "संस्थाको नाम",
organizationNamePlaceholder: "यो अवसर प्रदान गर्ने संस्थाको नाम",
selectCategory: "श्रेणी छान्नुहोस्",
locationPlaceholder: "उदाहरण: काठमाडौं / अनलाइन / अन्तर्राष्ट्रिय",
applicationDeadline: "आवेदन दिने अन्तिम मिति",
opportunityDescriptionLabel: "अवसरको विवरण",
opportunityDescriptionPlaceholder: "अवसरको विवरण लेख्नुहोस्...",
officialApplicationLink: "आधिकारिक आवेदन लिंक",
submitForReview: "समीक्षाका लागि बुझाउनुहोस् →",
aiFinderTitle: "AI अवसर खोजकर्ता",
aiFinderDescription: "आफ्नो बारेमा जानकारी दिनुहोस् र हामी तपाईंका लागि मिल्ने अवसरहरू खोज्नेछौँ।",
educationLevel: "शिक्षाको स्तर",
selectYourEducation: "आफ्नो शिक्षा छान्नुहोस्",
plusTwoHighSchool: "+२ / उच्च माध्यमिक",
bachelor: "स्नातक",
master: "स्नातकोत्तर",
graduate: "ग्राजुएट",
preferredLocation: "रुचाइएको स्थान",
selectLocation: "स्थान छान्नुहोस्",
online: "अनलाइन",
abroad: "विदेश",
opportunityType: "अवसरको प्रकार",
selectOpportunityType: "अवसरको प्रकार छान्नुहोस्",
yourInterest: "तपाईंको रुचि",
interestPlaceholder: "उदाहरण: IT, प्रोग्रामिङ, व्यवसाय, मार्केटिङ...",
yourGoal: "तपाईंको लक्ष्य",
goalPlaceholder: "उदाहरण: म अनुभव हासिल गरेर आफ्नो करियर बनाउन चाहन्छु...",
completeRequiredFields: "कृपया आवश्यक सबै जानकारी भर्नुहोस्।",
findMyOpportunities: "मेरा अवसरहरू खोज्नुहोस् →",
    helpSupport: "सहायता तथा समर्थन",
    giveFeedback: "प्रतिक्रिया दिनुहोस्",
rateYourExperience: "आफ्नो अनुभव मूल्याङ्कन गर्नुहोस्",
suggestAFeature: "सुविधा सुझाव दिनुहोस्",
reportABug: "समस्या रिपोर्ट गर्नुहोस्",
generalFeedback: "सामान्य प्रतिक्रिया",
rateExperienceComingSoon: "आफ्नो अनुभव मूल्याङ्कन गर्ने सुविधा छिट्टै उपलब्ध हुनेछ।",
suggestFeatureComingSoon: "सुविधा सुझाव दिने विकल्प छिट्टै उपलब्ध हुनेछ।",
reportBugComingSoon: "समस्या रिपोर्ट गर्ने सुविधा छिट्टै उपलब्ध हुनेछ।",
generalFeedbackComingSoon: "सामान्य प्रतिक्रिया दिने सुविधा छिट्टै उपलब्ध हुनेछ।",
editProfile: "प्रोफाइल सम्पादन गर्नुहोस्",
myApplications: "मेरा आवेदनहरू",
recentlyViewed: "हालै हेरिएका",
myDeadlineAlerts: "मेरा अन्तिम मिति सूचनाहरू",
recentlyViewedComingSoon: "हालै हेरिएका सुविधा छिट्टै उपलब्ध हुनेछ।",
myDeadlineAlertsComingSoon: "अन्तिम मिति सूचनाहरूको सुविधा छिट्टै उपलब्ध हुनेछ।",
    logOut: "लग आउट",
    helpCenter: "सहायता केन्द्र",
    contactSupport: "सम्पर्क सहायता",
    reportProblem: "समस्या रिपोर्ट गर्नुहोस्",
    howAwasarWorks: "अवसर नेपालले कसरी काम गर्छ",
    appearance: "देखावट",
    language: "भाषा",
    textSize: "अक्षरको आकार",
    accessibility: "पहुँचयोग्यता",
    helpCenterDescription: "जवाफहरू खोज्नुहोस् र अवसर नेपाल कसरी प्रयोग गर्ने भन्ने सिक्नुहोस्।",
    searchHelp: "सहायता खोज्नुहोस्...",
    backToHelpCenter: "← सहायता केन्द्रमा फर्कनुहोस्",
gettingStarted: "सुरुवात गर्नुहोस्",
howToCreateAccount: "खाता कसरी बनाउने",
howToFindOpportunities: "अवसरहरू कसरी खोज्ने",
howToSaveOpportunities: "अवसरहरू कसरी सुरक्षित गर्ने",
howToApply: "कसरी आवेदन दिने",
findingOpportunities: "अवसरहरू खोज्नुहोस्",
browseOpportunitiesByCategory: "श्रेणीअनुसार अवसरहरू खोज्नुहोस्",
searchFilterOpportunities: "अवसरहरू खोज्नुहोस् र फिल्टर गर्नुहोस्",
checkOpportunityDeadlines: "अवसरहरूको अन्तिम मिति जाँच गर्नुहोस्",
frequentlyAskedQuestions: "बारम्बार सोधिने प्रश्नहरू",
faqWhatIsAwasar: "अवसर नेपाल भनेको के हो?",
faqWhatIsAwasarAnswer:
  "अवसर नेपाल विद्यार्थी तथा जागिर खोज्नेहरूलाई छात्रवृत्ति, जागिर, इन्टर्नशिप, तालिम, प्रतियोगिता तथा अन्य अवसरहरू खोज्न र व्यवस्थापन गर्न मद्दत गर्ने प्लेटफर्म हो।",
faqCreateAccount: "खाता कसरी बनाउने?",
faqCreateAccountAnswer:
  "प्रोफाइल मेनुबाट साइन अप खोल्नुहोस् र आवश्यक आधारभूत जानकारी भरेर आफ्नो खाता बनाउनुहोस्।",
faqFindOpportunity: "अवसर कसरी खोज्ने?",
faqFindOpportunityAnswer:
  "आफूलाई आवश्यक अवसरहरू खोज्न खोजी बाकस र श्रेणी फिल्टरहरू प्रयोग गर्नुहोस्।",
stillNeedHelp: "अझै सहायता चाहिन्छ?",
contactSupportTeam: "सहायताका लागि हाम्रो समर्थन टोलीसँग सम्पर्क गर्नुहोस्।",
contactSupportComingSoon: "सम्पर्क सहायता सुविधा छिट्टै उपलब्ध हुनेछ।",
textSizeComingSoon: "अक्षरको आकार सम्बन्धी सेटिङहरू छिट्टै उपलब्ध हुनेछन्।",
accessibilityComingSoon: "पहुँचयोग्यता सम्बन्धी सेटिङहरू छिट्टै उपलब्ध हुनेछन्।",
howWorksTitle: "अवसर नेपालले कसरी काम गर्छ",
howWorksIntro:
  "अवसर नेपालले विद्यार्थी तथा जागिर खोज्नेहरूलाई विभिन्न अवसरहरू सजिलै खोज्न मद्दत गर्छ।",
howWorksStep1Title: "१. अवसरहरू खोज्नुहोस्",
howWorksStep1Text:
  "छात्रवृत्ति, जागिर, इन्टर्नशिप, तालिम तथा प्रतियोगिता जस्ता अवसरहरू खोज्नुहोस्।",
howWorksStep2Title: "२. आफूलाई चाहिएको अवसर छान्नुहोस्",
howWorksStep2Text:
  "आफूलाई आवश्यक अवसर खोज्न श्रेणी, खोजी तथा उपलब्ध फिल्टरहरू प्रयोग गर्नुहोस्।",
howWorksStep3Title: "३. विवरण जाँच गर्नुहोस्",
howWorksStep3Text:
  "अवसरको विवरण, आवश्यकताहरू तथा अन्तिम मिति हेरेर यो तपाईंका लागि उपयुक्त छ कि छैन जाँच गर्नुहोस्।",
howWorksStep4Title: "४. आवेदन दिनुहोस्",
howWorksStep4Text:
  "आफूलाई उपयुक्त अवसर भेटेपछि सम्बन्धित संस्थाको आवेदन प्रक्रिया पालना गर्नुहोस्।",
howWorksNote: "अवसरहरू खोज्न सजिलो बनाउने प्लेटफर्म।",
exploreOpportunities: "अवसरहरू खोज्नुहोस्",
reportProblemTitle: "समस्या रिपोर्ट गर्नुहोस्",
reportProblemDescription:
  "अवसर नेपाल प्रयोग गर्दा तपाईंले अनुभव गर्नुभएको समस्याबारे हामीलाई जानकारी दिनुहोस्।",
selectProblemType: "समस्याको प्रकार छान्नुहोस्",
problemType: "समस्याको प्रकार",
websiteBug: "वेबसाइट समस्या",
loginAccountProblem: "लगइन / खाता समस्या",
opportunityInformation: "अवसर सम्बन्धी जानकारी",
searchFilterProblem: "खोजी / फिल्टर समस्या",
savedOpportunitiesProblem: "सुरक्षित अवसर सम्बन्धी समस्या",
otherProblem: "अन्य",
describeProblem: "समस्याको विवरण दिनुहोस्",
problemDescriptionPlaceholder: "के समस्या भयो कृपया विवरण दिनुहोस्...",
submitReport: "रिपोर्ट बुझाउनुहोस्",
reportProblemValidation:
  "कृपया समस्याको प्रकार छान्नुहोस् र समस्याको विवरण दिनुहोस्।",
reportProblemSubmitError:
  "तपाईंको रिपोर्ट बुझाउन सकिएन। कृपया फेरि प्रयास गर्नुहोस्।",
reportProblemSuccess:
  "धन्यवाद! तपाईंको समस्या रिपोर्ट प्राप्त भएको छ।",
    createAccountTitle: "खाता कसरी बनाउने",
    createAccountDescription: "केही सरल चरणमा आफ्नो अवसर नेपाल खाता बनाउनुहोस्।",
    signUpOption: "साइन अप",
    enterBasicInformation: "आफ्नो आधारभूत जानकारी भर्नुहोस्।",
    chooseSecurePassword: "सुरक्षित पासवर्ड छान्नुहोस्।",
    submitRegistrationForm: "दर्ता फारम बुझाउनुहोस्।",
    afterSigningUp: "साइन अप गरेपछि तपाईं आफ्नो खाता प्रयोग गरेर अवसरहरू सुरक्षित तथा व्यवस्थापन गर्न सक्नुहुन्छ।",
    findOpportunitiesTitle: "अवसरहरू कसरी खोज्ने",
    findOpportunitiesDescription:
      "अवसर नेपालमा छात्रवृत्ति, जागिर, इन्टर्नशिप, तालिम कार्यक्रम तथा अन्य अवसरहरू खोज्नुहोस्।",
    openAwasarHomepage: "अवसर नेपालको गृहपृष्ठ खोल्नुहोस्।",
    useSearchBox: "अवसर खोज्न खोजी बाकस प्रयोग गर्नुहोस्।",
    selectOpportunityCategory:
      "छात्रवृत्ति, जागिर वा इन्टर्नशिप जस्ता श्रेणी चयन गर्नुहोस्।",
    useFiltersToNarrow: "अवसरहरूलाई सीमित गर्न फिल्टरहरू प्रयोग गर्नुहोस्।",
    openOpportunityDetails:
      "अवसरको विवरण र अन्तिम मिति हेर्न त्यसलाई खोल्नुहोस्।",
    saveOpportunitiesTitle: "अवसरहरू कसरी सुरक्षित गर्ने",
    saveOpportunitiesDescription:
      "पछि फेरि हेर्न चाहनुभएका अवसरहरू सुरक्षित गर्नुहोस्।",
    openInterestedOpportunity:
      "आफूलाई रुचि लागेको अवसर खोल्नुहोस्।",
    clickSaveOption: "सुरक्षित गर्नुहोस् भन्ने विकल्पमा क्लिक गर्नुहोस्।",
    opportunityAddedToSavedList:
      "उक्त अवसर तपाईंको सुरक्षित सूचीमा थपिनेछ।",
    openDashboardSavedOpportunities:
      "आफूले सुरक्षित गरेका अवसरहरू हेर्न आफ्नो ड्यासबोर्ड खोल्नुहोस्।",
    applyTitle: "कसरी आवेदन दिने",
    applyDescription:
      "संस्थाले दिएको आवेदन प्रक्रियाका निर्देशनहरू पालना गरेर अवसरका लागि आवेदन दिनुहोस्।",
    openOpportunityToApply:
      "आवेदन दिन चाहनुभएको अवसर खोल्नुहोस्।",
    readEligibilityRequirements:
      "योग्यता सम्बन्धी आवश्यकताहरू ध्यानपूर्वक पढ्नुहोस्।",
    checkApplicationDeadline:
      "आवेदन दिने अन्तिम मिति जाँच गर्नुहोस्।",
    clickApplicationLink:
      "आवेदन लिंक वा आवेदन दिने विकल्पमा क्लिक गर्नुहोस्।",
    completeApplicationOfficialPlatform:
      "संस्थाको आधिकारिक प्लेटफर्ममा आवेदन प्रक्रिया पूरा गर्नुहोस्।",
    browseCategoriesTitle: "श्रेणीअनुसार अवसरहरू खोज्नुहोस्",
    openOpportunitiesSection: "अवसरहरूको सेक्सन खोल्नुहोस्।",
    selectCategory:
      "छात्रवृत्ति, जागिर, इन्टर्नशिप वा तालिम जस्ता श्रेणी चयन गर्नुहोस्।",
    browseAvailableOpportunities:
      "त्यो श्रेणीमा उपलब्ध अवसरहरू हेर्नुहोस्।",
    browseOpenOpportunityDetails:
      "अवसरको विवरण र अन्तिम मिति हेर्न त्यसलाई खोल्नुहोस्।",
    searchFilterTitle: "अवसरहरू कसरी खोज्ने र फिल्टर गर्ने",
    openAwasarHomepageSearch: "अवसर नेपालको गृहपृष्ठ खोल्नुहोस्।",
    enterKeywordSearchBox: "खोजी बाकसमा कुनै शब्द लेख्नुहोस्।",
    selectSearchCategory:
      "छात्रवृत्ति, जागिर, इन्टर्नशिप वा तालिम जस्ता श्रेणी चयन गर्नुहोस्।",
    useAvailableFilters:
      "नतिजाहरूलाई सीमित गर्न उपलब्ध फिल्टरहरू प्रयोग गर्नुहोस्।",
    openOpportunityEligibility:
      "अवसरको विवरण, योग्यता तथा अन्तिम मिति हेर्न त्यसलाई खोल्नुहोस्।",
    english: "English",
    nepali: "नेपाली",
    nepali: "नेपाली",
  },
};

const getTranslation = (language, key) => {
  return translations[language]?.[key] ?? translations.english[key] ?? key;
};

const categories = [


  {
    icon: "🎓",
    title: "Scholarships",
    type: "SCHOLARSHIP",
    text: "Find scholarships & funding",
  },
  {
    icon: "💼",
    title: "Jobs",
    type: "JOB",
    text: "Discover your next career",
  },
  {
    icon: "💻",
    title: "Internships",
    type: "INTERNSHIP",
    text: "Build real-world experience",
  },
  {
    icon: "📚",
    title: "Training",
    type: "TRAINING",
    text: "Learn new skills for free",
  },
  {
    icon: "🏆",
    title: "Competitions",
    type: "COMPETITION",
    text: "Show your talent",
  },
  {
    icon: "🚀",
    title: "Business",
    type: "BUSINESS",
    text: "Grow your business ideas",
  },
];

const opportunities = [
  {
    icon: "🎓",
    type: "SCHOLARSHIP",
    title: "Global Undergraduate Scholarship",
    location: "International",
    deadline: "2026-10-15",
    match: "96%",
    description:
      "A scholarship opportunity for students who want to study and build their future internationally.",
  },

  {
    icon: "💻",
    type: "INTERNSHIP",
    title: "Software Development Internship",
    location: "Kathmandu",
    deadline: "12 days left",
    match: "93%",
    description:
      "Gain practical experience and develop your skills by working on real software projects.",
  },

  {
    icon: "📚",
    type: "TRAINING",
    title: "Free Digital Skills Training",
    location: "Online",
    deadline: "25 days left",
    match: "89%",
    description:
      "Learn valuable digital skills online and improve your career opportunities.",
  },

  {
    icon: "💼",
    type: "JOB",
    title: "Junior Marketing Executive",
    location: "Kathmandu",
    deadline: "10 days left",
    match: "91%",
    description:
      "Join a growing team and develop your marketing and communication skills.",
  },

  {
    icon: "🏆",
    type: "COMPETITION",
    title: "National Innovation Challenge",
    location: "Nepal",
    deadline: "30 days left",
    match: "87%",
    description:
      "Present your innovative ideas and compete with talented young people from across Nepal.",
  },

  {
    icon: "🚀",
    type: "BUSINESS",
    title: "Youth Startup Support Program",
    location: "Nepal",
    deadline: "20 days left",
    match: "94%",
    description:
      "Get mentorship, guidance and support to develop your business idea.",
  },

  {
    icon: "🎓",
    type: "SCHOLARSHIP",
    title: "Women in Technology Scholarship",
    location: "International",
    deadline: "15 days left",
    match: "90%",
    description:
      "Support for students interested in technology and digital careers.",
  },

  {
    icon: "🌍",
    type: "TRAINING",
    title: "English Language Learning Program",
    location: "Online",
    deadline: "22 days left",
    match: "85%",
    description:
      "Improve your English communication skills through an online learning program.",
  },

  {
    icon: "💼",
    type: "JOB",
    title: "Customer Support Officer",
    location: "Lalitpur",
    deadline: "8 days left",
    match: "88%",
    description:
      "Work with customers and develop professional communication and service skills.",
  },
];

const getDeadlineStatus = (deadline) => {
  // Handle old text deadline like "18 days left"
  if (
    !deadline ||
    typeof deadline !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(deadline)
  ) {
    return {
      text: deadline || "Deadline not specified",
      status: "normal",
    };
  }

  const today = new Date();
  const deadlineDate = new Date(deadline);

  const difference = deadlineDate - today;

  const daysLeft = Math.ceil(difference / (1000 * 60 * 60 * 24));

  if (daysLeft < 0) {
    return {
      text: "Deadline Passed",
      status: "passed",
    };
  }

  if (daysLeft === 0) {
    return {
      text: "Last day today!",
      status: "urgent",
    };
  }

  if (daysLeft <= 7) {
    return {
      text: `${daysLeft} days left`,
      status: "urgent",
    };
  }

  return {
    text: `${daysLeft} days left`,
    status: "normal",
  };
};

function App() {
  const [databaseOpportunities, setDatabaseOpportunities] = useState([]);
  const [loadingOpportunities, setLoadingOpportunities] = useState(true);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [siteLanguage, setSiteLanguage] = useState(
    localStorage.getItem("awasarSiteLanguage") || "english",
  );

  const [pendingLanguage, setPendingLanguage] = useState(
    localStorage.getItem("awasarSiteLanguage") || "english",
  );

  const t = (key) => getTranslation(siteLanguage, key);

  const [savedOpportunities, setSavedOpportunities] = useState(() => {
    const saved = localStorage.getItem("awasarNepalSavedOpportunities");

    return saved ? JSON.parse(saved) : [];
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [showAllOpportunities, setShowAllOpportunities] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [visibleOpportunities, setVisibleOpportunities] = useState(6);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loginMethod, setLoginMethod] = useState("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [loggedInUser, setLoggedInUser] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAppearanceSettings, setShowAppearanceSettings] = useState(false);
  const [showLanguageSettings, setShowLanguageSettings] = useState(false);

  const [theme, setTheme] = useState(() => localStorage.getItem("awasarTheme") || "system");

  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = () => {
      const isDark =
        theme === "dark" ||
        (theme === "system" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);

      root.setAttribute("data-theme", isDark ? "dark" : "light");
    };

    applyTheme();
    localStorage.setItem("awasarTheme", theme);

    if (theme !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => applyTheme();

    media.addEventListener?.("change", handleChange);

    return () => {
      media.removeEventListener?.("change", handleChange);
    };
  }, [theme]);

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [showHelpCenter, setShowHelpCenter] = useState(false);
  const [showReportProblem, setShowReportProblem] = useState(false);
  const [showHowAwasarWorks, setShowHowAwasarWorks] = useState(false);

  const [reportProblemType, setReportProblemType] = useState("");
  const [reportProblemDescription, setReportProblemDescription] = useState("");
  const [helpArticle, setHelpArticle] = useState(null);
const [openFaq, setOpenFaq] = useState(null);
const [showFaq, setShowFaq] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const [showEmailPhoneModal, setShowEmailPhoneModal] = useState(false);
const [currentUserEmail, setCurrentUserEmail] = useState("");

const [showPrivacyModal, setShowPrivacyModal] = useState(false);
const [profilePrivate, setProfilePrivate] = useState(false);

const [showNotificationsModal, setShowNotificationsModal] = useState(false);
const [deadlineNotifications, setDeadlineNotifications] = useState(true);
const [opportunityNotifications, setOpportunityNotifications] = useState(true);

  const [accountMenuPage, setAccountMenuPage] = useState("main");
  const [isCheckingLogin, setIsCheckingLogin] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const syncAuthSession = (session) => {
      if (!isMounted) return;

      const user = session?.user;

      if (user) {
        const userName = user.user_metadata?.name || user.email || "";

        setLoggedInUser(userName);
        setLoggedInEmail(user.email || "");

        localStorage.setItem("awasarNepalLoggedIn", "true");
        localStorage.setItem(
          "awasarNepalUser",
          JSON.stringify({
            name: userName,
            email: user.email || "",
            phone: user.user_metadata?.phone || "",
          }),
        );
      } else {
        setLoggedInUser("");
        setLoggedInEmail("");
        localStorage.removeItem("awasarNepalLoggedIn");
        localStorage.removeItem("awasarNepalUser");
      }

      setIsCheckingLogin(false);
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      syncAuthSession(session);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const fetchOpportunities = async () => {
      const { data, error } = await supabase
        .from("opportunities")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading opportunities:", error);
        setLoadingOpportunities(false);
        return;
      }

      const formattedOpportunities = (data || []).map((item) => ({
        ...item,
        type: item.category,
        icon: "📌",
        match: "New",
        education: "Not specified",
        funding: "Not specified",
        applyLink: item.application_link,
        requirements: ["Follow the requirements provided by the organization."],
      }));

      setDatabaseOpportunities(formattedOpportunities);
      setLoadingOpportunities(false);
    };

    fetchOpportunities();
  }, []);

  const [loggedInEmail, setLoggedInEmail] = useState("");
  const [showDashboard, setShowDashboard] = useState(false);
  const [dashboardView, setDashboardView] = useState("main");
  const [showAIFinder, setShowAIFinder] = useState(false);
  const [aiInterest, setAiInterest] = useState("");
  const [aiEducation, setAiEducation] = useState("");
  const [aiLocation, setAiLocation] = useState("");
  const [aiCategory, setAiCategory] = useState("");
  const [aiGoal, setAiGoal] = useState("");
  const [aiResults, setAiResults] = useState([]);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [showApplication, setShowApplication] = useState(false);

  const [showEditProfile, setShowEditProfile] = useState(false);

  const [editName, setEditName] = useState("");

  const [editEmail, setEditEmail] = useState("");

  const [editPhone, setEditPhone] = useState("");

  const [applications, setApplications] = useState([]);
  const [applicationsLoading, setApplicationsLoading] = useState(false);
  const [applicationSubmitting, setApplicationSubmitting] = useState(false);
  const [applicationError, setApplicationError] = useState("");

  const [applicationForm, setApplicationForm] = useState({
    applicant_name: "",
    applicant_email: "",
    applicant_phone: "",
    education_level: "",
    institution: "",
    cover_letter: "",
    privacy_consent: false,
  });

  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const fetchApplications = async () => {
    setApplicationsLoading(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setApplications([]);
        return;
      }

      const { data, error } = await supabase
        .from("opportunity_applications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Application loading error:", error);
        setApplicationError("Could not load your applications.");
        return;
      }

      setApplications(data || []);
    } catch (error) {
      console.error("Unexpected application loading error:", error);
      setApplicationError("Could not load your applications.");
    } finally {
      setApplicationsLoading(false);
    }
  };

  useEffect(() => {
    if (loggedInUser && showDashboard) {
      fetchApplications();
    }
  }, [loggedInUser, showDashboard]);

  const [currentPage, setCurrentPage] = useState("home");

  const [exploreSearch, setExploreSearch] = useState("");
  const [exploreCategory, setExploreCategory] = useState("");
  const [exploreLocation, setExploreLocation] = useState("");

  const [showSubmitOpportunity, setShowSubmitOpportunity] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const [inviteId, setInviteId] = useState(null);
const [acceptingInvitation, setAcceptingInvitation] = useState(false);
const [invitationResult, setInvitationResult] = useState(null);

const [adminPage, setAdminPage] = useState("dashboard");
const [problemReports, setProblemReports] = useState([]);
const [loadingProblemReports, setLoadingProblemReports] = useState(false);
const [selectedProblemReport, setSelectedProblemReport] = useState(null);

  const [opportunityFilter, setOpportunityFilter] =
  useState("pending");

  const [showInviteAdmin, setShowInviteAdmin] = useState(false);
const [inviteAdminEmail, setInviteAdminEmail] = useState("");
const [inviteAdminRole, setInviteAdminRole] = useState("Admin");

const [adminInvitations, setAdminInvitations] = useState([]);
const [loadingAdminInvitations, setLoadingAdminInvitations] = useState(false);
  const [adminFilter, setAdminFilter] = useState("pending");
  const adminEmails = [
    "yogeshgautam30664@gmail.com",
    "yogeshgautam059@gmail.com",
  ];

  const isAdmin = adminEmails.includes(loggedInEmail.toLowerCase());

  const [submittedOpportunities, setSubmittedOpportunities] = useState([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);

  useEffect(() => {
    const fetchSubmissions = async () => {
      setLoadingSubmissions(true);

      const { data, error } = await supabase
        .from("opportunity_submissions")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading submissions:", error);
        setLoadingSubmissions(false);
        return;
      }

      const formattedSubmissions = (data || []).map((item) => ({
        ...item,
        applyLink: item.application_link,
        submittedAt: item.created_at
          ? new Date(item.created_at).toLocaleDateString()
          : "",
      }));

      setSubmittedOpportunities(formattedSubmissions);
      setLoadingSubmissions(false);
    };

    fetchSubmissions();
  }, []);

  useEffect(() => {
  const fetchProblemReports = async () => {
    setLoadingProblemReports(true);

    const { data, error } = await supabase
      .from("problem_reports")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading problem reports:", error);
      setLoadingProblemReports(false);
      return;
    }

    setProblemReports(data || []);
    setLoadingProblemReports(false);
  };

  fetchProblemReports();
}, []);

  useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const invitationId = params.get("invite");

  if (invitationId) {
    setInviteId(invitationId);
  }
}, []);

  const loadAdminInvitations = async () => {
  try {
    setLoadingAdminInvitations(true);

    const { data, error } = await supabase
      .from("admin_invites")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Admin invitations load error:", error);
      return;
    }

    setAdminInvitations(data || []);
  } catch (error) {
    console.error("Admin invitations error:", error);
  } finally {
    setLoadingAdminInvitations(false);
  }
};

useEffect(() => {
  if (currentPage === "admin" && isAdmin) {
    loadAdminInvitations();
  }
}, [currentPage, isAdmin]);

  const [submitForm, setSubmitForm] = useState({
    title: "",
    organization: "",
    category: "",
    location: "",
    deadline: "",
    description: "",
    applyLink: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loginMethod === "phone") {
      setLoginMessage("Mobile login is not available yet. Please use email.");
      return;
    }

    if (!email.trim() || !password.trim()) {
      setLoginMessage("Please enter your email and password.");
      return;
    }

    setLoginMessage("Logging in...");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password,
    });

    if (error) {
      setLoginMessage(error.message);
      return;
    }

    const userName = data.user.user_metadata?.name || data.user.email;

    setLoggedInUser(userName);
    setLoggedInEmail(data.user.email);

    localStorage.setItem("awasarNepalLoggedIn", "true");

    localStorage.setItem(
      "awasarNepalUser",
      JSON.stringify({
        name: userName,
        email: data.user.email,
      }),
    );

    setShowDashboard(true);
    setShowLogin(false);

    setEmail("");
    setPassword("");
    setLoginMessage("");

    alert(`Welcome to Awasar Nepal, ${userName}! 🎉`);
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!signupEmail.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!/^(98|97)\d{8}$/.test(signupPhone)) {
      alert("Please enter a valid 10-digit Nepal mobile number.");
      return;
    }

    if (signupPassword.length < 6) {
      alert(t("passwordMinLengthAlert"));
      return;
    }

    if (signupPassword !== confirmPassword) {
      alert(t("passwordMismatchAlert"));
      return;
    }

    // 1. Create Supabase Auth account
    const { data, error } = await supabase.auth.signUp({
      email: signupEmail.trim(),
      password: signupPassword,

      options: {
        data: {
          name: name.trim(),
          phone: signupPhone.trim(),
        },
      },
    });

    console.log("Supabase signup data:", data);
    console.log("Supabase signup error:", error);

    if (error) {
      alert("Signup Error: " + error.message);
      return;
    }

    if (!data.user) {
      alert("Account could not be created. Please try again.");
      return;
    }

    // 2. Success
    alert(
      "Account created successfully! 🎉\n\n" +
        "Your profile has been saved automatically.",
    );

    setShowSignup(false);

    setName("");
    setSignupEmail("");
    setSignupPhone("");
    setSignupPassword("");
    setConfirmPassword("");

    setShowLogin(true);
  };

  const handleSubmitOpportunity = async (e) => {
    e.preventDefault();

    if (
      !submitForm.title ||
      !submitForm.organization ||
      !submitForm.category ||
      !submitForm.location ||
      !submitForm.deadline ||
      !submitForm.description ||
      !submitForm.applyLink
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const { data, error } = await supabase
      .from("opportunity_submissions")
      .insert([
        {
          title: submitForm.title,
          organization: submitForm.organization,
          category: submitForm.category,
          location: submitForm.location,
          deadline: submitForm.deadline,
          description: submitForm.description,
          application_link: submitForm.applyLink,
          status: "pending",
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Submit opportunity error:", error);

      alert("Submit Error:\n" + error.message + "\n\nCode: " + error.code);

      return;
    }

    const newSubmission = {
      ...data,
      applyLink: data.application_link,
      submittedAt: data.created_at
        ? new Date(data.created_at).toLocaleDateString()
        : new Date().toLocaleDateString(),
    };

    setSubmittedOpportunities((previous) => [newSubmission, ...previous]);

    alert(
      "Opportunity submitted successfully! It will be reviewed before publishing.",
    );

    setSubmitForm({
      title: "",
      organization: "",
      category: "",
      location: "",
      deadline: "",
      description: "",
      applyLink: "",
    });

    setShowSubmitOpportunity(false);
  };

  const approveOpportunity = async (id) => {
    const submission = submittedOpportunities.find((item) => item.id === id);

    if (!submission) {
      alert("Submission not found.");
      return;
    }

    const { error: publishError } = await supabase
      .from("opportunities")
      .insert([
        {
          title: submission.title,
          organization: submission.organization,
          category: submission.category,
          location: submission.location,
          deadline: submission.deadline,
          description: submission.description,
          eligibility:
            "Please follow the eligibility requirements provided by the organization.",
          application_link: submission.applyLink || submission.application_link,
          image_url: null,
        },
      ]);

    if (publishError) {
      console.error("Publish opportunity error:", publishError);

      alert("Could not publish opportunity:\n" + publishError.message);

      return;
    }

    const { data: updatedSubmission, error: updateError } = await supabase
      .from("opportunity_submissions")
      .update({ status: "approved" })
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      console.error("Approve status update error:", updateError);

      alert(
        "Opportunity was published, but approval status could not be updated:\n" +
          updateError.message,
      );

      return;
    }

    setSubmittedOpportunities((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              ...updatedSubmission,
              applyLink: updatedSubmission.application_link,
            }
          : item,
      ),
    );

    alert("Opportunity approved and published successfully! ✅");
  };

  const declineOpportunity = async (id) => {
    const { data, error } = await supabase
      .from("opportunity_submissions")
      .update({ status: "declined" })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Decline opportunity error:", error);

      alert("Could not decline opportunity:\n" + error.message);

      return;
    }

    setSubmittedOpportunities((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              ...data,
              applyLink: data.application_link,
            }
          : item,
      ),
    );

    alert("Opportunity declined. ❌");
  };

  const approvedOpportunities = submittedOpportunities
    .filter((item) => item.status === "approved")
    .map((item) => ({
      ...item,
      type: item.category,
      icon: "📌",
      match: "New",
      education: "Not specified",
      funding: "Not specified",
      eligibility: ["Check the official opportunity details for eligibility."],
      requirements: ["Follow the requirements provided by the organization."],
    }));

  const allOpportunities = [
    ...databaseOpportunities,
    ...opportunities,
    ...approvedOpportunities,
  ];

  const exploreFilteredOpportunities = allOpportunities.filter((item) => {
    const searchText = exploreSearch.toLowerCase().trim();

    const matchesSearch =
      !searchText ||
      item.title?.toLowerCase().includes(searchText) ||
      item.organization?.toLowerCase().includes(searchText) ||
      item.location?.toLowerCase().includes(searchText) ||
      item.type?.toLowerCase().includes(searchText);

    const matchesCategory =
      !exploreCategory ||
      item.type === exploreCategory ||
      item.category === exploreCategory;

    const matchesLocation =
      !exploreLocation ||
      item.location?.toLowerCase().includes(exploreLocation.toLowerCase());

    return matchesSearch && matchesCategory && matchesLocation;
  });

  const getCompleteOpportunity = (item) => {
    const fallbackId = [
      item.type || item.category || "opportunity",
      item.title || "untitled",
      item.location || "online",
    ]
      .map((value) =>
        String(value)
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      )
      .join("-");

    return {
      organization: "Awasar Nepal Partner Organization",

      education: "Open to eligible applicants",

      funding: "Check official details",

      eligibility: [
        "Meet the eligibility criteria of the organization",
        "Provide accurate application information",
        "Follow the official application requirements",
      ],

      requirements: [
        "Complete the application form",
        "Provide required supporting documents",
        "Follow instructions from the official organization",
      ],

      applyLink: "#",

      ...item,
      id: item.id || item.opportunity_id || `local-${fallbackId}`,
    };
  };

  const findMatchingOpportunities = (
    interest,
    education,
    location,
    category,
    goal,
  ) => {
    const interestText = interest.toLowerCase();
    const goalText = goal.toLowerCase();

    const scoredOpportunities = allOpportunities.map((item) => {
      let score = 0;
      const reasons = [];

      // 🎯 Category match
      if (category && item.type.toLowerCase() === category.toLowerCase()) {
        score += 40;
        reasons.push("Matches your preferred opportunity type");
      }

      // 🎓 Education match

      const itemEducation = (item.education || "Not specified").toLowerCase();

      const selectedEducation = education.toLowerCase();
      if (
        itemEducation.includes(selectedEducation) ||
        selectedEducation.includes(itemEducation) ||
        itemEducation.includes("open to everyone") ||
        itemEducation.includes("open category")
      ) {
        score += 20;
        reasons.push("Suitable for your education level");
      }

      // 📍 Location match
      const itemLocation = item.location.toLowerCase();
      const selectedLocation = location.toLowerCase();

      if (
        itemLocation.includes(selectedLocation) ||
        (selectedLocation === "online" && itemLocation.includes("online")) ||
        (selectedLocation === "nepal" && itemLocation.includes("nepal"))
      ) {
        score += 15;
        reasons.push("Matches your preferred location");
      }

      // 💻 Interest matching
      const opportunityText = (
        item.title +
        " " +
        item.description +
        " " +
        item.type
      ).toLowerCase();

      const interestWords = interestText
        .split(/[\s,]+/)
        .filter((word) => word.length > 2);

      const interestMatch = interestWords.some((word) =>
        opportunityText.includes(word),
      );

      if (interestMatch) {
        score += 15;
        reasons.push("Matches your interests");
      }

      // 🚀 Goal matching
      const goalWords = goalText
        .split(/[\s,]+/)
        .filter((word) => word.length > 3);

      const goalMatch = goalWords.some((word) =>
        opportunityText.includes(word),
      );

      if (goalMatch) {
        score += 10;
        reasons.push("Relevant to your goal");
      }

      return {
        ...item,
        aiScore: Math.min(score, 100),
        aiReasons:
          reasons.length > 0
            ? reasons
            : ["May be worth exploring based on your profile"],
      };
    });

    const sortedResults = scoredOpportunities
      .sort((a, b) => b.aiScore - a.aiScore)
      .slice(0, 6);

    setAiResults(sortedResults);
    setShowAIFinder(false);

    setTimeout(() => {
      document.getElementById("ai-results")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 200);
  };
  const handleSubmitApplication = async (e) => {
    e.preventDefault();

    if (applicationSubmitting) return;

    if (!selectedOpportunity?.id) {
      setApplicationError("Opportunity information is missing. Please close this form and try again.");
      return;
    }

    if (!applicationForm.privacy_consent) {
      setApplicationError("Please accept the privacy and consent statement.");
      return;
    }

    setApplicationSubmitting(true);
    setApplicationError("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setApplicationError("Your login session has expired. Please log in again.");
        setShowApplication(false);
        setShowLogin(true);
        return;
      }

      const { error } = await supabase
        .from("opportunity_applications")
        .insert({
          user_id: user.id,
          opportunity_id: String(selectedOpportunity.id),
          opportunity_title: selectedOpportunity.title,
          organization: selectedOpportunity.organization || null,
          applicant_name: applicationForm.applicant_name.trim(),
          applicant_email: applicationForm.applicant_email.trim(),
          applicant_phone: applicationForm.applicant_phone.trim(),
          education_level: applicationForm.education_level,
          institution: applicationForm.institution.trim() || null,
          cover_letter: applicationForm.cover_letter.trim(),
          privacy_consent: true,
        });

      if (error) {
        console.error("Application submission error:", error);

        if (error.code === "23505") {
          setApplicationError("You have already applied for this opportunity.");
        } else {
          setApplicationError(error.message || "Your application could not be submitted.");
        }
        return;
      }

      await fetchApplications();
      setShowApplication(false);
      setSelectedOpportunity(null);

      setApplicationForm({
        applicant_name: "",
        applicant_email: "",
        applicant_phone: "",
        education_level: "",
        institution: "",
        cover_letter: "",
        privacy_consent: false,
      });

      alert("Your application has been submitted successfully! 🎉");
    } catch (error) {
      console.error("Unexpected application submission error:", error);
      setApplicationError("Something went wrong. Please try again.");
    } finally {
      setApplicationSubmitting(false);
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();

    if (!editName.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!editEmail.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!/^(98|97)\d{8}$/.test(editPhone)) {
      alert("Please enter a valid 10-digit Nepal mobile number.");
      return;
    }

    const updatedUser = {
      name: editName.trim(),
      email: editEmail.trim(),
      phone: editPhone.trim(),
    };

    localStorage.setItem("awasarNepalUser", JSON.stringify(updatedUser));

    setLoggedInUser(updatedUser.name);
    setLoggedInEmail(updatedUser.email);

    setShowEditProfile(false);

    alert("Profile updated successfully! 🎉");
  };

  const filteredOpportunities = allOpportunities.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "" ||
      item.type.toLowerCase() === selectedCategory.toLowerCase();

    const matchesLocation =
      selectedLocation === "" ||
      item.location.toLowerCase().includes(selectedLocation.toLowerCase());

    return matchesSearch && matchesCategory && matchesLocation;
  });
  const openSavedOpportunity = (title) => {
    const opportunity = allOpportunities.find((item) => item.title === title);

    if (opportunity) {
      setShowDashboard(false);

      setSelectedOpportunity(getCompleteOpportunity(opportunity));
    }
  };
  const toggleSave = (title) => {
    setSavedOpportunities((previous) => {
      const updatedSaved = previous.includes(title)
        ? previous.filter((item) => item !== title)
        : [...previous, title];

      localStorage.setItem(
        "awasarNepalSavedOpportunities",
        JSON.stringify(updatedSaved),
      );

      return updatedSaved;
    });
  };
  return (

    <div className="app">
{inviteId && (
  <div className="invitation-accept-page">

    <div className="invitation-accept-card">

      <div className="invitation-accept-icon">
        📩
      </div>

      <span className="invitation-accept-label">
        AWASAR NEPAL
      </span>

      <h1>You’ve been invited</h1>

      <p>
        You have been invited to help manage Awasar Nepal.
        Sign in with the invited email address to continue.
      </p>

      <button
        className="invitation-accept-btn"
        onClick={() => {
          setShowLogin(true);
        }}
      >
        Sign In & Accept →
      </button>

      <small>
        🔐 Secure invitation · Role-based access
      </small>

    </div>

  </div>
)}

      <header className="navbar">
        <a className="logo" href="#home">
          <img src={logo} alt="Awasar Nepal Logo" className="website-logo" />

          <span>
            <strong>AWASAR</strong>
            <small>NEPAL</small>
          </span>
        </a>

        <button
  className="mobile-menu-btn"
  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
  aria-label="Open menu"
>
  {mobileMenuOpen ? "×" : "☰"}
</button>

         <nav className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>

 <a
  href="#home"
  onClick={(e) => {
    e.preventDefault();
    setCurrentPage("home");
    setMobileMenuOpen(false);

    setTimeout(() => {
      document.getElementById("home")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  }}
>
  🏠 Home
</a>

  <a
    href="#opportunities"
    onClick={() => setMobileMenuOpen(false)}
  >
    🔎 Opportunities
  </a>

  <a
    href="#categories"
    onClick={() => setMobileMenuOpen(false)}
  >
    📂 Categories
  </a>

  <a
    href="#premium"
    onClick={() => setMobileMenuOpen(false)}
  >
    ⭐ Premium
  </a>

  <button
    className="nav-about-btn"
    onClick={() => {
      setCurrentPage("about");
      setMobileMenuOpen(false);
      window.scrollTo(0, 0);
    }}
  >
    ℹ️ About
  </button>

</nav>

        <div className="nav-actions">
          <button
            className="submit-opportunity-btn"
            onClick={() => setShowSubmitOpportunity(true)}
          >
            ➕ Submit Opportunity
          </button>

          {isAdmin && (
           <button
  className="admin-btn"
  onClick={() => {
  setAdminPage("dashboard");
  setCurrentPage("admin");
}}
  title="Admin Panel"
  aria-label="Admin Panel"
>
  <span className="admin-icon">👑</span>
  <span className="admin-text">Admin</span>
</button>
          )}

          {loggedInUser ? (
              <>
            <div className="user-menu-container">

              <button
  className="user-btn"
  onClick={() => {
  setShowUserMenu(!showUserMenu);
  setAccountMenuPage("main");
}}
  title={loggedInUser}
>
  <span className="user-avatar">
    👤
  </span>

  <span className="user-name">
    {loggedInUser}
  </span>

  <span className="user-arrow">
    ⌄
  </span>
</button>

{showUserMenu && (
  <div className="user-dropdown">

    {/* MAIN ACCOUNT MENU */}
   <div className="account-menu-main">

  {/* =========================
      MAIN MENU
  ========================== */}
  {accountMenuPage === "main" && (
    <>
      <button
        className="account-menu-item"
        onClick={() => setAccountMenuPage("dashboard")}
      >
        <span className="account-menu-icon">👤</span>
        <span className="account-menu-label">{t("myDashboard")}</span>
        <span className="account-menu-arrow">›</span>
      </button>

      <button
        className="account-menu-item"
        onClick={() => setAccountMenuPage("settings")}
      >
        <span className="account-menu-icon">⚙️</span>
        <span className="account-menu-label">{t("settingsPrivacy")}</span>
        <span className="account-menu-arrow">›</span>
      </button>

      <button
        className="account-menu-item"
        onClick={() => setAccountMenuPage("help")}
      >
        <span className="account-menu-icon">❓</span>
        <span className="account-menu-label">{t("helpSupport")}</span>
        <span className="account-menu-arrow">›</span>
      </button>

      <button
        className="account-menu-item"
        onClick={() => setAccountMenuPage("display")}
      >
        <span className="account-menu-icon">🖥️</span>
        <span className="account-menu-label">
          Display & Accessibility
        </span>
        <span className="account-menu-arrow">›</span>
      </button>

      <button
        className="account-menu-item"
        onClick={() => setAccountMenuPage("feedback")}
      >
        <span className="account-menu-icon">💬</span>
        <span className="account-menu-label">{t("giveFeedback")}</span>
        <span className="account-menu-arrow">›</span>
      </button>

      <div className="account-menu-divider"></div>

      <button
        className="account-menu-item account-menu-logout"
        onClick={() => {
          setLoggedInUser("");
          setLoggedInEmail("");

          localStorage.removeItem("awasarNepalLoggedIn");
          localStorage.removeItem("awasarNepalUser");

          setShowUserMenu(false);
          setAccountMenuPage("main");

          alert("You have been logged out.");
        }}
      >
        <span className="account-menu-icon">🚪</span>
        <span className="account-menu-label">{t("logOut")}</span>
      </button>
    </>
  )}


  {/* =========================
      GIVE FEEDBACK
  ========================== */}
  {accountMenuPage === "feedback" && (
    <>
      <div className="account-submenu-header">
        <button
          className="account-submenu-back"
          onClick={() => setAccountMenuPage("main")}
        >
          ←
        </button>

        <span className="account-submenu-title">
          💬 {t("giveFeedback")}
        </span>
      </div>

      <div className="account-submenu-list">

        <button
          className="account-submenu-item"
          onClick={() => {
            setShowUserMenu(false);
            setAccountMenuPage("main");
            alert(t("rateExperienceComingSoon"));
          }}
        >
          <span>⭐</span>
          <span>{t("rateYourExperience")}</span>
        </button>

        <button
          className="account-submenu-item"
          onClick={() => {
            setShowUserMenu(false);
            setAccountMenuPage("main");
            alert(t("suggestFeatureComingSoon"));
          }}
        >
          <span>💡</span>
          <span>{t("suggestAFeature")}</span>
        </button>

        <button
          className="account-submenu-item"
          onClick={() => {
            setShowUserMenu(false);
            setAccountMenuPage("main");
            alert(t("reportBugComingSoon"));
          }}
        >
          <span>🐛</span>
          <span>{t("reportABug")}</span>
        </button>

        <button
          className="account-submenu-item"
          onClick={() => {
            setShowUserMenu(false);
            setAccountMenuPage("main");
            alert(t("generalFeedbackComingSoon"));
          }}
        >
          <span>💬</span>
          <span>{t("generalFeedback")}</span>
        </button>

      </div>
    </>
  )}


  {/* =========================
      DASHBOARD
  ========================== */}
  {accountMenuPage === "dashboard" && (
    <>
      <div className="account-submenu-header">
        <button
          className="account-submenu-back"
          onClick={() => setAccountMenuPage("main")}
        >
          ←
        </button>

        <span className="account-submenu-title">
          👤 {t("myDashboard")}
        </span>
      </div>

      <div className="account-submenu-list">

        <button
          className="account-submenu-item"
          onClick={() => {
            setShowEditProfile(true);
            setShowUserMenu(false);
            setAccountMenuPage("main");
          }}
        >
          <span>✏️</span>
          <span>{t("editProfile")}</span>
        </button>

        <button
          className="account-submenu-item"
          onClick={() => {
  setShowUserMenu(false);
  setAccountMenuPage("main");
  setShowDashboard(true);
}}
        >
          <span>❤️</span>
          <span>{t("savedOpportunities")}</span>
        </button>

        <button
          className="account-submenu-item"
          onClick={() => {
            setShowUserMenu(false);
            setAccountMenuPage("main");
            setShowDashboard(true);
          }}
        >
          <span>📋</span>
          <span>{t("myApplications")}</span>
        </button>

        <button
          className="account-submenu-item"
          onClick={() => {
            setShowUserMenu(false);
            alert(t("recentlyViewedComingSoon"));
          }}
        >
          <span>🕐</span>
          <span>{t("recentlyViewed")}</span>
        </button>

        <button
          className="account-submenu-item"
          onClick={() => {
            setShowUserMenu(false);
            alert(t("myDeadlineAlertsComingSoon"));
          }}
        >
          <span>🔔</span>
          <span>{t("myDeadlineAlerts")}</span>
        </button>

      </div>
    </>
  )}


{/* =========================
    SETTINGS & PRIVACY
========================== */}
{accountMenuPage === "settings" && (
  <>
    <div className="account-submenu-header">
      <button
        className="account-submenu-back"
        onClick={() => setAccountMenuPage("main")}
      >
        ←
      </button>

      <span className="account-submenu-title">
        ⚙️ {t("settingsPrivacy")}
      </span>
    </div>

    <div className="account-submenu-list">

      <button
        className="account-submenu-item"
        onClick={() => setAccountMenuPage("security")}
      >
        <span>🔐</span>
        <span>{t("accountSecurity")}</span>
        <span className="account-menu-arrow">›</span>
      </button>

      <button
  className="account-submenu-item"
  onClick={() => {
    setShowUserMenu(false);
    setShowPrivacyModal(true);
  }}
>
  <span>👤</span>
  <span>{t("profilePrivacy")}</span>
  <span className="account-menu-arrow">›</span>
</button>

      <button
  className="account-submenu-item"
  onClick={() => {
    setShowUserMenu(false);
    setShowNotificationsModal(true);
  }}
>
  <span>🔔</span>
  <span>{t("notifications")}</span>
  <span className="account-menu-arrow">›</span>
</button>

      <button
        className="account-submenu-item"
        onClick={() => setAccountMenuPage("account-management")}
      >
        <span>🗑️</span>
        <span>{t("accountManagement")}</span>
        <span className="account-menu-arrow">›</span>
      </button>

    </div>
  </>
)}
{/* =========================
    ACCOUNT & SECURITY
========================== */}
{accountMenuPage === "security" && (
  <>
    <div className="account-submenu-header">
      <button
        className="account-submenu-back"
        onClick={() => setAccountMenuPage("settings")}
      >
        ←
      </button>

      <span className="account-submenu-title">
        🔐 {t("accountSecurity")}
      </span>
    </div>

    <div className="account-submenu-list">

      <button
  className="account-submenu-item"
  onClick={() => {
    setShowUserMenu(false);
    setShowPasswordModal(true);
  }}
>
  <span>🔑</span>
  <span>{t("changePassword")}</span>
</button>

     <button
  className="account-submenu-item"
  onClick={async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert(t("youMustBeLoggedIn"));
      return;
    }

    setCurrentUserEmail(user.email || "");
    setShowUserMenu(false);
    setShowEmailPhoneModal(true);
  }}
>
  <span>📧</span>
  <span>{t("emailPhone")}</span>
  <span className="account-menu-arrow">›</span>
</button>

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          alert(t("loginSecurityComingSoon"));
        }}
      >
        <span>🔒</span>
        <span>{t("loginSecurity")}</span>
      </button>

    </div>
  </>
)}
{/* =========================
    PROFILE PRIVACY
========================== */}
{accountMenuPage === "privacy" && (
  <>
    <div className="account-submenu-header">
      <button
        className="account-submenu-back"
        onClick={() => setAccountMenuPage("settings")}
      >
        ←
      </button>

      <span className="account-submenu-title">
        👤 {t("profilePrivacy")}
      </span>
    </div>

    <div className="account-submenu-list">

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          alert(t("profileVisibilityComingSoon"));
        }}
      >
        <span>👁️</span>
        <span>{t("profileVisibility")}</span>
      </button>

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          alert(t("personalInformationComingSoon"));
        }}
      >
        <span>🪪</span>
        <span>{t("personalInformation")}</span>
      </button>

    </div>
  </>
)}
{/* =========================
    NOTIFICATIONS
========================== */}
{accountMenuPage === "notifications" && (
  <>
    <div className="account-submenu-header">
      <button
        className="account-submenu-back"
        onClick={() => setAccountMenuPage("settings")}
      >
        ←
      </button>

      <span className="account-submenu-title">
        🔔 {t("notifications")}
      </span>
    </div>

    <div className="account-submenu-list">

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          alert(t("opportunityAlertsComingSoon"));
        }}
      >
        <span>🎯</span>
        <span>{t("opportunityAlerts")}</span>
      </button>

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          alert(t("applicationUpdatesComingSoon"));
        }}
      >
        <span>📋</span>
        <span>{t("applicationUpdates")}</span>
      </button>

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          alert(t("emailNotificationsComingSoon"));
        }}
      >
        <span>📧</span>
        <span>{t("emailNotifications")}</span>
      </button>

    </div>
  </>
)}
{/* =========================
    ACCOUNT MANAGEMENT
========================== */}
{accountMenuPage === "account-management" && (
  <>
    <div className="account-submenu-header">
      <button
        className="account-submenu-back"
        onClick={() => setAccountMenuPage("settings")}
      >
        ←
      </button>

      <span className="account-submenu-title">
        🗑️ {t("accountManagement")}
      </span>
    </div>

    <div className="account-submenu-list">

      <button
  className="account-submenu-item"
  onClick={async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert(t("youMustBeLoggedIn"));
      return;
    }

    const accountData = {
      account: {
        email: user.email || "",
        userId: user.id || "",
        createdAt: user.created_at || "",
      },
      profile: user.user_metadata || {},
    };

    const fileContent = JSON.stringify(accountData, null, 2);

    const blob = new Blob([fileContent], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "awasar-nepal-my-data.json";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    setShowUserMenu(false);

    alert(t("accountDataDownloaded"));
  }}
>
  <span>⬇️</span>
  <span>{t("downloadMyData")}</span>
</button>
<button
  className="account-submenu-item account-menu-danger"
  onClick={() => {
    setShowUserMenu(false);
    setShowDeleteAccountModal(true);
  }}
>
  <span>🗑️</span>
  <span>{t("deleteAccount")}</span>
</button>
     
    </div>
  </>
)}

{/* =========================
    HELP & SUPPORT
========================== */}
{accountMenuPage === "help" && (
  <>
    <div className="account-submenu-header">
      <button
        className="account-submenu-back"
        onClick={() => setAccountMenuPage("main")}
      >
        ←
      </button>

      <span className="account-submenu-title">
        ❓ {t("helpSupport")}
      </span>
    </div>

    <div className="account-submenu-list">

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          setShowHelpCenter(true);
        }}
      >
        <span>❓</span>
        <span>{t("helpCenter")}</span>
      </button>


      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          alert(t("contactSupportComingSoon"));
        }}
      >
        <span>📩</span>
        <span>{t("contactSupport")}</span>
      </button>

      <button
        className="account-submenu-item"
       onClick={() => {
  setShowUserMenu(false);
  setShowReportProblem(true);
}}
      >
        <span>🐛</span>
        <span>{t("reportProblem")}</span>
      </button>

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          setShowHowAwasarWorks(true);
        }}
      >
        <span>📚</span>
        <span>{t("howAwasarWorks")}</span>
      </button>

    </div>
  </>
)}
{/* =========================
    DISPLAY & ACCESSIBILITY
========================== */}
{accountMenuPage === "display" && (
  <>
    <div className="account-submenu-header">
      <button
        className="account-submenu-back"
        onClick={() => setAccountMenuPage("main")}
      >
        ←
      </button>

      <span className="account-submenu-title">
        🖥️ {t("displayAccessibility")}
      </span>
    </div>

    <div className="account-submenu-list">

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          setShowAppearanceSettings(true);
        }}
      >
        <span>🌙</span>
        <span>{t("appearance")}</span>
        <span className="account-menu-arrow">›</span>
      </button>

      <button
  className="account-submenu-item"
  onClick={() => {
    setShowUserMenu(false);
    setShowLanguageSettings(true);
  }}
>
  <span>🌐</span>
  <span>{t("language")}</span>
  <span className="account-menu-arrow">›</span>
</button>

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          alert(t("textSizeComingSoon"));
        }}
      >
        <span>🔤</span>
        <span>{t("textSize")}</span>
        <span className="account-menu-arrow">›</span>
      </button>

      <button
        className="account-submenu-item"
        onClick={() => {
          setShowUserMenu(false);
          alert(t("accessibilityComingSoon"));
        }}
      >
        <span>♿</span>
        <span>{t("accessibility")}</span>
        <span className="account-menu-arrow">›</span>
      </button>

    </div>
  </>
 )}
         </div>
       </div>
)}



{showHelpCenter && (
  <div className="help-center-overlay">
    <div className="help-center-modal">

      <div className="help-center-header">
        <div>
          <h3>❓ {t("helpCenter")}</h3>
          <p>{t("helpCenterDescription")}</p>
        </div>

        <button
          className="help-center-close"
          onClick={() => {
            setShowHelpCenter(false);
            setHelpArticle(null);
            setAccountMenuPage("main");
            setShowUserMenu(true);
          }}
          aria-label="Close"
        >
          ×
        </button>
      </div>

      <div className="help-center-search">
        <span>🔍</span>
        <input
          type="text"
          placeholder={t("searchHelp")}
        />
      </div>

{helpArticle === "create-account" && (
  <div className="help-article">
    <button
      className="help-article-back"
      onClick={() => setHelpArticle(null)}
    >
      ← Back to Help Center
    </button>

    <h3>👤 {t("createAccountTitle")}</h3>

    <p>
      Create your Awasar Nepal account in a few simple steps.
    </p>

    <ol>
      <li>Click the <strong>{t("signUpOption")}</strong> option.</li>
      <li>Enter your basic information.</li>
      <li>Choose a secure password.</li>
      <li>Submit the registration form.</li>
      <li>After signing up, you can use your account to save and manage opportunities.</li>
    </ol>
  </div>
)}

{helpArticle === "find-opportunities" && (
  <div className="help-article">
    <button
      className="help-article-back"
      onClick={() => setHelpArticle(null)}
    >
      {t("backToHelpCenter")}
    </button>

    <h3>🔎 {t("findOpportunitiesTitle")}</h3>

    <p>
      {t("findOpportunitiesDescription")}
    </p>

    <ol>
      <li>{t("openAwasarHomepage")}</li>
      <li>{t("useSearchBox")}</li>
      <li>{t("selectOpportunityCategory")}</li>
      <li>{t("useFiltersToNarrow")}</li>
      <li>{t("openOpportunityDetails")}</li>
    </ol>
  </div>
)}

{helpArticle === "save-opportunities" && (
  <div className="help-article">
    <button
      className="help-article-back"
      onClick={() => setHelpArticle(null)}
    >
      {t("backToHelpCenter")}
    </button>

    <h3>❤️ {t("saveOpportunitiesTitle")}</h3>

    <p>
      {t("saveOpportunitiesDescription")}
    </p>

    <ol>
      <li>{t("openInterestedOpportunity")}</li>
      <li>{t("clickSaveOption")}</li>
      <li>{t("opportunityAddedToSavedList")}</li>
      <li>{t("openDashboardSavedOpportunities")}</li>
    </ol>
  </div>
)}

{helpArticle === "apply" && (
  <div className="help-article">
    <button
      className="help-article-back"
      onClick={() => setHelpArticle(null)}
    >
      {t("backToHelpCenter")}
    </button>

    <h3>📩 {t("applyTitle")}</h3>

    <p>
      {t("applyDescription")}
    </p>

    <ol>
      <li>{t("openOpportunityToApply")}</li>
      <li>{t("readEligibilityRequirements")}</li>
      <li>{t("checkApplicationDeadline")}</li>
      <li>{t("clickApplicationLink")}</li>
      <li>{t("completeApplicationOfficialPlatform")}</li>
    </ol>
  </div>
)}
{helpArticle === "browse-categories" && (
  <div className="help-article">
    <button
      className="help-article-back"
      onClick={() => setHelpArticle(null)}
    >
      {t("backToHelpCenter")}
    </button>

    <h3>📚 {t("browseCategoriesTitle")}</h3>

    <p>
      Awasar Nepal मा विभिन्न प्रकारका opportunities category अनुसार सजिलै खोज्न सकिन्छ।
    </p>

    <ol>
      <li>{t("openOpportunitiesSection")}</li>
      <li>{t("selectCategory")}</li>
      <li>{t("browseAvailableOpportunities")}</li>
      <li>{t("browseOpenOpportunityDetails")}</li>
    </ol>
  </div>
)}

        {helpArticle === "search-filter" && (
    <div className="help-article">
      <button
        className="help-article-back"
        onClick={() => setHelpArticle(null)}
      >
        {t("backToHelpCenter")}
      </button>

      <h3>🔎 {t("searchFilterTitle")}</h3>

      <p>
        Awasar Nepal मा आफ्नो आवश्यकता अनुसार opportunities खोज्न र filter गर्न सकिन्छ।
      </p>

      <ol>
        <li>{t("openAwasarHomepageSearch")}</li>
        <li>{t("enterKeywordSearchBox")}</li>
        <li>{t("selectSearchCategory")}</li>
        <li>{t("useAvailableFilters")}</li>
        <li>{t("openOpportunityEligibility")}</li>
      </ol>
    </div>
  )}

  {!helpArticle && (
          <>
            <div className="help-center-section">
              <h4>🚀 {t("gettingStarted")}</h4>

              <button
                className="help-center-item"
                onClick={() => setHelpArticle("create-account")}
              >
                <span>👤</span>
                <span>{t("howToCreateAccount")}</span>
                <span>›</span>
              </button>

              <button
                className="help-center-item"
                onClick={() => setHelpArticle("find-opportunities")}
              >
                <span>🔎</span>
                <span>{t("howToFindOpportunities")}</span>
                <span>›</span>
              </button>

                <button
                  className="help-center-item"
                  onClick={() => setHelpArticle("save-opportunities")}
                >
                  <span>❤️</span>
                  <span>{t("howToSaveOpportunities")}</span>
                  <span>›</span>
                </button>

                <button
                  className="help-center-item"
                  onClick={() => setHelpArticle("apply")}
                >
                  <span>📩</span>
                  <span>{t("howToApply")}</span>
                  <span>›</span>
                </button>
              </div>

              <div className="help-center-section">
                <h4>🎯 {t("findingOpportunities")}</h4>

                <button
                  className="help-center-item"
                  onClick={() => setHelpArticle("browse-categories")}
                >
                  <span>📚</span>
                  <span>{t("browseOpportunitiesByCategory")}</span>
                  <span>›</span>
                </button>

                <button
                  className="help-center-item"
                  onClick={() => setHelpArticle("search-filter")}
                >
                  <span>🔎</span>
                  <span>{t("searchFilterOpportunities")}</span>
                  <span>›</span>
                </button>

                <button
                  className="help-center-item"
                  onClick={() => setHelpArticle("check-deadline")}
                >
                  <span>⏰</span>
                  <span>{t("checkOpportunityDeadlines")}</span>
                  <span>›</span>
                </button>
              </div>

              <div className="help-center-section">
                <h4>📚 {t("frequentlyAskedQuestions")}</h4>

              <div className="faq-list">

                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
                >
                  <span>{t("faqWhatIsAwasar")}</span>
                  <span>{openFaq === 1 ? "⌃" : "⌄"}</span>
                </button>

                {openFaq === 1 && (
                  <div className="faq-answer">
                    {t("faqWhatIsAwasarAnswer")}
                  </div>
                )}

                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
                >
                  <span>{t("faqCreateAccount")}</span>
                  <span>{openFaq === 2 ? "⌃" : "⌄"}</span>
                </button>

                {openFaq === 2 && (
                  <div className="faq-answer">
                    {t("faqCreateAccountAnswer")}
                  </div>
                )}

                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
                >
                  <span>{t("faqFindOpportunity")}</span>
                  <span>{openFaq === 3 ? "⌃" : "⌄"}</span>
                </button>

                {openFaq === 3 && (
                  <div className="faq-answer">
                    {t("faqFindOpportunityAnswer")}
                  </div>
                )}

              </div>
            </div>

            <div className="help-center-contact">
              <span>📩</span>
              <div>
                <strong>{t("stillNeedHelp")}</strong>
                <p>{t("contactSupportTeam")}</p>
              </div>
            </div>
          </>
        )}
        </div>
      </div>
    )}

   {showHowAwasarWorks && (
  <div className="how-works-overlay">
    <div className="how-works-modal">

      <button
        className="login-close"
        onClick={() => setShowHowAwasarWorks(false)}
        aria-label="Close"
      >
        ×
      </button>

      <div className="how-works-icon">📚</div>

      <h2>{t("howWorksTitle")}</h2>

      <p className="how-works-intro">
        {t("howWorksIntro")}
      </p>

      <div className="how-works-steps">

        <div className="how-works-step">
          <div className="how-works-step-icon">🔎</div>
          <div>
            <h3>{t("howWorksStep1Title")}</h3>
            <p>
              {t("howWorksStep1Text")}
            </p>
          </div>
        </div>

        <div className="how-works-step">
          <div className="how-works-step-icon">🎯</div>
          <div>
            <h3>{t("howWorksStep2Title")}</h3>
            <p>
              {t("howWorksStep2Text")}
            </p>
          </div>
        </div>

        <div className="how-works-step">
          <div className="how-works-step-icon">📖</div>
          <div>
            <h3>{t("howWorksStep3Title")}</h3>
            <p>
              {t("howWorksStep3Text")}
            </p>
          </div>
        </div>

        <div className="how-works-step">
          <div className="how-works-step-icon">🚀</div>
          <div>
            <h3>{t("howWorksStep4Title")}</h3>
            <p>
              {t("howWorksStep4Text")}
            </p>
          </div>
        </div>

      </div>

      <div className="how-works-note">
        🇳🇵 <strong>Awasar Nepal</strong> — {t("howWorksNote")}
      </div>
<button
  className="hero-primary-btn"
  onClick={() => {
    setShowHowAwasarWorks(false);
    setCurrentPage("opportunities");
  }}
>
  🔎 Explore Opportunities
</button>
    </div>
  </div>
)}

{showReportProblem && (
  <div className="report-problem-overlay">
    <div className="report-problem-modal">

      <button
        className="login-close"
        onClick={() => {
          setShowReportProblem(false);
          setReportProblemType("");
          setReportProblemDescription("");
          setAccountMenuPage("help");
          setShowUserMenu(true);
        }}
        aria-label="Close"
      >
        ×
      </button>

      <div className="login-logo">🐛</div>

      <h2>{t("reportProblemTitle")}</h2>

      <p>
        {t("reportProblemDescription")}
      </p>

      <form
        onSubmit={async (e) => {
          e.preventDefault();

          if (!reportProblemType || !reportProblemDescription.trim()) {
            alert(t("reportProblemValidation"));
            return;
          }

         const { error } = await supabase
  .from("problem_reports")
  .insert([
    {
      reporter_name: loggedInUser || "Unknown User",
      reporter_email: loggedInEmail || "Not available",
      problem_type: reportProblemType,
      description: reportProblemDescription.trim(),
    },
  ]);

if (error) {
  console.error("Report problem error:", error);
  alert(t("reportProblemSubmitError"));
  return;
}

alert(t("reportProblemSuccess"));

setShowReportProblem(false);
setReportProblemType("");
setReportProblemDescription("");
setAccountMenuPage("help");
setShowUserMenu(true);
        }}
      >
        <label>{t("problemType")}</label>

        <select
          value={reportProblemType}
          onChange={(e) => setReportProblemType(e.target.value)}
        >
          <option value="">{t("selectProblemType")}</option>
          <option value="Website Bug">{t("websiteBug")}</option>
          <option value="Login / Account Problem">{t("loginAccountProblem")}</option>
          <option value="Opportunity Information">{t("opportunityInformation")}</option>
          <option value="Search / Filter Problem">{t("searchFilterProblem")}</option>
          <option value="Saved Opportunities">{t("savedOpportunitiesProblem")}</option>
          <option value="Other">{t("otherProblem")}</option>
        </select>

        <label>{t("describeProblem")}</label>

        <textarea
          rows="5"
          placeholder={t("problemDescriptionPlaceholder")}
          value={reportProblemDescription}
          onChange={(e) => setReportProblemDescription(e.target.value)}
        />

        <button type="submit" className="login-submit">
          {t("submitReport")}
        </button>
      </form>

    </div>
  </div>
)}

{selectedProblemReport && (
  <div className="report-detail-overlay">
    <div className="report-detail-modal">

      <div className="report-detail-top">
        <div className="report-detail-title-area">
          <div className="report-detail-icon">
            🐛
          </div>

          <div>
            <div className="report-detail-label">
              USER REPORT
            </div>

            <div className="report-detail-title">
              {selectedProblemReport.problem_type || "Problem Report"}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="report-detail-close"
          onClick={() => setSelectedProblemReport(null)}
        >
          ×
        </button>
      </div>

      <div className="report-detail-divider"></div>

      <div className="report-detail-content">

        <div className="report-detail-block">
          <div className="report-detail-block-title">
            Reporter Information
          </div>

          <div className="report-detail-reporter">

            <div className="report-detail-field">
              <span className="report-detail-field-icon">👤</span>

              <div>
                <div className="report-detail-field-label">
                  Reported by
                </div>

                <div className="report-detail-field-value">
                  {selectedProblemReport.reporter_name || "Unknown User"}
                </div>
              </div>
            </div>

            <div className="report-detail-field">
              <span className="report-detail-field-icon">✉️</span>

              <div>
                <div className="report-detail-field-label">
                  Email
                </div>

                <div className="report-detail-field-value">
                  {selectedProblemReport.reporter_email || "No email"}
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="report-detail-block">

          <div className="report-detail-block-title">
            Report Status
          </div>

          <div className="report-detail-status-row">

            <div className="report-detail-status-card">
              <div className="report-detail-field-label">
                Status
              </div>

              <span className="report-status-badge">
                {selectedProblemReport.status || "New"}
              </span>
            </div>

            <div className="report-detail-status-card">
              <div className="report-detail-field-label">
                Priority
              </div>

              <span className="report-priority-badge">
                {selectedProblemReport.priority || "Normal"}
              </span>
            </div>

          </div>

        </div>

        <div className="report-detail-block">

          <div className="report-detail-block-title">
            Problem Description
          </div>

          <div className="report-description-box">
            {selectedProblemReport.description || "No description provided."}
          </div>

        </div>

      </div>

      <div className="report-detail-actions">
        <button
          type="button"
          className="report-delete-button"
          onClick={async () => {
            const confirmed = window.confirm(
              "Are you sure you want to delete this report?"
            );

            if (!confirmed) {
              return;
            }

            const { error } = await supabase
  .from("problem_reports")
  .delete()
  .eq("id", selectedProblemReport.id);

if (error) {
  console.error("Error deleting report:", error);
  alert("Failed to delete report. Please try again.");
  return;
}

setProblemReports((prevReports) =>
  prevReports.filter(
    (report) => report.id !== selectedProblemReport.id
  )
);

setSelectedProblemReport(null);

alert("Report deleted successfully.");
          }}
        >
          🗑️ Delete Report
        </button>
      </div>

      <div className="report-detail-bottom">
        <span>🕒 Reported on</span>

        <strong>
          {selectedProblemReport.created_at
            ? new Date(
                selectedProblemReport.created_at
              ).toLocaleString()
            : "Unknown"}
        </strong>
      </div>

    </div>
  </div>
)}

{showDeleteAccountModal && (
  <div className="delete-account-overlay">

    <div className="delete-account-modal">

      <div className="delete-account-header">

        <div className="delete-account-icon">
          🗑️
        </div>

        <button
          className="delete-account-close"
          onClick={() => setShowDeleteAccountModal(false)}
          aria-label="Close"
        >
          ×
        </button>

      </div>

      <div className="delete-account-body">

        <h3>{t("deleteAccount")}</h3>

        <p className="delete-account-warning">
          {t("deleteAccountWarning")}
        </p>

        <div className="delete-account-info">
          <span>⚠️</span>

          <p>
            {t("deleteAccountInfo")}
          </p>
        </div>

        <div className="delete-account-actions">

          <button
            type="button"
            className="delete-account-cancel"
            onClick={() => setShowDeleteAccountModal(false)}
          >
            {t("cancel")}
          </button>

          <button
            type="button"
            className="delete-account-confirm"
            onClick={() => {
              alert(t("accountDeletionUnavailable"));
            }}
          >
            {t("deleteAccount")}
          </button>

        </div>

      </div>

    </div>

  </div>
)}

      {showPasswordModal && (
  <div className="password-modal-overlay">
    <div className="email-phone-modal">

      <div className="email-phone-modal-header">
        <div>
          <h3>🔐 {t("changePassword")}</h3>
          <p>{t("changePasswordDescription")}</p>
        </div>

        <button
          className="password-modal-close"
          onClick={() => setShowPasswordModal(false)}
          aria-label="Close"
        >
          ×
        </button>
      </div>

      <div className="password-form-group">
        <label>{t("newPassword")}</label>

        <div className="password-input-wrapper">
          
<input
  type={showNewPassword ? "text" : "password"}
  placeholder={t("enterNewPassword")}
  className="password-modal-input"
  value={newPassword}
  onChange={(e) => setNewPassword(e.target.value)}
/>
          <button
  type="button"
  className="password-eye-btn"
  onClick={() => setShowNewPassword(!showNewPassword)}
  aria-label={showNewPassword ? "Hide password" : "Show password"}
>
  {showNewPassword ? "🙈" : "👁"}
</button>

        </div>
      </div>

      <div className="password-form-group">
        <label>{t("confirmNewPassword")}</label>

        <div className="password-input-wrapper">

        <input
  type={showConfirmPassword ? "text" : "password"}
  placeholder={t("confirmNewPasswordPlaceholder")}
  className="password-modal-input"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
/>  
          <button
  type="button"
  className="password-eye-btn"
  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
>
  {showConfirmPassword ? "🙈" : "👁"}
</button>
        </div>
      </div>

      <p className="password-requirement">
        Password must be at least 6 characters.
      </p>

      <button
  className="password-modal-save"
  onClick={async () => {
    if (!newPassword || !confirmPassword) {
      alert(t("enterConfirmPasswordAlert"));
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Password changed successfully!");

    setNewPassword("");
    setConfirmPassword("");
    setShowPasswordModal(false);
  }}
>
  Change Password
</button>
        
      <button
        type="button"
        className="password-modal-cancel"
        onClick={() => setShowPasswordModal(false)}
      >
        Cancel
      </button>

    </div>
  </div>
)}
              </div>
              </>

          ) : (
            <>
              <button className="login-btn" onClick={() => setShowLogin(true)}>
                Log in
              </button>

              <button
                className="signup-btn"
                onClick={() => setShowSignup(true)}
              >
                {t("getStarted")}
              </button>
            </>
          )}
        </div>
      </header>


      {currentPage === "home" ? (
        <main>
          <section className="hero" id="home">
            <div className="hero-particles" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="hero-network" aria-hidden="true">
              <span className="network-line line-one"></span>
              <span className="network-line line-two"></span>
              <span className="network-line line-three"></span>
              <span className="network-dot dot-one"></span>
              <span className="network-dot dot-two"></span>
              <span className="network-dot dot-three"></span>
            </div>
            <div className="hero-content">
              <div className="badge">
                {t("builtForNepal")}
              </div>

              <h1>
                {t("heroTitleMain")}
                <span>{t("heroTitleAccent")}</span>
              </h1>

              <p>{t("heroDescription")}</p>

              <div className="search-box">
                <span>🔍</span>
                <input
                  type="text"
                  placeholder={t("searchOpportunities")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button
                  onClick={() => {
                    document
                      .getElementById("opportunities")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t("search")}
                </button>
              </div>

              <div className="hero-actions">
                <button
                  className="hero-primary-btn"
                  onClick={() => setCurrentPage("opportunities")}
                >
                  {t("exploreOpportunities")}
                </button>

                <button
                  className="hero-secondary-btn"
                  onClick={() => setShowAIFinder(true)}
                >
                  {t("findMyOpportunity")}
                </button>
              </div>

              <div className="quick-search">
                <span>{t("popular")}</span>

                <button
                  onClick={() => {
                    setSelectedCategory("Scholarships");
                    document
                      .getElementById("opportunities")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t("scholarshipShort")}
                </button>

                <button
                  onClick={() => {
                    setSelectedCategory("Internships");
                    document
                      .getElementById("opportunities")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t("internshipShort")}
                </button>

                <button
                  onClick={() => {
                    setSelectedCategory("Jobs");
                    document
                      .getElementById("opportunities")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t("jobShort")}
                </button>

                <button
                  onClick={() => {
                    setSelectedCategory("Training");
                    document
                      .getElementById("opportunities")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t("trainingShort")}
                </button>
              </div>
            </div>

            <div className="hero-visual">
              <div className="glow glow-one"></div>
              <div className="glow glow-two"></div>

              <div className="mountain-card">
                <div className="sun"></div>

                <div className="mountains">
                  <div className="mountain back"></div>
                  <div className="mountain front"></div>
                </div>

                <div className="path"></div>

                <div className="floating-card card-one">
                  <span>🎓</span>
                  <div>
                    <b>{t("scholarshipShort")}</b>
                    <small>96% {t("match")}</small>
                  </div>
                </div>

                <div className="floating-card card-two">
                  <span>💼</span>
                  <div>
                    <b>{t("newJob")}</b>
                    <small>{t("justAdded")}</small>
                  </div>
                </div>

                <div className="floating-card card-three">
                  <span>🚀</span>
                  <div>
                    <b>{t("opportunity")}</b>
                    <small>{t("forYou")}</small>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="stats">
            <div>
              <strong>1,000+</strong>
              <span>{t("opportunities")}</span>
            </div>
            <div>
              <strong>50+</strong>
              <span>{t("organizations")}</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>{t("categories")}</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>{t("madeForNepal")}</span>
            </div>
          </section>

          <section className="section categories-section" id="categories">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{t("explore")}</span>
                <h2>{t("whatLookingFor")}</h2>
              </div>
              <a href="#">{t("viewAll")} →</a>
            </div>

            <div className="category-grid">
              {categories.map((category) => (
                <article
                  className="category-card"
                  key={category.title}
                  onClick={() => {
                    setSelectedCategory(category.type);

                    document
                      .getElementById("opportunities")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <div className="category-icon">{category.icon}</div>
                  <h3>
                    {t(
                      category.type === "SCHOLARSHIP"
                        ? "categoryScholarships"
                        : category.type === "JOB"
                          ? "categoryJobs"
                          : category.type === "INTERNSHIP"
                            ? "categoryInternships"
                            : category.type === "TRAINING"
                              ? "categoryTraining"
                              : category.type === "COMPETITION"
                                ? "categoryCompetitions"
                                : "categoryBusiness"
                    )}
                  </h3>
                  <p>
                    {t(
                      category.type === "SCHOLARSHIP"
                        ? "categoryScholarshipsText"
                        : category.type === "JOB"
                          ? "categoryJobsText"
                          : category.type === "INTERNSHIP"
                            ? "categoryInternshipsText"
                            : category.type === "TRAINING"
                              ? "categoryTrainingText"
                              : category.type === "COMPETITION"
                                ? "categoryCompetitionsText"
                                : "categoryBusinessText"
                    )}
                  </p>
                  <span className="arrow">→</span>
                </article>
              ))}
            </div>
          </section>

          <section className="section opportunities" id="opportunities">
            <div
              className="awasar-particle red"
              style={{
                top: "12%",
                left: "6%",
              }}
            ></div>

            <div
              className="awasar-particle blue"
              style={{
                top: "28%",
                right: "8%",
                animationDelay: "2s",
              }}
            ></div>

            <div
              className="awasar-particle gold"
              style={{
                bottom: "25%",
                left: "10%",
                animationDelay: "4s",
              }}
            ></div>

            <div
              className="awasar-particle blue"
              style={{
                bottom: "10%",
                right: "15%",
                animationDelay: "6s",
              }}
            ></div>
            <div className="section-heading">
              <div>
                <span className="eyebrow">{t("discover")}</span>
                <h2>{t("opportunitiesForYou")}</h2>
              </div>
              <button
                className="explore-all-btn"
                onClick={() => setShowAllOpportunities(!showAllOpportunities)}
              >
                {showAllOpportunities
                  ? `${t("showLess")} ↑`
                  : `${t("exploreAll")} →`}
              </button>
            </div>

            <div className="filters">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">{t("allCategories")}</option>
                <option value="SCHOLARSHIP">{t("scholarships")}</option>
                <option value="JOB">{t("jobs")}</option>
                <option value="INTERNSHIP">{t("internships")}</option>
                <option value="TRAINING">{t("training")}</option>
                <option value="COMPETITION">{t("competitions")}</option>
                <option value="BUSINESS">{t("business")}</option>
              </select>

              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                <option value="">📍 {t("allLocations")}</option>

                <option value="Nepal">🇳🇵 {t("nepal")}</option>
                <option value="Kathmandu">📍 {t("kathmandu")}</option>
                <option value="Lalitpur">📍 {t("lalitpur")}</option>
                <option value="International">🌍 {t("international")}</option>
                <option value="Online">🌐 {t("online")}</option>
                <option value="Remote">🌐 {t("remote")}</option>
              </select>

              {(selectedCategory || selectedLocation || searchTerm) && (
                <button
                  className="clear-filters"
                  onClick={() => {
                    setSelectedCategory("");
                    setSelectedLocation("");
                    setSearchTerm("");
                  }}
                >
                  {t("clearFilters")} ✕
                </button>
              )}
            </div>
            <div className="opportunity-grid">
              {filteredOpportunities.length === 0 && (
                <p className="no-results">
                  😔 {t("noOpportunitiesFound")}
                </p>
              )}
              {(showAllOpportunities
                ? filteredOpportunities
                : filteredOpportunities.slice(0, 6)
              ).map((item) => (
                <article className="opportunity-card" key={item.title}>
                  <div className="opportunity-top">
                    <div className="opportunity-icon">{item.icon}</div>
                    <span className="match">
                      {item.match} {t("match")}
                    </span>
                  </div>

                  <span className="opportunity-type">{item.type}</span>
                  <h3>{item.title}</h3>
                  <p className="opportunity-organization">
                    🏢 {item.organization || t("awasarNepalPartner")}
                  </p>

                  <div className="opportunity-info">
                    <span>📍 {item.location}</span>

                    <span
                      className={`deadline ${
                        getDeadlineStatus(item.deadline).status
                      }`}
                    >
                      ⏰ {getDeadlineStatus(item.deadline).text}
                    </span>
                  </div>

                  <div className="card-footer">
                    <button
                      className={`save ${
                        savedOpportunities.includes(item.title) ? "saved" : ""
                      }`}
                      onClick={() => toggleSave(item.title)}
                    >
                      {savedOpportunities.includes(item.title) ? "♥" : "♡"}
                    </button>

                    <button
                      className="view-btn"
                      onClick={() =>
                        setSelectedOpportunity(getCompleteOpportunity(item))
                      }
                    >
                      {t("viewOpportunity")} →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
          {aiResults.length > 0 && (
            <section className="ai-results-section" id="ai-results">
              <div className="ai-results-heading">
                <span className="premium-badge">
                  🤖 {t("aiPoweredMatching")}
                </span>

                <h2>{t("opportunitiesMatched")}</h2>

                <p>{t("basedOnProfile")}</p>
              </div>

              <div className="ai-results-grid">
                {aiResults.map((item, index) => (
                  <article
                    className="ai-result-card"
                    key={item.id || item.title}
                  >
                    <div className="ai-result-top">
                      <div className="ai-result-icon">{item.icon}</div>

                      <span className="ai-match-score">
                        {item.aiScore}% Match
                      </span>
                    </div>

                    <span className="opportunity-type">{item.type}</span>

                    <h3>{item.title}</h3>

                    <p className="ai-result-organization">
                      🏢 {item.organization}
                    </p>

                    <div className="ai-result-info">
                      <span>📍 {item.location}</span>
                      <span>📅 {item.deadline}</span>
                    </div>

                    <div className="ai-reasons">
                      <strong>{t("whyMatchesYou")}</strong>

                      {item.aiReasons.slice(0, 3).map((reason, reasonIndex) => (
                        <span key={reasonIndex}>✓ {reason}</span>
                      ))}
                    </div>

                    <button
                      className="ai-view-btn"
                      onClick={() =>
                        setSelectedOpportunity(getCompleteOpportunity(item))
                      }
                    >
                      {t("viewOpportunity")} →
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}
          <section className="premium-section" id="premium">
            <div
              className="awasar-particle blue"
              style={{
                top: "12%",
                left: "10%",
              }}
            ></div>

            <div
              className="awasar-particle red"
              style={{
                top: "35%",
                right: "8%",
                animationDelay: "3s",
              }}
            ></div>

            <div
              className="awasar-particle gold"
              style={{
                bottom: "20%",
                left: "20%",
                animationDelay: "5s",
              }}
            ></div>

            <div
              className="awasar-particle blue"
              style={{
                bottom: "12%",
                right: "18%",
                animationDelay: "7s",
              }}
            ></div>
            <div className="premium-heading">
              <span className="premium-badge">💎 AWASAR NEPAL PREMIUM</span>

              <h2>{t("unlockMoreOpportunities")}</h2>

              <p>{t("premiumDescription")}</p>
            </div>

            <div className="premium-grid">
              <article
                className="premium-card"
                onClick={() => setShowAIFinder(true)}
                style={{ cursor: "pointer" }}
              >
                <div className="premium-icon">🤖</div>

                <h3>{t("aiOpportunityFinder")}</h3>

                <p>{t("aiOpportunityFinderText")}</p>

                <span className="premium-status">{t("tryNow")} →</span>
              </article>

              <article className="premium-card">
                <div className="premium-icon">📄</div>

                <h3>{t("resumeChecker")}</h3>

                <p>{t("resumeCheckerText")}</p>

                <span className="premium-status">{t("comingSoon")}</span>
              </article>

              <article className="premium-card">
                <div className="premium-icon">🎯</div>

                <h3>{t("personalizedMatches")}</h3>

                <p>{t("personalizedMatchesText")}</p>

                <span className="premium-status">{t("comingSoon")}</span>
              </article>

              <article className="premium-card">
                <div className="premium-icon">❤️</div>

                <h3>{t("savedOpportunities")}</h3>

                <p>{t("savedOpportunitiesText")}</p>

                <strong className="saved-count">
                  {savedOpportunities.length} {t("saved")}
                </strong>
              </article>
            </div>

            <div className="premium-bottom">
              <h3>{t("morePowerfulFeatures")}</h3>

              <button>{t("getPremium")}</button>
            </div>
          </section>
          <section className="cta" id="about">
            <div>
              <span className="eyebrow">{t("yourNextStep")}</span>
              <h2>{t("stopSearchingEverywhere")}</h2>
              <p>{t("ctaDescription")}</p>
            </div>
            <button
              onClick={() => {
                if (loggedInUser) {
                  setShowDashboard(true);
                } else {
                  setShowSignup(true);
                }
              }}
            >
              {loggedInUser
                ? "Open My Dashboard →"
                : "Create your free profile →"}
            </button>
          </section>
        </main>
        ) : currentPage === "admin" ? (

  <main className="admin-dashboard-page">

    {/* Admin Sidebar */}
    <aside className="admin-sidebar">

      <div className="admin-sidebar-brand">
        <div className="admin-brand-icon">👑</div>

        <div>
          <strong>AWASAR</strong>
          <span>ADMIN</span>
        </div>
      </div>

      <div className="admin-sidebar-menu">

        <button
          className={adminPage === "dashboard" ? "active" : ""}
          onClick={() => setAdminPage("dashboard")}
        >
          📊
          <span>Dashboard</span>
        </button>

        <button
          className={adminPage === "opportunities" ? "active" : ""}
          onClick={() => setAdminPage("opportunities")}
        >
          🎯
          <span>Opportunities</span>
        </button>

        <button
          className={adminPage === "team" ? "active" : ""}
          onClick={() => setAdminPage("team")}
        >
          👥
          <span>Team & Access</span>
        </button>

        <button
          className={adminPage === "invitations" ? "active" : ""}
          onClick={() => setAdminPage("invitations")}
        >
          📩
          <span>Invitations</span>
        </button>

<button
  className={adminPage === "reports" ? "active" : ""}
  onClick={() => setAdminPage("reports")}
>
  🐛
  <span>Reports</span>
</button>

        <button
          className={adminPage === "settings" ? "active" : ""}
          onClick={() => setAdminPage("settings")}
        >
          ⚙️
          <span>Settings</span>
        </button>

      </div>

      <button
        className="admin-back-website"
        onClick={() => {
          setCurrentPage("home");
          window.scrollTo(0, 0);
        }}
      >
        ← Back to Website
      </button>

    </aside>


    {/* Admin Main Content */}
    <section className="admin-main-content">

      <div className="admin-topbar">

        <div>
          <span className="admin-eyebrow">
            AWASAR NEPAL CONTROL CENTER
          </span>

          <h1>
            {adminPage === "dashboard" && "Admin Dashboard"}
            {adminPage === "opportunities" && "Opportunity Management"}
            {adminPage === "team" && "Team & Access"}
            {adminPage === "invitations" && "Admin Invitations"}
            {adminPage === "settings" && "Admin Settings"}
          </h1>

          <p>
            Manage Awasar Nepal from one secure workspace.
          </p>
        </div>

        <div className="admin-user-badge">
          <span>👑</span>

          <div>
            <strong>{loggedInUser || "Admin"}</strong>
            <small>Owner</small>
          </div>
        </div>

      </div>


      {/* Dashboard */}
      {adminPage === "dashboard" && (

        <div className="admin-dashboard-content">

          <div className="admin-welcome-card">

            <div>
              <span>WELCOME BACK 👋</span>

              <h2>
                Awasar Nepal Control Center
              </h2>

              <p>
                Monitor opportunities, submissions and your
                administration team from here.
              </p>
            </div>

            <div className="admin-welcome-icon">
              🇳🇵
            </div>

          </div>


          <div className="admin-overview-grid">

            <div className="admin-overview-card">
              <span className="overview-icon">🎯</span>

              <div>
                <small>Total Opportunities</small>
                <strong>{allOpportunities.length}</strong>
              </div>
            </div>


            <div className="admin-overview-card">
              <span className="overview-icon">🟡</span>

              <div>
                <small>Pending Submissions</small>
                <strong>
                  {
                    submittedOpportunities.filter(
                      (item) => item.status === "pending"
                    ).length
                  }
                </strong>
              </div>
            </div>


            <div className="admin-overview-card">
              <span className="overview-icon">✅</span>

              <div>
                <small>Published</small>
                <strong>
                  {
                    submittedOpportunities.filter(
                      (item) => item.status === "approved"
                    ).length
                  }
                </strong>
              </div>
            </div>


            <div className="admin-overview-card">
              <span className="overview-icon">👥</span>

              <div>
                <small>Admin Invitations</small>
                <strong>
                  {
                    adminInvitations.filter(
                      (invite) => invite.status === "pending"
                    ).length
                  }
                </strong>
              </div>
            </div>

          </div>


          <div className="admin-dashboard-grid">

            <div className="admin-panel-card">

              <div className="admin-card-heading">

                <div>
                  <span>CONTENT</span>
                  <h3>Opportunity Management</h3>
                </div>

                <button
                  onClick={() => setAdminPage("opportunities")}
                >
                  View All →
                </button>

              </div>

              <p>
                Review submitted opportunities and manage
                published content.
              </p>

            </div>


            <div className="admin-panel-card">

              <div className="admin-card-heading">

                <div>
                  <span>TEAM</span>
                  <h3>Team & Access</h3>
                </div>

                <button
                  onClick={() => setAdminPage("team")}
                >
                  Manage →
                </button>

              </div>

              <p>
                Control Admin and Editor access to Awasar Nepal.
              </p>

            </div>

          </div>

        </div>

      )}


      {/* Opportunities */}
      {adminPage === "opportunities" && (

        <div className="admin-section-page">

          <div className="admin-section-title">

            <div>
              <span>CONTENT MANAGEMENT</span>

              <h2>Opportunity Management</h2>

              <p>
                Review and manage opportunities submitted to
                Awasar Nepal.
              </p>
              <div className="admin-opportunity-tabs">

  <button
    className={
      opportunityFilter === "pending"
        ? "active"
        : ""
    }
    onClick={() => setOpportunityFilter("pending")}
  >
    🟡 Pending
    <span>
      {
        submittedOpportunities.filter(
          (item) => item.status === "pending"
        ).length
      }
    </span>
  </button>

  <button
    className={
      opportunityFilter === "approved"
        ? "active"
        : ""
    }
    onClick={() => setOpportunityFilter("approved")}
  >
    ✅ Approved
    <span>
      {
        submittedOpportunities.filter(
          (item) => item.status === "approved"
        ).length
      }
    </span>
  </button>

  <button
    className={
      opportunityFilter === "declined"
        ? "active"
        : ""
    }
    onClick={() => setOpportunityFilter("declined")}
  >
    ❌ Declined
    <span>
      {
        submittedOpportunities.filter(
          (item) => item.status === "declined"
        ).length
      }
    </span>
  </button>

</div>

<div className="admin-opportunity-list">

  {submittedOpportunities
    .filter(
      (item) => item.status === opportunityFilter
    )
    .length === 0 ? (

    <div className="admin-empty-opportunities">
      <div>📭</div>
      <h3>
        No {opportunityFilter} opportunities
      </h3>
      <p>
        There are currently no opportunities in this
        section.
      </p>
    </div>

  ) : (

    submittedOpportunities
      .filter(
        (item) => item.status === opportunityFilter
      )
      .map((item) => (

        <div
          className="admin-opportunity-card"
          key={item.id}
        >

          <div className="admin-opportunity-icon">
            {item.icon || "📌"}
          </div>

          <div className="admin-opportunity-info">

            <div className="admin-opportunity-top">

              <span className="admin-opportunity-category">
                {item.category || item.type || "OPPORTUNITY"}
              </span>

              <span
                className={
                  "admin-status-badge " +
                  opportunityFilter
                }
              >
                {opportunityFilter.toUpperCase()}
              </span>

            </div>

            <h3>
              {item.title}
            </h3>

            <p>
              {item.organization ||
                "Organization not specified"}
            </p>

            <div className="admin-opportunity-meta">

              <span>
                📍 {item.location || "Nepal"}
              </span>

              <span>
                📅 {item.deadline || "No deadline"}
              </span>

            </div>

          </div>

          <div className="admin-opportunity-actions">

            <button
              className="admin-view-btn"
              onClick={() => {
                setSelectedOpportunity(item);
              }}
            >
              View
            </button>

            {opportunityFilter === "pending" && (
              <>
                <button
                  className="admin-approve-btn"
                  onClick={() => approveOpportunity(item.id)}
                >
                  ✓ Approve
                </button>

                <button
                  className="admin-decline-btn"
                  onClick={() => declineOpportunity(item.id)}
                >
                  Decline
                </button>
              </>
            )}

          </div>

        </div>

      ))

  )}

</div>
            </div>

            <button
              className="admin-primary-action"
              onClick={() => setAdminPage("dashboard")}
            >
              ← Dashboard
            </button>

          </div>


    

      </div>

      )}


      {/* Team */}
      {adminPage === "team" && (

        <div className="admin-section-page">

          <div className="admin-section-title">

            <div>
              <span>TEAM & ACCESS</span>

              <h2>Admin Management</h2>

              <p>
                Manage administrators and their permissions.
              </p>
            </div>

            <button
              className="admin-primary-action"
              onClick={() => setShowInviteAdmin(true)}
            >
              + Invite Admin
            </button>

          </div>


          <div className="admin-role-grid">

            <div className="admin-role-card owner-role">
              <span>👑</span>

              <h3>Owner</h3>

              <p>
                Full access to the entire Awasar Nepal
                administration system.
              </p>

              <strong>FULL ACCESS</strong>
            </div>


            <div className="admin-role-card">
              <span>🛡️</span>

              <h3>Admin</h3>

              <p>
                Full management of opportunities and
                submissions.
              </p>

              <strong>FULL MANAGEMENT</strong>
            </div>


            <div className="admin-role-card">
              <span>✏️</span>

              <h3>Editor</h3>

              <p>
                Create and edit opportunity content without
                access to team security settings.
              </p>

              <strong>CONTENT MANAGEMENT</strong>
            </div>

          </div>


          <div className="admin-team-panel">

            <div className="admin-team-heading">

              <div>
                <span>ACCESS CONTROL</span>
                <h3>Current Team</h3>
              </div>

            </div>

            <div className="admin-member-card">

              <div className="admin-member-avatar">
                👑
              </div>

              <div className="admin-member-info">
                <strong>Website Owner</strong>
                <span>Owner · Full Access</span>
              </div>

              <span className="admin-role-badge owner-badge">
                OWNER
              </span>

            </div>

          </div>

        </div>

      )}


      {/* Invitations */}
      {adminPage === "invitations" && (

        <div className="admin-section-page">

          <div className="admin-section-title">

            <div>
              <span>TEAM & ACCESS</span>

              <h2>Admin Invitations</h2>

              <p>
                Invite trusted people to help manage Awasar Nepal.
              </p>
            </div>

            <button
              className="admin-primary-action"
              onClick={() => setShowInviteAdmin(true)}
            >
              + Invite Admin
            </button>

          </div>


          <div className="admin-invitation-list-page">

  <div className="admin-invitation-summary">
    <div>
      <span className="invitation-summary-icon">📩</span>
      <div>
        <small>Pending Invitations</small>
        <strong>
          {
            adminInvitations.filter(
              (invite) => invite.status === "pending"
            ).length
          }
        </strong>
      </div>
    </div>

    <div>
      <span className="invitation-summary-icon">✅</span>
      <div>
        <small>Accepted</small>
        <strong>
          {
            adminInvitations.filter(
              (invite) => invite.status === "accepted"
            ).length
          }
        </strong>
      </div>
    </div>

    <div>
      <span className="invitation-summary-icon">❌</span>
      <div>
        <small>Cancelled</small>
        <strong>
          {
            adminInvitations.filter(
              (invite) => invite.status === "cancelled"
            ).length
          }
        </strong>
      </div>
    </div>
  </div>

  <div className="admin-invitation-table-card">

    <div className="admin-invitation-table-heading">
      <div>
        <span>INVITATION MANAGEMENT</span>
        <h3>All Invitations</h3>
      </div>
    </div>

    {adminInvitations.length === 0 ? (

      <div className="admin-empty-opportunities">
        <div>📭</div>
        <h3>No invitations yet</h3>
        <p>
          Create an invitation to add someone to your
          Awasar Nepal administration team.
        </p>
      </div>

    ) : (

      <div className="admin-invitation-list">

        {adminInvitations.map((invite) => (

          <div
            className="admin-invitation-row"
            key={invite.id}
          >

            <div className="admin-invitation-avatar">
              {invite.role === "admin" ? "🛡️" : "✏️"}
            </div>

            <div className="admin-invitation-details">

              <strong>{invite.email}</strong>

              <span>
                {invite.role === "admin"
                  ? "Admin · Full Management"
                  : "Editor · Content Management"}
              </span>

              <small>
                Created{" "}
                {invite.created_at
                  ? new Date(
                      invite.created_at
                    ).toLocaleDateString()
                  : "Recently"}
              </small>

            </div>

            <span
              className={
                "admin-invitation-status " +
                invite.status
              }
            >
              {invite.status}
            </span>

            {invite.status === "pending" && (

              <button
                className="admin-cancel-invitation-btn"
                onClick={async () => {

                  const confirmed = window.confirm(
                    "Cancel this invitation?"
                  );

                  if (!confirmed) return;

                  const { error } = await supabase
                    .from("admin_invites")
                    .update({
                      status: "cancelled",
                    })
                    .eq("id", invite.id);

                  if (error) {
                    console.error(
                      "Cancel invitation error:",
                      error
                    );

                    alert(
                      `Could not cancel invitation:\n${error.message}`
                    );

                    return;
                  }

                  setAdminInvitations((prev) =>
                    prev.map((item) =>
                      item.id === invite.id
                        ? {
                            ...item,
                            status: "cancelled",
                          }
                        : item
                    )
                  );

                }}
              >
                Cancel
              </button>

            )}

          </div>

        ))}

      </div>

    )}

  </div>

</div>

        </div>

      )}


{/* Reports */}
{adminPage === "reports" && (

  <div className="admin-section-page">

    <div className="admin-section-title">

      <div>
        <span>USER REPORTS</span>

        <h2>Reports Management</h2>

        <p>
          Review and manage problems reported by Awasar Nepal users.
        </p>
      </div>

    </div>
      <div className="admin-settings-card">

        <div>
          <strong>🐛 Total Reports</strong>

          <p>
            {loadingProblemReports
              ? "Loading reports..."
              : `${problemReports.length} report${
                  problemReports.length === 1 ? "" : "s"
                } received`}
          </p>
        </div>

        <span className="settings-status">
          {loadingProblemReports ? "Loading" : "Ready"}
        </span>

      </div>
        <div className="admin-reports-list">

          {loadingProblemReports ? (
            <p>Loading reports...</p>
          ) : problemReports.length === 0 ? (
            <p>No reports found.</p>
          ) : (
            problemReports.map((report) => (
              <button
                key={report.id}
                type="button"
                className="admin-report-card"
                onClick={() => setSelectedProblemReport(report)}
              >
                <div className="admin-report-main">
                  <div className="admin-report-heading">
                    <div className="admin-report-type">
                      <span className="admin-report-icon">🐛</span>
                      <strong>
                        {report.problem_type || "Problem Report"}
                      </strong>
                    </div>

                    <span className="settings-status">
                      {report.status || "New"}
                    </span>
                  </div>

                  <div className="admin-report-meta">
                    <span>
                      👤 {report.reporter_name || "Unknown User"}
                    </span>

                    <span>
                      ✉️ {report.reporter_email || "No email"}
                    </span>
                  </div>

                  <p className="admin-report-description">
                    {report.description || "No description provided."}
                  </p>

                  <div className="admin-report-footer">
                    <span>
                      🕒{" "}
                      {report.created_at
                        ? new Date(report.created_at).toLocaleString()
                        : "Unknown date"}
                    </span>

                    <span className="admin-report-priority">
                      Priority: {report.priority || "Normal"}
                    </span>

                    <span className="admin-report-view">
                      View Report ›
                    </span>
                  </div>
                </div>
              </button>
            ))
          )}

        </div>

  </div>

)}

      {/* Settings */}
      {adminPage === "settings" && (

        <div className="admin-section-page">

          <div className="admin-section-title">

            <div>
              <span>SYSTEM</span>

              <h2>Admin Settings</h2>

              <p>
                Manage administration preferences and security.
              </p>
            </div>

          </div>


          <div className="admin-settings-card">

            <div>
              <strong>🔐 Security</strong>

              <p>
                Admin access is protected by Supabase
                authentication and role-based permissions.
              </p>
            </div>

            <span className="settings-status">
              Protected
            </span>

          </div>


          <div className="admin-settings-card">

            <div>
              <strong>🇳🇵 Awasar Nepal</strong>

              <p>
                Administration system for the Awasar Nepal
                opportunity platform.
              </p>
            </div>

            <span className="settings-status">
              Active
            </span>

          </div>

        </div>

      )}

    </section>

  </main>

      ) : currentPage === "opportunities" ? (
        <main className="explore-page">
          <section className="explore-hero">
            <button
              className="explore-back-btn"
              onClick={() => {
                setCurrentPage("home");
                window.scrollTo(0, 0);
              }}
            >
              {t("exploreBackHome")}
            </button>

            <span className="eyebrow">{t("exploreBadge")}</span>

            <h1>
              {t("exploreTitleMain")}
              <span>{t("exploreTitleAccent")}</span>
            </h1>

            <p>{t("exploreDescription")}</p>

            <div className="explore-search-box">
              <span>🔍</span>

              <input
                type="text"
                placeholder={t("exploreSearchPlaceholder")}
                value={exploreSearch}
                onChange={(e) => setExploreSearch(e.target.value)}
              />
            </div>
          </section>

          <section className="explore-content">
            <div className="explore-heading">
              <div>
                <span className="eyebrow">{t("exploreDiscover")}</span>

                <h2>{t("exploreOpportunitiesForYou")}</h2>

                <p>{exploreFilteredOpportunities.length} {t("exploreOpportunitiesFound")}</p>
              </div>
            </div>

            <div className="explore-filters">
              <select
                value={exploreCategory}
                onChange={(e) => setExploreCategory(e.target.value)}
              >
                <option value="">{t("exploreAllCategories")}</option>

                <option value="SCHOLARSHIP">🎓 {t("scholarships")}</option>

                <option value="JOB">💼 {t("jobs")}</option>

                <option value="INTERNSHIP">💻 {t("internships")}</option>

                <option value="TRAINING">📚 {t("training")}</option>

                <option value="COMPETITION">🏆 {t("competitions")}</option>

                <option value="BUSINESS">🚀 {t("business")}</option>
              </select>

              <select
                value={exploreLocation}
                onChange={(e) => setExploreLocation(e.target.value)}
              >
                <option value="">📍 {t("exploreAllLocations")}</option>

                <option value="Nepal">🇳🇵 {t("exploreNepal")}</option>

                <option value="Kathmandu">📍 {t("exploreKathmandu")}</option>

                <option value="Lalitpur">📍 {t("exploreLalitpur")}</option>

                <option value="International">🌍 {t("exploreInternational")}</option>

                <option value="Online">🌐 {t("exploreOnline")}</option>
              </select>

              {(exploreSearch || exploreCategory || exploreLocation) && (
                <button
                  className="explore-clear-btn"
                  onClick={() => {
                    setExploreSearch("");
                    setExploreCategory("");
                    setExploreLocation("");
                  }}
                >
                  {t("exploreClearFilters")} ✕
                </button>
              )}
            </div>

            {exploreFilteredOpportunities.length === 0 ? (
              <div className="explore-empty">
                <div>🔎</div>

                <h3>{t("exploreNoOpportunities")}</h3>

                <p>{t("exploreTryAnotherSearch")}</p>
              </div>
            ) : (
              <div className="explore-grid">
                {exploreFilteredOpportunities.map((item) => (
                  <article className="explore-card" key={item.id || item.title}>
                    <div className="explore-card-top">
                      <div className="explore-card-icon">
                        {item.icon || "📌"}
                      </div>

                      <span className="explore-match">
                        {item.match || "New"}
                      </span>
                    </div>

                    <span className="explore-type">{item.type}</span>

                    <h3>{item.title}</h3>

                    <p className="explore-organization">
                      🏢 {item.organization || t("exploreAwasarPartner")}
                    </p>

                    <div className="explore-card-info">
                      <span>📍 {item.location}</span>

                      <span
                        className={`deadline ${
                          getDeadlineStatus(item.deadline).status
                        }`}
                      >
                        ⏰ {getDeadlineStatus(item.deadline).text}
                      </span>
                    </div>

                    <p className="explore-description">{item.description}</p>

                    <div className="explore-card-footer">
                      <button
                        className={`save ${
                          savedOpportunities.includes(item.title) ? "saved" : ""
                        }`}
                        onClick={() => toggleSave(item.title)}
                      >
                        {savedOpportunities.includes(item.title) ? "♥" : "♡"}
                      </button>

                      <button
                        className="explore-view-btn"
                        onClick={() => {
                          setSelectedOpportunity(getCompleteOpportunity(item));
                        }}
                      >
                        View Opportunity →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      ) : (
  <main className="about-page">

    {siteLanguage === "english" ? (
      <>
        {/* ================= ENGLISH ABOUT PAGE ================= */}

        <section className="about-hero">
          <span className="about-badge">
            🇳🇵 Built for Nepal · Made for everyone
          </span>

          <h1>
            Discover opportunities.
            <br />
            Build your future.
          </h1>

          <p>
            Awasar Nepal helps students, graduates, job seekers and young
            professionals discover scholarships, jobs, internships, training,
            competitions and other opportunities in one place.
          </p>
        </section>


        {/* ABOUT AWASAR NEPAL */}

        <section className="about-section">
          <div className="about-content">

            <div>
              <span className="section-label">
                ABOUT AWASAR NEPAL
              </span>

              <h2>
                Opportunities should be easier to find.
              </h2>

              <p>
                Finding the right opportunity can be difficult when
                information is scattered across different websites,
                social media pages and organizations.
              </p>

              <p>
                Awasar Nepal is built to make that process simpler.
                We bring different types of opportunities together so
                users can spend less time searching and more time
                building their future.
              </p>

              <p>
                Our goal is to create a simple and useful platform where
                people in Nepal can discover opportunities that match
                their interests, education and goals.
              </p>
            </div>


            {/* WHO IS IT FOR */}

            <div className="about-highlight">

              <div className="highlight-card">
                <span>🎓</span>

                <h3>For Students</h3>

                <p>
                  Find scholarships, competitions, internships and
                  learning opportunities.
                </p>
              </div>


              <div className="highlight-card">
                <span>💼</span>

                <h3>For Job Seekers</h3>

                <p>
                  Discover jobs and career opportunities that match
                  your goals.
                </p>
              </div>


              <div className="highlight-card">
                <span>🚀</span>

                <h3>For Young People</h3>

                <p>
                  Explore training, startup programs and other
                  opportunities for growth.
                </p>
              </div>

            </div>
          </div>
        </section>


        {/* OUR MISSION */}

        <section className="about-section about-mission">

          <span className="section-label">
            OUR MISSION
          </span>

          <h2>
            Make opportunities easier to discover.
          </h2>

          <p>
            Our mission is simple: make useful opportunities more
            accessible to people across Nepal.
          </p>


          <div className="mission-grid">

            <div className="mission-card">
              <span>🔎</span>

              <h3>Easy to Discover</h3>

              <p>
                Search and explore opportunities without checking
                many different platforms.
              </p>
            </div>


            <div className="mission-card">
              <span>🎯</span>

              <h3>Better Matching</h3>

              <p>
                Find opportunities based on your interests,
                education and goals.
              </p>
            </div>


            <div className="mission-card">
              <span>🇳🇵</span>

              <h3>Made for Nepal</h3>

              <p>
                A platform designed with the needs of Nepali
                students and opportunity seekers in mind.
              </p>
            </div>

          </div>
        </section>


        {/* FOUNDER */}

        <section className="about-founder">

          <div className="founder-card">

            <div className="founder-icon">
              <img
                src={founderPhoto}
                alt="Yogesh Gautam"
              />
            </div>

            <div>

              <span className="section-label">
                FOUNDER & CREATOR
              </span>

              <h2>
                Yogesh Gautam
              </h2>

              <p>
                Awasar Nepal was created with the vision of making
                opportunities easier to discover for people in Nepal.
              </p>

              <p>
                The platform aims to bring useful opportunities
                together and make them easier to find, explore
                and access.
              </p>

            </div>

          </div>

        </section>


        {/* ENGLISH CTA */}

        <section className="about-cta">

          <h2>
            Your next opportunity could be one search away.
          </h2>

          <p>
            Explore opportunities and find something that matches
            your goals.
          </p>

          <button
            className="primary-btn"
            onClick={() => setCurrentPage("opportunities")}
          >
            Explore Opportunities →
          </button>

        </section>

      </>

    ) : (

      <>
        {/* ================= NEPALI ABOUT PAGE ================= */}

        <section className="about-hero">

          <span className="about-badge">
            🇳🇵 नेपालका लागि निर्मित · सबैका लागि अवसर
          </span>

          <h1>
            अवसरहरू खोज्नुहोस्।
            <br />
            आफ्नो भविष्य निर्माण गर्नुहोस्।
          </h1>

          <p>
            Awasar Nepal ले विद्यार्थी, स्नातक, रोजगारी खोज्ने तथा
            युवाहरूलाई छात्रवृत्ति, रोजगारी, इन्टर्नशिप, तालिम,
            प्रतियोगिता तथा अन्य अवसरहरू एउटै ठाउँमा खोज्न मद्दत गर्छ।
          </p>

        </section>


        {/* ABOUT AWASAR NEPAL */}

        <section className="about-section">

          <div className="about-content">

            <div>

              <span className="section-label">
                अवसर नेपालबारे
              </span>

              <h2>
                अवसरहरू खोज्न अझ सजिलो हुनुपर्छ।
              </h2>

              <p>
                विभिन्न वेबसाइट, सामाजिक सञ्जाल तथा संस्थाहरूमा
                जानकारी छरिएर हुँदा आफूलाई उपयुक्त अवसर खोज्न
                गाह्रो हुन सक्छ।
              </p>

              <p>
                Awasar Nepal यही प्रक्रियालाई सरल बनाउन बनाइएको हो।
                विभिन्न प्रकारका अवसरहरूलाई एउटै ठाउँमा ल्याएर
                प्रयोगकर्ताले खोजीमा कम समय र आफ्नो भविष्य
                निर्माणमा बढी समय दिन सकून् भन्ने हाम्रो उद्देश्य हो।
              </p>

              <p>
                तपाईंको रुचि, शिक्षा तथा लक्ष्यसँग मिल्ने अवसरहरू
                सजिलै खोज्न र अन्वेषण गर्न सकिने सरल तथा उपयोगी
                प्लेटफर्म बनाउनु हाम्रो लक्ष्य हो।
              </p>

            </div>


            {/* WHO IS IT FOR */}

            <div className="about-highlight">

              <div className="highlight-card">

                <span>🎓</span>

                <h3>
                  विद्यार्थीहरूका लागि
                </h3>

                <p>
                  छात्रवृत्ति, प्रतियोगिता, इन्टर्नशिप तथा
                  सिकाइका अवसरहरू खोज्नुहोस्।
                </p>

              </div>


              <div className="highlight-card">

                <span>💼</span>

                <h3>
                  रोजगारी खोज्नेहरूका लागि
                </h3>

                <p>
                  तपाईंको लक्ष्यसँग मिल्ने रोजगारी तथा
                  करियरका अवसरहरू खोज्नुहोस्।
                </p>

              </div>


              <div className="highlight-card">

                <span>🚀</span>

                <h3>
                  युवाहरूका लागि
                </h3>

                <p>
                  तालिम, स्टार्टअप कार्यक्रम तथा विकासका
                  अन्य अवसरहरू खोज्नुहोस्।
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* OUR MISSION */}

        <section className="about-section about-mission">

          <span className="section-label">
            हाम्रो उद्देश्य
          </span>

          <h2>
            अवसरहरू भेट्टाउन अझ सजिलो बनाउनु।
          </h2>

          <p>
            हाम्रो उद्देश्य सरल छ: नेपालभरिका मानिसहरूका लागि
            उपयोगी अवसरहरू अझ सजिलै पहुँचयोग्य बनाउनु।
          </p>


          <div className="mission-grid">

            <div className="mission-card">

              <span>🔎</span>

              <h3>
                सजिलै खोज्न सकिने
              </h3>

              <p>
                धेरै फरक प्लेटफर्महरू जाँच नगरी अवसरहरू
                खोज्नुहोस् र अन्वेषण गर्नुहोस्।
              </p>

            </div>


            <div className="mission-card">

              <span>🎯</span>

              <h3>
                सही अवसरसँग राम्रो मिलान
              </h3>

              <p>
                तपाईंको रुचि, शिक्षा तथा लक्ष्यका आधारमा
                अवसरहरू खोज्नुहोस्।
              </p>

            </div>


            <div className="mission-card">

              <span>🇳🇵</span>

              <h3>
                नेपालका लागि निर्मित
              </h3>

              <p>
                नेपाली विद्यार्थी तथा अवसर खोज्नेहरूको
                आवश्यकतालाई ध्यानमा राखेर बनाइएको प्लेटफर्म।
              </p>

            </div>

          </div>

        </section>


        {/* FOUNDER */}

        <section className="about-founder">

          <div className="founder-card">

            <div className="founder-icon">

              <img
                src={founderPhoto}
                alt="योगेश गौतम"
              />

            </div>

            <div>

              <span className="section-label">
                संस्थापक तथा निर्माता
              </span>

              <h2>
                योगेश गौतम
              </h2>

              <p>
                नेपालका मानिसहरूले विभिन्न अवसरहरू सजिलै खोज्न
                र भेट्टाउन सकून् भन्ने दृष्टिकोणका साथ
                Awasar Nepal निर्माण गरिएको हो।
              </p>

              <p>
                उपयोगी अवसरहरूलाई एउटै ठाउँमा ल्याएर तिनीहरूलाई
                खोज्न, बुझ्न र पहुँच गर्न अझ सजिलो बनाउनु
                यस प्लेटफर्मको मुख्य उद्देश्य हो।
              </p>

            </div>

          </div>

        </section>


        {/* NEPALI CTA */}

        <section className="about-cta">

          <h2>
            तपाईंको अर्को अवसर केवल एक खोजी टाढा हुन सक्छ।
          </h2>

          <p>
            अवसरहरू हेर्नुहोस् र तपाईंको लक्ष्यसँग मिल्ने
            अवसर खोज्नुहोस्।
          </p>

          <button
            className="primary-btn"
            onClick={() => setCurrentPage("opportunities")}
          >
            अवसरहरू हेर्नुहोस् →
          </button>

        </section>

      </>
    )}

  </main>
)}

      {selectedOpportunity && (
        <div className="opportunity-overlay">
          <div className="opportunity-modal">
            <button
              className="login-close"
              onClick={() => setSelectedOpportunity(null)}
            >
              ×
            </button>

            <div className="detail-header">
              <div className="detail-icon">{selectedOpportunity.icon}</div>

              <div>
                <span className="opportunity-type">
                  {selectedOpportunity.type}
                </span>

                <h2>{selectedOpportunity.title}</h2>

                <p className="detail-organization">
                  🏢 {selectedOpportunity.organization}
                </p>
              </div>
            </div>

            <div className="detail-info-grid">
              <div className="detail-info-card">
                <span>📍</span>
                <div>
                  <small>{t("location")}</small>
                  <strong>{selectedOpportunity.location}</strong>
                </div>
              </div>

              <div className="detail-info-card">
                <span>📅</span>
                <div>
                  <small>{t("deadline")}</small>
                  <strong>{selectedOpportunity.deadline}</strong>
                </div>
              </div>

              <div className="detail-info-card">
                <span>🎓</span>
                <div>
                  <small>{t("education")}</small>
                  <strong>{selectedOpportunity.education}</strong>
                </div>
              </div>

              <div className="detail-info-card">
                <span>💰</span>
                <div>
                  <small>{t("fundingSalary")}</small>
                  <strong>{selectedOpportunity.funding}</strong>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3>{t("aboutThisOpportunity")}</h3>

              <p className="detail-description">
                {selectedOpportunity.description}
              </p>
            </div>

            <div className="detail-section">
              <h3>{t("whoCanApply")}</h3>

              <ul className="requirements">
                {(Array.isArray(selectedOpportunity.eligibility)
                  ? selectedOpportunity.eligibility
                  : [selectedOpportunity.eligibility]
                ).map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="detail-section">
              <h3>{t("requirements")}</h3>

              <ul className="requirements">
                {(Array.isArray(selectedOpportunity.requirements)
                  ? selectedOpportunity.requirements
                  : selectedOpportunity.requirements
                    ? [selectedOpportunity.requirements]
                    : [
                        "Please follow the requirements provided by the organization.",
                      ]
                ).map((item, index) => (
                  <li key={index}>📄 {item}</li>
                ))}
              </ul>
            </div>

            <div className="detail-actions">
              <button
                className={`detail-save-btn ${
                  savedOpportunities.includes(selectedOpportunity.title)
                    ? "saved"
                    : ""
                }`}
                onClick={() => toggleSave(selectedOpportunity.title)}
              >
                {savedOpportunities.includes(selectedOpportunity.title)
                  ? "♥ Saved"
                  : "♡ Save Opportunity"}
              </button>

              <button
                className="apply-btn"
                onClick={async () => {
                  const {
                    data: { user },
                    error,
                  } = await supabase.auth.getUser();

                  if (error || !user) {
                    alert("Please log in before applying.");
                    setShowLogin(true);
                    return;
                  }

                  setApplicationError("");
                  setApplicationForm({
                    applicant_name: user.user_metadata?.name || loggedInUser || "",
                    applicant_email: user.email || loggedInEmail || "",
                    applicant_phone: user.user_metadata?.phone || "",
                    education_level: "",
                    institution: "",
                    cover_letter: "",
                    privacy_consent: false,
                  });

                  setShowApplication(true);
                }}
              >
                Apply Now →
              </button>
            </div>
          </div>
        </div>
      )}
      {showApplication && selectedOpportunity && (
        <div className="login-overlay application-overlay">
          <div className="login-modal application-modal">
            <button
              type="button"
              className="login-close"
              onClick={() => {
                setShowApplication(false);
                setApplicationError("");
              }}
              aria-label="Close application form"
            >
              ×
            </button>

            <div className="login-logo">📩</div>
            <h2>Apply for Opportunity</h2>
            <p className="application-intro">
              Complete the form below to submit your application.
            </p>

            <div className="application-opportunity-info">
              <strong>{selectedOpportunity.title}</strong>
              <span>{selectedOpportunity.organization || "Awasar Nepal Opportunity"}</span>
            </div>

            <form onSubmit={handleSubmitApplication}>
              <label htmlFor="application-name">Full Name *</label>
              <input
                id="application-name"
                type="text"
                autoComplete="name"
                required
                maxLength={120}
                value={applicationForm.applicant_name}
                onChange={(e) =>
                  setApplicationForm((prev) => ({
                    ...prev,
                    applicant_name: e.target.value,
                  }))
                }
                placeholder="Enter your full name"
              />

              <label htmlFor="application-email">Email Address *</label>
              <input
                id="application-email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={applicationForm.applicant_email}
                onChange={(e) =>
                  setApplicationForm((prev) => ({
                    ...prev,
                    applicant_email: e.target.value,
                  }))
                }
                placeholder="Enter your email address"
              />

              <label htmlFor="application-phone">Phone Number *</label>
              <input
                id="application-phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={20}
                value={applicationForm.applicant_phone}
                onChange={(e) =>
                  setApplicationForm((prev) => ({
                    ...prev,
                    applicant_phone: e.target.value,
                  }))
                }
                placeholder="Enter your phone number"
              />

              <label htmlFor="application-education">Education Level *</label>
              <select
                id="application-education"
                required
                value={applicationForm.education_level}
                onChange={(e) =>
                  setApplicationForm((prev) => ({
                    ...prev,
                    education_level: e.target.value,
                  }))
                }
              >
                <option value="">Select education level</option>
                <option value="SEE">SEE</option>
                <option value="+2 / Higher Secondary">+2 / Higher Secondary</option>
                <option value="Bachelor's">Bachelor's</option>
                <option value="Master's">Master's</option>
                <option value="MPhil / PhD">MPhil / PhD</option>
                <option value="Other">Other</option>
              </select>

              <label htmlFor="application-institution">
                Current Institution <span>(Optional)</span>
              </label>
              <input
                id="application-institution"
                type="text"
                maxLength={180}
                value={applicationForm.institution}
                onChange={(e) =>
                  setApplicationForm((prev) => ({
                    ...prev,
                    institution: e.target.value,
                  }))
                }
                placeholder="School, college, or university"
              />

              <label htmlFor="application-cover-letter">
                Why are you interested in this opportunity? *
              </label>
              <textarea
                id="application-cover-letter"
                required
                minLength={10}
                maxLength={5000}
                rows={5}
                value={applicationForm.cover_letter}
                onChange={(e) =>
                  setApplicationForm((prev) => ({
                    ...prev,
                    cover_letter: e.target.value,
                  }))
                }
                placeholder="Tell the organization why you are interested..."
              />

              <label className="application-consent">
                <input
                  type="checkbox"
                  required
                  checked={applicationForm.privacy_consent}
                  onChange={(e) =>
                    setApplicationForm((prev) => ({
                      ...prev,
                      privacy_consent: e.target.checked,
                    }))
                  }
                />
                <span>
                  I confirm that the information provided is accurate and
                  agree that Awasar Nepal may share this application with the
                  organization responsible for this opportunity.
                </span>
              </label>

              {applicationError && (
                <p className="application-error" role="alert">
                  {applicationError}
                </p>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={applicationSubmitting}
              >
                {applicationSubmitting ? "Submitting..." : "Submit Application →"}
              </button>

              <p className="application-required-note">
                * Required fields. No CV or resume upload is required.
              </p>
            </form>
          </div>
        </div>
      )}

      {showSubmitOpportunity && (
        <div className="login-overlay">
          <div className="submit-opportunity-modal">
            <button
              className="login-close"
              onClick={() => setShowSubmitOpportunity(false)}
            >
              ×
            </button>

            <div className="submit-header">
              <div className="login-logo">➕</div>

              <h2>{t("submitOpportunityTitle")}</h2>

              <p>
                Share a genuine opportunity with the Awasar Nepal community.
                Every submission is reviewed before publishing.
              </p>
            </div>

            <form
              className="submit-opportunity-form"
              onSubmit={handleSubmitOpportunity}
            >
              <label>{t("opportunityTitleLabel")}</label>

              <input
                type="text"
                placeholder={t("opportunityTitlePlaceholder")}
                value={submitForm.title}
                onChange={(e) =>
                  setSubmitForm({
                    ...submitForm,
                    title: e.target.value,
                  })
                }
              />

              <label>{t("organizationNameLabel")}</label>

              <input
                type="text"
                placeholder={t("organizationNamePlaceholder")}
                value={submitForm.organization}
                onChange={(e) =>
                  setSubmitForm({
                    ...submitForm,
                    organization: e.target.value,
                  })
                }
              />

              <label>{t("category")}</label>

              <select
                value={submitForm.category}
                onChange={(e) =>
                  setSubmitForm({
                    ...submitForm,
                    category: e.target.value,
                  })
                }
              >
                <option value="">{t("selectCategory")}</option>
                <option value="SCHOLARSHIP">{t("scholarships")}</option>
                <option value="JOB">{t("jobs")}</option>
                <option value="INTERNSHIP">{t("internships")}</option>
                <option value="TRAINING">{t("training")}</option>
                <option value="COMPETITION">{t("competitions")}</option>
                <option value="BUSINESS">{t("business")}</option>
              </select>

              <label>{t("location")}</label>

              <input
                type="text"
                placeholder={t("locationPlaceholder")}
                value={submitForm.location}
                onChange={(e) =>
                  setSubmitForm({
                    ...submitForm,
                    location: e.target.value,
                  })
                }
              />

              <label>{t("applicationDeadline")}</label>

              <input
                type="date"
                value={submitForm.deadline}
                onChange={(e) =>
                  setSubmitForm({
                    ...submitForm,
                    deadline: e.target.value,
                  })
                }
              />

              <label>{t("opportunityDescriptionLabel")}</label>

              <textarea
                placeholder={t("opportunityDescriptionPlaceholder")}
                rows="5"
                value={submitForm.description}
                onChange={(e) =>
                  setSubmitForm({
                    ...submitForm,
                    description: e.target.value,
                  })
                }
              />

              <label>{t("officialApplicationLink")}</label>

              <input
                type="url"
                placeholder="https://example.com/apply"
                value={submitForm.applyLink}
                onChange={(e) =>
                  setSubmitForm({
                    ...submitForm,
                    applyLink: e.target.value,
                  })
                }
              />

              <button type="submit" className="submit-opportunity-submit">
                Submit for Review →
              </button>
            </form>
          </div>
        </div>
      )}
      {showAdminPanel && (
        <div className="login-overlay">
          <div className="admin-modal">
            <button
              className="login-close"
              onClick={() => setShowAdminPanel(false)}
            >
              ×
            </button>

            <div className="admin-header">
              <div className="login-logo">👑</div>

              <h2>Admin Panel</h2>

              <p>Review submitted opportunities before publishing them.</p>
            </div>
            <div className="admin-tabs">
              <button
                className={adminFilter === "pending" ? "active" : ""}
                onClick={() => setAdminFilter("pending")}
              >
                🟡 Pending
              </button>

              <button
                className={adminFilter === "approved" ? "active" : ""}
                onClick={() => setAdminFilter("approved")}
              >
                ✅ Approved
              </button>

              <button
                className={adminFilter === "declined" ? "active" : ""}
                onClick={() => setAdminFilter("declined")}
              >
                ❌ Declined
              </button>
            </div>

            <div className="admin-management">
  <div className="admin-management-header">
    <div>
      <span className="admin-section-label">TEAM & ACCESS</span>
      <h3>👥 Admin Management</h3>
      <p>
        Manage who can access the Awasar Nepal admin panel.
      </p>
    </div>

    <button
      className="invite-admin-btn"
      onClick={() => setShowInviteAdmin(true)}
    >
      ➕ Invite Admin
    </button>
  </div>

  <div className="current-admins">
    <h4>Current Admins</h4>

    <div className="admin-member-card">
      <div className="admin-member-avatar">👑</div>

      <div className="admin-member-info">
        <strong>Website Owner</strong>
        <span>Owner · Full Access</span>
      </div>

      <span className="admin-role-badge owner-badge">
        OWNER
      </span>
    </div>
  </div>

  <div className="pending-admin-invitations">
    <div className="pending-invite-heading">
      <h4>Pending Invitations</h4>

      <span>
        {adminInvitations.filter(
          (invite) => invite.status === "pending"
        ).length}
      </span>
    </div>

    {adminInvitations.filter(
      (invite) => invite.status === "pending"
    ).length === 0 ? (
      <div className="no-admin-invitations">
        📭 No pending invitations
      </div>
    ) : (
      <div className="admin-invitation-list">
        {adminInvitations
          .filter((invite) => invite.status === "pending")
          .map((invite) => (
            <div
              className="admin-invitation-card"
              key={invite.id}
            >
              <div>
                <strong>{invite.email}</strong>
                <span>{invite.role}</span>
              </div>

              <button
                className="cancel-invite-btn"
                onClick={() => {
                  const updated = adminInvitations.filter(
                    (item) => item.id !== invite.id
                  );

                  setAdminInvitations(updated);

                  localStorage.setItem(
                    "awasarNepalAdminInvitations",
                    JSON.stringify(updated)
                  );
                }}
              >
                Cancel
              </button>
            </div>
          ))}
      </div>
    )}
  </div>
</div>

            <div className="admin-list">
              {loadingSubmissions && (
                <p className="admin-empty">⏳ Loading submissions...</p>
              )}

              <div className="admin-stats">
                <div className="admin-stat pending-stat">
                  <strong>
                    {
                      submittedOpportunities.filter(
                        (item) => item.status === "pending",
                      ).length
                    }
                  </strong>
                  <span>🟡 Pending</span>
                </div>

                <div className="admin-stat approved-stat">
                  <strong>
                    {
                      submittedOpportunities.filter(
                        (item) => item.status === "approved",
                      ).length
                    }
                  </strong>
                  <span>✅ Approved</span>
                </div>

                <div className="admin-stat declined-stat">
                  <strong>
                    {
                      submittedOpportunities.filter(
                        (item) => item.status === "declined",
                      ).length
                    }
                  </strong>
                  <span>❌ Declined</span>
                </div>
              </div>

              {submittedOpportunities.filter(
                (item) => item.status === adminFilter,
              ).length === 0 ? (
                <p className="admin-empty">
                  🎉 No pending opportunities to review.
                </p>
              ) : (
                submittedOpportunities
                  .filter((item) => item.status === adminFilter)
                  .map((item) => (
                    <div className="admin-opportunity-card" key={item.id}>
                      <div className="admin-opportunity-top">
                        <div>
                          <span className="opportunity-type">
                            {item.category}
                          </span>

                          <h3>{item.title}</h3>

                          <p>🏢 {item.organization}</p>
                        </div>
                      </div>

                      <div className="admin-opportunity-info">
                        <span>📍 {item.location}</span>

                        <span>📅 {item.deadline}</span>
                      </div>

                      <p className="admin-description">{item.description}</p>

                      <div className="admin-actions">
                        <button
                          className="admin-view-btn"
                          onClick={() =>
                            setSelectedOpportunity(
                              getCompleteOpportunity({
                                ...item,
                                type: item.category,
                                icon: "📌",
                                match: "New",
                              }),
                            )
                          }
                        >
                          👀 View
                        </button>

                        {item.status === "pending" && (
                          <>
                            <button
                              className="approve-btn"
                              onClick={() => approveOpportunity(item.id)}
                            >
                              ✅ Approve
                            </button>

                            <button
                              className="decline-btn"
                              onClick={() => declineOpportunity(item.id)}
                            >
                              ❌ Decline
                            </button>
                          </>
                        )}

                        {item.status === "approved" && (
                          <span className="admin-status approved">
                            ✅ Published
                          </span>
                        )}

                        {item.status === "declined" && (
                          <span className="admin-status declined">
                            ❌ Declined
                          </span>
                        )}
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      )}

      {showInviteAdmin && (
        <div className="login-overlay">
          <div className="admin-invite-modal">

            <button
              className="login-close"
              onClick={() => {
                setShowInviteAdmin(false);
                setInviteAdminEmail("");
                setInviteAdminRole("Admin");
              }}
            >
              ×
            </button>

            <div className="admin-invite-icon">
              👥
            </div>

            <h2>Invite New Admin</h2>

            <p className="admin-invite-description">
              Send an invitation to someone you trust to help manage
              Awasar Nepal.
            </p>

            <label>{t("emailAddress")}</label>

            <input
              type="email"
              placeholder="admin@example.com"
              value={inviteAdminEmail}
              onChange={(e) => setInviteAdminEmail(e.target.value)}
            />


<div className="admin-role-info-box">
  <div className="admin-role-info-icon">
    🔐
  </div>

  <div>
    <strong>Secure role-based access</strong>
    <span>
      Admin gets full management access. Editor can manage
      opportunity content but cannot manage team security.
    </span>
  </div>
</div>

            <label>Role</label>

            <select
              value={inviteAdminRole}
              onChange={(e) => setInviteAdminRole(e.target.value)}
            >
              <option value="Admin">
                Admin — Full Management
              </option>

              <option value="Editor">
                Editor — Opportunity Management
              </option>
            </select>

            <button
  className="send-admin-invite-btn"
  onClick={async () => {
    const email = inviteAdminEmail.trim().toLowerCase();

    if (!email) {
      alert("Please enter an email address.");
      return;
    }

    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("You must be logged in.");
        return;
      }

      const { data, error } = await supabase
        .from("admin_invites")
        .insert([
          {
            email: email,
            role: inviteAdminRole.toLowerCase(),
            invited_by: user.id,
            status: "pending",
          },
        ])
        .select()
        .single();

      if (error) {
        console.error("Invitation error:", error);

        alert(
  `Invitation failed:\n${error.message}\nCode: ${error.code || "N/A"}`
);
        return;
      }

      setAdminInvitations((prev) => [data, ...prev]);

      setInviteAdminEmail("");
      setInviteAdminRole("Admin");
      setShowInviteAdmin(false);

      alert("Admin invitation created successfully! 🎉");
    } catch (error) {
      console.error("Unexpected invitation error:", error);
      alert("Something went wrong. Please try again.");
    }
  }}
>
  📩 Create Invitation
</button>

          </div>
        </div>
      )}

      {showAIFinder && (
        <div className="login-overlay">
          <div className="login-modal">
            <button
              className="login-close"
              onClick={() => setShowAIFinder(false)}
            >
              ×
            </button>

            <div className="login-logo">🤖</div>

            <h2>{t("aiFinderTitle")}</h2>

            <p>{t("aiFinderDescription")}</p>

            {/* Education */}
            <label>🎓 {t("educationLevel")}</label>

            <select
              value={aiEducation}
              onChange={(e) => setAiEducation(e.target.value)}
            >
              <option value="">{t("selectYourEducation")}</option>
              <option value="+2">{t("plusTwoHighSchool")}</option>
              <option value="Bachelor">{t("bachelor")}</option>
              <option value="Master">{t("master")}</option>
              <option value="Graduate">{t("graduate")}</option>
            </select>

            {/* Location */}
            <label>📍 {t("preferredLocation")}</label>

            <select
              value={aiLocation}
              onChange={(e) => setAiLocation(e.target.value)}
            >
              <option value="">{t("selectLocation")}</option>
              <option value="Nepal">{t("nepal")}</option>
              <option value="Kathmandu">{t("kathmandu")}</option>
              <option value="Online">{t("online")}</option>
              <option value="Abroad">{t("abroad")}</option>
            </select>

            {/* Category */}
            <label>🎯 {t("opportunityType")}</label>

            <select
              value={aiCategory}
              onChange={(e) => setAiCategory(e.target.value)}
            >
              <option value="">{t("selectOpportunityType")}</option>
              <option value="SCHOLARSHIP">Scholarship</option>
              <option value="JOB">Job</option>
              <option value="INTERNSHIP">Internship</option>
              <option value="TRAINING">Training</option>
              <option value="COMPETITION">Competition</option>
              <option value="BUSINESS">Business</option>
            </select>

            {/* Interest */}
            <label>💻 {t("yourInterest")}</label>

            <textarea
              rows="4"
              placeholder={t("interestPlaceholder")}
              value={aiInterest}
              onChange={(e) => setAiInterest(e.target.value)}
            />

            {/* Goal */}
            <label>🚀 {t("yourGoal")}</label>

            <textarea
              rows="3"
              placeholder={t("goalPlaceholder")}
              value={aiGoal}
              onChange={(e) => setAiGoal(e.target.value)}
            />

            <button
              className="login-submit"
              onClick={() => {
                if (
                  !aiEducation ||
                  !aiLocation ||
                  !aiCategory ||
                  !aiInterest.trim()
                ) {
                  alert(t("completeRequiredFields"));
                  return;
                }

                findMatchingOpportunities(
                  aiInterest,
                  aiEducation,
                  aiLocation,
                  aiCategory,
                  aiGoal,
                );
              }}
            >
              Find My Opportunities →
            </button>
          </div>
        </div>
      )}

      {showDashboard && (
        <div className="login-overlay">
          <div className="dashboard-modal">

            <button
              className="login-close"
              onClick={() => {
                setShowDashboard(false);
                setAccountMenuPage("main");
                setShowUserMenu(true);
              }}
            >
              ×
            </button>

            <div className="dashboard-header">
              <div className="dashboard-avatar">
                {loggedInUser.charAt(0).toUpperCase()}
              </div>

              <div>
                <h2>{loggedInUser}</h2>
                <p>Welcome to Awasar Nepal 👋</p>
              </div>
            </div>

            <div className="profile-info">
              <div className="profile-info-item">
                <span>📧</span>
                <div>
                  <small>Email</small>
                  <strong>{loggedInEmail || "Not available"}</strong>
                </div>
              </div>

              <div className="profile-info-item">
                <span>📱</span>
                <div>
                  <small>Mobile Number</small>
                  <strong>
                    {JSON.parse(localStorage.getItem("awasarNepalUser"))
                      ?.phone || "Not available"}
                  </strong>
                </div>
              </div>

              <button
                className="edit-profile-btn"
                onClick={() => {
                  const savedUser = JSON.parse(
                    localStorage.getItem("awasarNepalUser"),
                  );

                  if (savedUser) {
                    setEditName(savedUser.name || "");
                    setEditEmail(savedUser.email || "");
                    setEditPhone(savedUser.phone || "");
                  }

                  setShowEditProfile(true);
                }}
              >
                ✏️ Edit Profile
              </button>
            </div>

            <div className="dashboard-stats">
              <div className="dashboard-stat">
                <strong>{savedOpportunities.length}</strong>
                <span>{t("savedOpportunities")}</span>
              </div>

              <div className="dashboard-stat">
                <strong>{applications.length}</strong>
                <span>Applications</span>
              </div>
            </div>

            <div className="dashboard-section">
              <h3>❤️ Saved Opportunities</h3>

              {savedOpportunities.length === 0 ? (
                <p className="dashboard-empty">
                  You haven't saved any opportunities yet.
                </p>
              ) : (
                savedOpportunities.map((title) => {
                  const opportunity = allOpportunities.find(
                    (item) => item.title === title,
                  );

                  if (!opportunity) return null;
{/* Latest Awasar Nepal update */}
                  return (

                
                    <div className="saved-item" key={title}>
                      <div>
                        <strong>{opportunity.title}</strong>

                        <small>📍 {opportunity.location}</small>
                      </div>

                      <button
                        className="saved-view-btn"
                        onClick={() => {
                          setShowDashboard(false);

                          setSelectedOpportunity(
                            getCompleteOpportunity(opportunity),
                          );
                        }}
                      >
                        View →
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="dashboard-section">
              <h3>📩 Applied Opportunities</h3>

              {applicationsLoading ? (
                <p className="dashboard-empty">Loading your applications...</p>
              ) : applications.length === 0 ? (
                <p className="dashboard-empty">
                  You haven't applied to any opportunities yet.
                </p>
              ) : (
                applications.map((application) => (
                  <div className="saved-item" key={application.id}>
                    <div>
                      <strong>{application.title}</strong>

                      <small>{application.organization}</small>
                    </div>

                    <span>{application.status}</span>
                  </div>
                ))
              )}
            </div>

            <button
              className="logout-btn"
              onClick={async () => {
                const { error } = await supabase.auth.signOut();

                if (error) {
                  alert("Could not log out: " + error.message);
                  return;
                }

                setLoggedInUser("");
                setLoggedInEmail("");
                setApplications([]);
                setShowDashboard(false);
                setShowApplication(false);

                localStorage.removeItem("awasarNepalLoggedIn");
                localStorage.removeItem("awasarNepalUser");
              }}
            >
              🚪 Log out
            </button>
          </div>
        </div>
      )}

      {showEditProfile && (
        <div className="login-overlay">
          <div className="login-modal">
            <button
              className="login-close"
              onClick={() => setShowEditProfile(false)}
            >
              ×
            </button>

            <div className="login-logo">👤</div>

            <h2>{t("editProfile")}</h2>

            <p>{t("editProfileDescription")}</p>

            <form onSubmit={handleSaveProfile}>
              <label>👤 {t("fullName")}</label>

              <input
                type="text"
                placeholder={t("enterFullName")}
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />

              <label>📧 {t("emailAddress")}</label>

              <input
                type="email"
                placeholder={t("enterYourEmail")}
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
              />

              <label>📱 {t("mobileNumber")}</label>

              <input
                type="tel"
                placeholder="98XXXXXXXX"
                maxLength="10"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
              />

              <button type="submit" className="login-submit">
                {t("saveChanges")} →
              </button>
            </form>
          </div>
        </div>
      )}

      {showEmailPhoneModal && (
  <div className="password-modal-overlay">
    <div className="email-phone-modal">

      <div className="email-phone-modal-header">

        <div className="email-phone-modal-title-row">
          <div className="email-phone-modal-icon">
            📧
          </div>

          <div>
            <h3>{t("emailPhone")}</h3>
            <p>{t("manageContactInfo")}</p>
          </div>
        </div>

        <button
          className="email-phone-modal-close"
          onClick={() => setShowEmailPhoneModal(false)}
          aria-label="Close"
        >
          ×
        </button>

      </div>

      <div className="email-phone-modal-body">

        {/* EMAIL */}

        <div className="contact-info-card">

          <div className="contact-info-icon">
            📧
          </div>

          <div className="contact-info-content">
            <span className="contact-info-label">
              Email Address
            </span>

            <span className="contact-info-value">
              {currentUserEmail || t("noEmailAvailable")}
            </span>
          </div>

          <span className="contact-verified">
            ✓ {t("verified")}
          </span>

        </div>


        {/* PHONE */}

        <div className="contact-info-card">

          <div className="contact-info-icon">
            📱
          </div>

          <div className="contact-info-content">

            <span className="contact-info-label">
              {t("phoneNumber")}
            </span>

            <span className="contact-info-value">
              {t("notAdded")}
            </span>

          </div>

        </div>

        <div className="contact-coming-soon">
          <span className="contact-coming-soon-icon">
            ℹ️
          </span>

          <span>
            {t("phoneManagementComingSoon")}
          </span>
        </div>


        <button
          type="button"
          className="email-phone-modal-action"
          onClick={() => setShowEmailPhoneModal(false)}
        >
          Done
        </button>

      </div>

    </div>
  </div>
)}

{showNotificationsModal && (
  <div className="password-modal-overlay">

    <div className="notifications-modal">

      <div className="notifications-modal-header">

        <div className="notifications-title-row">
          <div className="notifications-icon">
            🔔
          </div>

          <div>
            <h3>Notifications</h3>
            <p>Choose which updates you want to receive.</p>
          </div>
        </div>

        <button
          className="notifications-modal-close"
          onClick={() => setShowNotificationsModal(false)}
          aria-label="Close"
        >
          ×
        </button>

      </div>

      <div className="notifications-modal-body">

        {/* DEADLINE ALERTS */}

        <div className="notification-setting-card">

          <div className="notification-setting-icon">
            ⏰
          </div>

          <div className="notification-setting-content">
            <strong>Deadline Alerts</strong>

            <p>
              Get reminders when an opportunity deadline is approaching.
            </p>
          </div>

          <button
            type="button"
            className={`notification-toggle ${
              deadlineNotifications ? "active" : ""
            }`}
            onClick={() =>
              setDeadlineNotifications(!deadlineNotifications)
            }
            aria-label="Toggle deadline notifications"
          >
            <span className="notification-toggle-knob"></span>
          </button>

        </div>


        {/* OPPORTUNITY UPDATES */}

        <div className="notification-setting-card">

          <div className="notification-setting-icon">
            🎯
          </div>

          <div className="notification-setting-content">
            <strong>Opportunity Updates</strong>

            <p>
              Receive updates about new opportunities matching your interests.
            </p>
          </div>

          <button
            type="button"
            className={`notification-toggle ${
              opportunityNotifications ? "active" : ""
            }`}
            onClick={() =>
              setOpportunityNotifications(!opportunityNotifications)
            }
            aria-label="Toggle opportunity notifications"
          >
            <span className="notification-toggle-knob"></span>
          </button>

        </div>


        <div className="notifications-info-box">
          <span>🔔</span>

          <p>
            You can change these notification preferences anytime
            from your account settings.
          </p>
        </div>


        <button
          type="button"
          className="notifications-done-btn"
          onClick={() => setShowNotificationsModal(false)}
        >
          Done
        </button>

      </div>

    </div>

  </div>
)}

{showPrivacyModal && (
  <div className="password-modal-overlay">

    <div className="privacy-modal">

      {/* HEADER */}
      <div className="privacy-modal-header">

        <div className="privacy-title-row">
          <div className="privacy-icon">
            🔒
          </div>

          <div>
            <h3>Profile Privacy</h3>
            <p>Control who can see your profile information.</p>
          </div>
        </div>

        <button
          className="privacy-modal-close"
          onClick={() => setShowPrivacyModal(false)}
          aria-label="Close"
        >
          ×
        </button>

      </div>


      {/* BODY */}
      <div className="privacy-modal-body">

        <div className="privacy-setting-card">

          <div className="privacy-setting-icon">
            👤
          </div>

          <div className="privacy-setting-content">
            <strong>Private Profile</strong>

            <p>
              Keep your profile information private from other users.
            </p>
          </div>

          <button
            type="button"
            className={`privacy-toggle ${
              profilePrivate ? "active" : ""
            }`}
            onClick={() => setProfilePrivate(!profilePrivate)}
            aria-label="Toggle private profile"
          >
            <span className="privacy-toggle-knob"></span>
          </button>

        </div>


        <div className="privacy-info-box">
          <span>🛡️</span>

          <p>
            When your profile is private, other users won't be able
            to view your profile information.
          </p>
        </div>


        <button
          type="button"
          className="privacy-done-btn"
          onClick={() => setShowPrivacyModal(false)}
        >
          Done
        </button>

      </div>

    </div>

  </div>
)}


      {showLogin && (
        <div className="login-overlay">
          <div className="login-modal">
            <button className="login-close" onClick={() => setShowLogin(false)}>
              ×
            </button>

            <div className="login-logo">A</div>

            <h2>Welcome back 👋</h2>
            <p>Login to continue to Awasar Nepal</p>

            <div className="login-tabs">
              <button
                type="button"
                className={loginMethod === "email" ? "active" : ""}
                onClick={() => {
                  setLoginMethod("email");
                  setLoginMessage("");
                }}
              >
                📧 Email
              </button>

              <button
                type="button"
                className={loginMethod === "phone" ? "active" : ""}
                onClick={() => {
                  setLoginMethod("phone");
                  setLoginMessage("");
                }}
              >
                📱 Mobile
              </button>
            </div>

            <form onSubmit={handleLogin}>
              {loginMethod === "email" ? (
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

              ) : (
                <input
                  type="tel"
                  placeholder="98XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  maxLength="10"
                />
              )}

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {loginMessage && <p className="login-message">{loginMessage}</p>}

              <button type="submit" className="login-submit">
                Log in →
              </button>
            </form>

            <p className="login-note">
              Don't have an account? <span>Get Started</span>
            </p>
          </div>
        </div>
      )}
      {showSignup && (
        <div className="login-overlay">
          <div className="login-modal">
            <button
              className="login-close"
              onClick={() => setShowSignup(false)}
            >
              ×
            </button>

            <div className="login-logo">A</div>

            <h2>Create your account 🚀</h2>

            <p>Join Awasar Nepal and discover opportunities.</p>

            <form onSubmit={handleSignup}>
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="email"
                placeholder="Email address"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
              />

              <input
                type="tel"
                placeholder="98XXXXXXXX"
                maxLength="10"
                value={signupPhone}
                onChange={(e) => setSignupPhone(e.target.value)}
              />

              <input
                type="password"
                placeholder="Create password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />

              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button type="submit" className="login-submit">
                Create Account →
              </button>
            </form>

            <p className="login-note">
              Already have an account?{" "}
              <span
                onClick={() => {
                  setShowSignup(false);
                  setShowLogin(true);
                }}
                style={{ cursor: "pointer" }}
              >
                Log in
              </span>
            </p>
          </div>
        </div>
      )}
{showAppearanceSettings && (
  <div className="appearance-settings-overlay">
    <div className="appearance-settings-modal">

      <button
        className="login-close"
        onClick={() => setShowAppearanceSettings(false)}
        aria-label="Close"
      >
        ×
      </button>

      <div className="appearance-settings-icon">🌙</div>

      <h2>Appearance</h2>

      <p className="appearance-settings-intro">
        Choose how Awasar Nepal looks on your device.
      </p>

      <div className="appearance-settings-options">

        <button
          className={`appearance-settings-option ${theme === "light" ? "active" : ""}`}
          onClick={() => setTheme("light")}
        >
          <span>☀️</span>
          <span>
            <strong>Light</strong>
            <small>Use the light appearance</small>
          </span>
          {theme === "light" && <span className="appearance-settings-check">✓</span>}
        </button>

        <button
          className={`appearance-settings-option ${theme === "dark" ? "active" : ""}`}
          onClick={() => setTheme("dark")}
        >
          <span>🌙</span>
          <span>
            <strong>Dark</strong>
            <small>Use the dark appearance</small>
          </span>
          {theme === "dark" && <span className="appearance-settings-check">✓</span>}
        </button>

        <button
          className={`appearance-settings-option ${theme === "system" ? "active" : ""}`}
          onClick={() => setTheme("system")}
        >
          <span>💻</span>
          <span>
            <strong>System</strong>
            <small>Follow your device settings</small>
          </span>
          {theme === "system" && <span className="appearance-settings-check">✓</span>}
        </button>

      </div>

    </div>
  </div>
)}

    {showLanguageSettings && (
      <div className="about-language-overlay">

        <div className="about-language-bg-circle circle-one"></div>
        <div className="about-language-bg-circle circle-two"></div>
        <div className="about-language-bg-circle circle-three"></div>

        <div className="about-language-modal">

          <div className="about-language-topbar">

            <button
              className="about-language-back"
              onClick={() => {
                setShowLanguageSettings(false);
                setShowUserMenu(true);
              }}
            >
              {t("back")}
            </button>

            <button
              className="about-language-close"
              onClick={() => setShowLanguageSettings(false)}
              aria-label={t("close")}
            >
              ×
            </button>

          </div>

          <div className="about-language-brand">

            <div className="about-language-icon">
              🌐
            </div>

            <div>
              <strong>AWASAR NEPAL</strong>
              <span>{t("opportunityForEveryone")}</span>
            </div>

          </div>

          <div className="about-language-heading">

            <span className="about-language-label">
              {t("displayAccessibility")}
            </span>

            <h2>{t("chooseLanguage")}</h2>

            <p>
              {t("chooseLanguageNepali")}
            </p>

            <small>
              {t("selectLanguage")}
            </small>

          </div>

          <div className="about-language-options">

            <button
              className={`about-language-option ${
                pendingLanguage === "nepali" ? "selected" : ""
              }`}
              type="button"
              onClick={() => setPendingLanguage("nepali")}
            >
              <div className="language-option-left">

                <div className="language-flag">
                  🇳🇵
                </div>

                <div className="language-option-text">
                  <h3>{t("nepali")}</h3>
                  <p>{t("continueNepali")}</p>
                </div>

              </div>

              <div className="language-radio">
                {pendingLanguage === "nepali" && "✓"}
              </div>

            </button>

            <button
              className={`about-language-option ${
                pendingLanguage === "english" ? "selected" : ""
              }`}
              type="button"
              onClick={() => setPendingLanguage("english")}
            >
              <div className="language-option-left">

                <div className="language-flag">
                  🇬🇧
                </div>

                <div className="language-option-text">
                  <h3>{t("english")}</h3>
                  <p>{t("continueEnglish")}</p>
                </div>

              </div>

              <div className="language-radio">
                {pendingLanguage === "english" && "✓"}
              </div>

            </button>

          </div>

          <button
            className="about-language-continue"
            type="button"
            onClick={() => {
              setSiteLanguage(pendingLanguage);
              localStorage.setItem("awasarSiteLanguage", pendingLanguage);
              setShowLanguageSettings(false);
              setShowUserMenu(true);
            }}
          >
            <span>
              {t("continue")}
            </span>

            <span className="continue-arrow">
              →
            </span>
          </button>

          <div className="about-language-footer">

            <span>🔒</span>

            <p>
              {t("changeLanguageAnytime")}
            </p>

          </div>

        </div>
      </div>
    )}
      <footer>
        <div className="footer-logo">
          <img src={logo} alt="Awasar Nepal Logo" className="website-logo" />
          <div>
            <strong>AWASAR NEPAL</strong>
            <small>Your opportunity starts here.</small>
          </div>
        </div>
        <p>© 2026 Awasar Nepal. Made with purpose in Nepal 🇳🇵</p>
      </footer>
    </div>
  );
}

export default App;
