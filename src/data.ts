export const github = 'https://github.com/NickDelig'
export const linkedin = 'https://www.linkedin.com/in/nikolaos-deligiannis-27448827b'
export const email = 'ndelig5@gmail.com'
export const cv = `${import.meta.env.BASE_URL}assets/cv/Nikolaos-Deligiannis-CV.pdf`

export const projects = [
  {
    number: '01', category: 'THESIS / SECURITY RESEARCH', title: 'IoT Zero Trust Security Gateway', subtitle: 'with Post-Quantum Cryptography', status: 'IN PROGRESS', featured: true,
    description: 'Designing a Linux-based IoT edge gateway that applies MUD-informed network access control and Zero Trust-inspired policies.',
    stack: ['Python', 'Linux', 'nftables', 'OpenSSL', 'Docker'],
    details: {
      overview: 'A bachelor’s thesis exploring how an edge gateway can constrain IoT device communication and provide a platform for evaluating post-quantum secure transport.',
      problem: 'Connected devices need narrowly scoped network access, while future cryptographic migration must be evaluated against real system constraints.',
      architecture: 'IoT devices connect through a Linux edge gateway. A Python policy controller translates device-specific MUD intentions into nftables enforcement. An upstream cloud endpoint is used for secure communication experiments.',
      implementation: ['Python controller and policy translation are under development.', 'The gateway design includes MUD-based device access control and nftables enforcement.', 'Hybrid TLS using X25519 and ML-KEM-768 is an exploration area; integration is not presented as complete.', 'A virtualized IoT network is being designed for repeatable evaluation.'],
      evaluation: 'Planned measurements compare conventional and hybrid TLS handshake latency, CPU utilization and network overhead in a virtualized environment.',
      future: 'Complete policy enforcement, integrate the hybrid TLS test path, then run and document repeatable performance experiments.',
    },
  },
  {
    number: '02', category: 'DISTRIBUTED SYSTEMS', title: 'Distributed Real-Time Auction', subtitle: '& Secure P2P Network', status: 'PROJECT', featured: false,
    description: 'A distributed hybrid system built with raw TCP/IP sockets, multithreading and peer-to-peer file transfer protocols.',
    stack: ['Java', 'TCP/IP sockets', 'Multithreading'],
    details: { overview: 'A networked auction and file-transfer project exploring coordination between concurrent clients.', problem: 'The application needs to preserve useful sessions and handle unreliable connections across distributed peers.', architecture: 'Clients communicate over custom TCP socket sessions, while a peer-to-peer path supports file transfer.', implementation: ['Custom session management.', 'Multithreaded client and server communication.', 'Network fault tolerance for dropped socket connections.'], evaluation: 'The résumé documents handling dropped connections; no numeric performance results were supplied.', future: 'Add a reproducible fault-injection test plan and document protocol behavior.', },
  },
  {
    number: '03', category: 'MACHINE LEARNING', title: 'Advanced AI &', subtitle: 'Deep Learning Suite', status: 'PROJECT', featured: false,
    description: 'An NLP classifier on IMDB reviews comparing classical machine learning with recurrent deep learning models.',
    stack: ['Python', 'PyTorch', 'Scikit-learn'],
    details: { overview: 'A comparative sentiment classification study using the IMDB dataset.', problem: 'Compare traditional text classifiers with recurrent architectures on a common NLP task.', architecture: 'Naive Bayes and Random Forest baselines were compared with stacked bidirectional RNN models using LSTM and GRU variants.', implementation: ['Classical ML baselines: Naive Bayes and Random Forest.', 'Deep learning: stacked bidirectional RNNs with LSTM/GRU.', 'The résumé reports 88% accuracy and a 4% performance improvement from the deep learning architectures.'], evaluation: 'Results above are taken from the supplied résumé; evaluation details and exact split are not specified there.', future: 'Publish the evaluation setup, dataset split and per-model metrics alongside the repository.', },
  },
  {
    number: '04', category: 'NETWORK ANALYSIS', title: 'Network Traffic Analysis', subtitle: '& Protocol Evaluation', status: 'PROJECT', featured: false,
    description: 'Packet inspection and protocol exercises examining live traffic, routing strategies and transmission behavior.',
    stack: ['Wireshark', 'TCP/IP', 'Linux'],
    details: { overview: 'A set of practical network analysis exercises using packet captures and protocol simulations.', problem: 'Understand how common protocols behave on the wire and how routing and reliability choices affect transmission.', architecture: 'Packet inspection in Wireshark alongside routing algorithm and ARQ protocol exercises.', implementation: ['Inspected HTTP, TCP/UDP, DNS and DHCP message sequences.', 'Simulated Dijkstra and Distance Vector routing algorithms.', 'Analyzed ARQ behavior and transmission delays.'], evaluation: 'The work is described as protocol inspection and simulation; no measured aggregate result was supplied.', future: 'Add annotated packet captures and concise experiment notes to the project repository.', },
  },
]

export const skills = [
  { title: 'NETWORKING', icon: '↗', items: ['TCP/IP', 'DNS', 'DHCP', 'VPNs', 'Subnetting', 'Wireshark', 'Nmap'] },
  { title: 'CYBERSECURITY', icon: '⌁', items: ['Penetration Testing', 'Vulnerability Assessment', 'SIEM', 'Threat Modeling'] },
  { title: 'OPERATING SYSTEMS', icon: '◫', items: ['Linux', 'Kali Linux', 'Ubuntu', 'Windows Server', 'Bash', 'PowerShell'] },
  { title: 'PROGRAMMING', icon: '</>', items: ['Python', 'C/C++', 'Java', 'Git'] },
  { title: 'TOOLS & INFRASTRUCTURE', icon: '▣', items: ['Docker', 'Burp Suite', 'OpenSSL'] },
]

export const experience = [
  { date: '2026', type: 'ACHIEVEMENT', title: '1st Place Winner · Climathon by Snappi', place: 'Climathon by Snappi', text: 'Built an ESG-focused gamified application rewarding sustainable spending choices and enhancing user experience.', highlight: true },
  { date: 'SEP 2025 — PRESENT', type: 'WORK', title: 'Private CS & Mathematics Tutor', place: 'Athens', text: 'Private tutoring in computer science and mathematics.' },
  { date: '2023 · 2025', type: 'WORK', title: 'Supply Chain', place: 'Coca-Cola HBC', text: 'Worked within a strict 24/7 shift schedule across six months.' },
  { date: '2023–24 · 2025–26', type: 'COMMUNITY', title: 'Member', place: 'AUEB Volunteering Team', text: 'Member of the AUEB Volunteering Team.' },
]
