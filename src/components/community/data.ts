import type { IconType } from "react-icons";
import { FaUserSecret, FaShieldAlt, FaFlag, FaSearch, FaMicroscope, FaEthereum, FaDiscord, FaInstagram, FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";

// NOTE: All content below is sample/placeholder copy. Replace it with the community's real data.

export const communityName: string = "Jogja Cyber Security";
export const communityShort: string = "JCS";

export const navLinks: { title: string; href: string }[] = [
  { title: "About", href: "#about" },
  { title: "Divisions", href: "#divisions" },
  { title: "Events", href: "#events" },
  { title: "Roadmap", href: "#roadmap" },
  { title: "Join", href: "#join" },
];

export const heroStats: { label: string; value: string }[] = [
  { label: "Members", value: "500+" },
  { label: "Events Held", value: "60+" },
  { label: "CTF Played", value: "35+" },
  { label: "Partners", value: "12" },
];

export const tickerItems: string[] = ["Capture The Flag", "Penetration Testing", "Bug Bounty", "Red Team", "Blue Team", "OSINT", "Digital Forensics", "Smart Contract Audit", "Malware Analysis"];

export const pillars: { title: string; description: string }[] = [
  { title: "Learn", description: "Kelas rutin, workshop, dan study group dari dasar hingga tingkat lanjut." },
  { title: "Hack", description: "Latihan CTF, lab pentest, dan simulasi serangan di lingkungan yang aman dan legal." },
  { title: "Share", description: "Berbagi riset, writeup, dan pengalaman untuk memperkuat ekosistem keamanan siber." },
];

export const divisions: { title: string; description: string; Icon: IconType; tag: string }[] = [
  { title: "Red Team", description: "Offensive security, penetration testing, dan adversary simulation.", Icon: FaUserSecret, tag: "offense" },
  { title: "Blue Team", description: "Monitoring, incident response, threat hunting, dan hardening sistem.", Icon: FaShieldAlt, tag: "defense" },
  { title: "CTF Team", description: "Tim kompetisi Jeopardy & Attack-Defense di tingkat nasional maupun internasional.", Icon: FaFlag, tag: "compete" },
  { title: "OSINT", description: "Investigasi sumber terbuka dan reconnaissance yang etis.", Icon: FaSearch, tag: "intel" },
  { title: "Digital Forensics", description: "Analisis artefak, memory forensics, dan reverse engineering malware.", Icon: FaMicroscope, tag: "dfir" },
  { title: "Web3 Security", description: "Audit smart contract, keamanan DeFi, dan riset blockchain.", Icon: FaEthereum, tag: "on-chain" },
];

export const events: { date: string; month: string; title: string; type: string; location: string; status: "upcoming" | "open" | "done" }[] = [
  { date: "18", month: "JAN", title: "Monthly Meetup: Intro to Web Pentest", type: "Meetup", location: "Yogyakarta", status: "open" },
  { date: "02", month: "FEB", title: "JCS Internal CTF 2027", type: "CTF", location: "Online", status: "upcoming" },
  { date: "22", month: "FEB", title: "Workshop: Smart Contract Auditing 101", type: "Workshop", location: "Hybrid", status: "upcoming" },
  { date: "07", month: "DES", title: "Cyber Security Talk & Networking", type: "Seminar", location: "Yogyakarta", status: "done" },
];

export const roadmap: { step: string; title: string; description: string }[] = [
  { step: "01", title: "Connect", description: "Gabung ke server Discord dan perkenalkan dirimu di channel #introduction." },
  { step: "02", title: "Onboard", description: "Ikuti sesi orientasi & pilih divisi yang sesuai minatmu." },
  { step: "03", title: "Level Up", description: "Ikut kelas, lab, dan CTF untuk mengumpulkan poin & badge kontribusi." },
  { step: "04", title: "Contribute", description: "Jadi mentor, pembicara, atau kontributor riset untuk komunitas." },
];

export const partners: string[] = ["Partner A", "Partner B", "Partner C", "Partner D", "Partner E", "Partner F"];

export const socials: { label: string; href: string; Icon: IconType }[] = [
  { label: "Discord", href: "#", Icon: FaDiscord },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "GitHub", href: "#", Icon: FaGithub },
  { label: "LinkedIn", href: "#", Icon: FaLinkedin },
  { label: "YouTube", href: "#", Icon: FaYoutube },
];
