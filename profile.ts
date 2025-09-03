const profile = {
  name: "Sayan Das",
  role: "Technical Support Engineer",
  summary: "I enjoy working in small focused teams (4–5 people) toward clear targets and timelines...",
  skills: ["Windows Server", "Active Directory", "DNS/DHCP", "Networking", "Firewalls", "PowerShell", "Linux Basics", "Endpoint Management", "Troubleshooting", "Cybersecurity", "Ticketing/ITIL", "Scripting", "Storage"],
  experience: [
    {
      company: "Techridge",
      title: "Technical Support Engineer",
      period: "Feb 2025 — Present",
      bullets: [
        "Handle L1/L2 support tickets across Windows and networking stack, consistently meeting SLA targets.",
        "Administer Active Directory tasks including user/group lifecycle, GPO troubleshooting, and DNS/DHCP support.",
        "Automated repetitive tasks using PowerShell, reducing manual effort and average resolution time.",
        "Prepared clear runbooks and documentation for common incidents and onboarding procedures."
      ]
    }
  ],
  projects: [
    { name: "Advanced Secure Authentication: Face & Gesture Recognition", period: "2025", description: "Prototype with face + gesture recognition using Python, OpenCV, Flask, SQLite", stack: ["Python", "OpenCV", "Flask", "SQLite"] },
    { name: "Home Lab: AD + DNS + DHCP", period: "2024–2025", description: "Windows domain with DNS/DHCP and GPOs in a virtual lab", stack: ["Windows Server", "VirtualBox", "PowerShell"] }
  ],
  education: [ { school: "See LinkedIn" } ],
  links: {
    github: "https://github.com/jackrandom41",
    linkedin: "https://www.linkedin.com/in/random-exe-a166b5293/"
  },
  interests: ["Ethical Hacking", "Calisthenics", "Cooking", "Reading", "Guitar"]
};

export default profile;
