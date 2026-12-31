/**
 * ============================================================================
 * SINGLE BRAND HUB CONFIGURATION — KEZOI STAYS & MAVIO GLOBAL
 * ============================================================================
 * Update all logos, imagery, descriptions, website URLs, Google Review URLs,
 * and official social media links ONLY in this file.
 *
 * Unconfigured link behavior:
 *   displayMode: "auto"       -> Shows "Pending" markers on localhost/127.0.0.1
 *                                and hides unconfigured items in production.
 *   displayMode: "preview"    -> Always marks unconfigured items as Pending.
 *   displayMode: "production" -> Always hides unconfigured items.
 * ============================================================================
 */
window.BRAND_HUB_CONFIG = {
  displayMode: "auto",

  companies: {
    kezoiStays: {
      id: "kezoi-stays",
      index: "01",
      category: "Hospitality & Service Apartments",
      location: "Hyderabad, India",
      name: "Kezoi Stays",
      logo: {
        src: "assets/logos/kezoi-stays-logo.svg",
        alt: "Kezoi Stays official logo",
        width: 806,
        height: 200
      },
      heroImage: {
        src: "assets/images/kezoi-stays-hero.webp",
        alt: "Furnished living room of The Luxe 3BHK Manikonda Home Stay featuring a deep blue sectional sofa, cove lighting, and modern wall art",
        caption: "The Luxe 3BHK · Manikonda Home Stay",
        width: 1200,
        height: 1600
      },
      description:
        "Fully furnished service apartments and private homes across Gachibowli, the Financial District, and Manikonda — designed for restful short- and long-term stays with full kitchens, high-speed Wi\u2011Fi, and direct booking.",
      highlightsLabel: "Stay Highlights",
      highlightsStyle: "kezoi",
      highlights: [
        {
          icon: "assets/icons/kezoi-location.svg",
          label: "Prime Areas",
          sublabel: "Gachibowli · FD · Manikonda",
          title: "Locations in Gachibowli, Financial District, and Manikonda"
        },
        {
          icon: "assets/icons/kezoi-home.svg",
          label: "Entire Homes",
          sublabel: "Private, unshared",
          title: "Entire Private Homes — never shared with other guests"
        },
        {
          icon: "assets/icons/kezoi-calendar.svg",
          label: "Flexible Stays",
          sublabel: "Short & extended",
          title: "Suitable for short-term and extended stays"
        }
      ],
      websiteUrl: "https://www.kezoistays.com/",
      websiteLabel: "Visit kezoistays.com",
      googleReviewUrl: "https://g.page/r/CexVw-9H9AZyEBM/review",
      googleReviewLabel: "Review on Google",
      socials: {
        instagram: "https://www.instagram.com/kezoistays/",
        facebook: "", // Official Facebook page URL not listed on kezoistays.com
        linkedin: "https://www.linkedin.com/company/kezoi-stays/",
        youtube: "https://www.youtube.com/@KezoiStays",
        whatsapp: "https://wa.me/919052788188",
        x: "https://x.com/kezoistays",
        googleBusiness: "https://www.google.com/maps/place/?q=place_id:ChIJxdtBoOeXyzsR7FXD70f0BnI",
        reddit: "https://www.reddit.com/user/KezoiStays/"
      }
    },

    mavioGlobal: {
      id: "mavio-global",
      index: "02",
      category: "International Trade & B2B Exports",
      location: "Hyderabad, India",
      name: "Mavio Global",
      logo: {
        src: "assets/logos/mavio-global-logo.svg",
        alt: "Mavio Global official logo",
        width: 1080,
        height: 360
      },
      heroImage: {
        src: "assets/images/mavio-global-hero.webp",
        alt: "Aerial view of a deep-sea container port and cargo vessel at sunset",
        caption: "Global Export · Sea Logistics",
        width: 1920,
        height: 1078
      },
      description:
        "India's B2B procurement and digital export platform connecting verified domestic producers with global buyers — managing sourcing, quality assurance, export documentation, and international logistics end to end.",
      highlightsLabel: "Accreditations & Certifications",
      highlightsStyle: "cert",
      highlights: [
        {
          icon: "assets/certs/apeda.webp",
          label: "APEDA",
          title: "APEDA Registered — Agricultural & Processed Food Products Export Development Authority"
        },
        {
          icon: "assets/certs/mpeda.webp",
          label: "MPEDA",
          title: "MPEDA Registered — Marine Products Export Development Authority"
        },
        {
          icon: "assets/certs/spices-board.webp",
          label: "Spices Board",
          title: "Spices Board India — Ministry of Commerce & Industry"
        },
        {
          icon: "assets/certs/fssai.webp",
          label: "FSSAI",
          title: "FSSAI Licensed — Food Safety and Standards Authority of India"
        },
        {
          icon: "assets/certs/iec-dgft.webp",
          label: "IEC · DGFT",
          title: "IEC / DGFT — Directorate General of Foreign Trade"
        },
        {
          icon: "assets/certs/gst.webp",
          label: "GST",
          title: "GST Registered — Goods and Services Tax Compliance"
        }
      ],
      websiteUrl: "https://www.mavioglobal.com/",
      websiteLabel: "Visit mavioglobal.com",
      googleReviewUrl: "https://g.page/r/CXb3mBI1g4dcEBM/review",
      googleReviewLabel: "Review on Google",
      socials: {
        instagram: "https://www.instagram.com/mavioglobal",
        facebook: "https://www.facebook.com/profile.php?id=61590789818692",
        linkedin: "https://www.linkedin.com/company/mavio-global/",
        youtube: "https://www.youtube.com/channel/UCjKWbkRlSFZE_awMK607upw",
        whatsapp: "https://wa.me/919052688088",
        x: "https://x.com/mavioglobal",
        googleBusiness:
          "https://www.google.com/maps/search/?api=1&query=E%2F10%2C+2nd+floor%2C+8-1-293%2C+Old+Mumbai+Hwy%2C+Senore+Valley+Villas%2C+Ambedkar+Nagar%2C+Hyderabad%2C+Telangana+500096",
        reddit: "" // Official Reddit account URL not listed on mavioglobal.com
      }
    }
  },

  /**
   * Bottom Google Form button (leave url empty to hide the section).
   */
  googleForm: {
    url: "https://docs.google.com/forms/d/e/1FAIpQLSfjBJOYo0EnGxcJ4R4rpjwO9NC8O3TGG5DHN6Qu2IGlMaJwJQ/viewform",
    label: "Open Google Form"
  },

  /**
   * Local official brand icon registry (assets/icons/).
   */
  socialPlatforms: [
    { key: "instagram", label: "Instagram", icon: "assets/icons/instagram.svg", verb: "Follow" },
    { key: "facebook", label: "Facebook", icon: "assets/icons/facebook.svg", verb: "Follow" },
    { key: "linkedin", label: "LinkedIn", icon: "assets/icons/linkedin.svg", verb: "Connect with" },
    { key: "youtube", label: "YouTube", icon: "assets/icons/youtube.svg", verb: "Watch" },
    { key: "whatsapp", label: "WhatsApp", icon: "assets/icons/whatsapp.svg", verb: "Chat with" },
    { key: "x", label: "X", icon: "assets/icons/x.svg", verb: "Follow" },
    { key: "googleBusiness", label: "Google", icon: "assets/icons/google-business.svg", verb: "View" },
    { key: "reddit", label: "Reddit", icon: "assets/icons/reddit.svg", verb: "Visit" }
  ]
};
