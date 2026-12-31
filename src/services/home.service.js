export const getHomePageData = async () => {
  return {
    hero: {
      title: "Find Meaningful Matches",
      subtitle: "Verified profiles & trusted matchmaking",
      cta: "Create Profile",
      image: "/assets/images/hero.jpg",
    },

    features: [
      { title: "Verified Profiles" },
      { title: "Caste-based Matching" },
      { title: "Relationship Manager Support" },
    ],

    faqs: [
      {
        q: "How does interest system work?",
        a: "Send interest and connect after acceptance.",
      },
    ],
  };
};