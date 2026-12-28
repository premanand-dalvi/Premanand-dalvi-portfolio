export type ProjectCategory = 'all' | 'aws' | 'mern';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  badgeText: string;
  badgeTone: 'gold' | 'orange';
  surfaceTone: 'gold' | 'orange';
  imageUrl: string;
  imageAlt: string;
  summary: string;
  tags: Array<{ label: string; tone: 'gold' | 'orange' }>;
  footerNote: string;
  githubUrl: string;
  architectureSteps: Array<{ step: string; detail: string }>;
  highlights: string[];
  implementedScope?: string[];
  targetControls?: string[];
  outcome: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: 'cloud' | 'hub' | 'rocket' | 'shield';
  accent: 'gold' | 'orange';
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
  accent: 'gold' | 'orange';
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  kind: 'TRAINING' | 'INTERNSHIP' | 'SIMULATION' | 'CERTIFIED';
  title: string;
  issuer: string;
  description: string;
  period: string;
  icon: 'award' | 'verified_user' | 'code_blocks' | 'military_tech';
  accent: 'gold' | 'orange';
}

export const PROFILE = {
  fullName: 'Premanand Sudhakar Dalvi',
  shortName: 'Premanand Dalvi',
  handle: '@premanand-dalvi',
  initials: 'PD',
  location: 'Pune, IN',
  fullLocation: 'Wakad, Pune, Maharashtra',
  tagline: 'Cloud • DevOps • AWS • MERN',
  email: 'premananddalvi11@gmail.com',
  phone: '+91 89044 88103',
  linkedinUrl: 'https://www.linkedin.com/in/premanand-dalvi-4ab3a2357',
  githubUrl: 'https://github.com/premanand-dalvi',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrB2UAwpGWY_-Uk64xmCCVbAvvx-gV7r-9Q18Lmr0EjfiZ4_-plo004D2lt65PctdbhD_N978EWew-zHgJjxX22-hlPEEiYz4l6guWt6uuPGbisyQv20bghIkhGa71sCpwXOPvKN39xMy3GTjel4xevedStSmZ8xM2-qeQ2scfM-0YSroh6z88_ttqUfJUz-lsHH4iknDXNZ1x00kEu7A5aVke-rVXawBzlq1qkCjdglzFUXQF305dgRYw',
  portraitAlt: 'Premanand Sudhakar Dalvi studio portrait',
  roleTicker: [
    'Immediate Joiner • Cloud & DevOps Engineer',
    'AWS • ECS Fargate • EKS • Terraform & Jenkins',
    'Zero-Trust Kubernetes & DevSecOps',
    'Microservices • Spring Boot • MERN & Socket.io',
  ],
  metrics: [
    { label: 'Verified', value: '4 Projects', tone: 'gold' as const },
    { label: 'Cloud Support', value: '6 Months', tone: 'orange' as const },
    { label: 'Docker Image', value: '< 25 MB', tone: 'gold' as const },
    { label: 'BCA 2026', value: '8.58 CGPA', tone: 'orange' as const },
  ],
};

export const MARQUEE_ITEMS = [
  'AWS ECS Fargate',
  'Amazon EKS',
  'Terraform IaC',
  'Docker Multi-Stage',
  'Amazon ECR',
  'RDS MySQL 8.4',
  'Nginx Reverse Proxy',
  'Kubernetes NetworkPolicies',
  'Jenkins CI/CD',
  'SonarQube & Trivy',
  'AWS WAF & CloudFront',
  'Spring Boot & MERN',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'streamverse',
    title: 'StreamVerse',
    subtitle: 'Cloud-Native Microservices Video Platform',
    category: 'aws',
    badgeText: 'ECS Fargate • ECR • RDS',
    badgeTone: 'orange',
    surfaceTone: 'orange',
    imageUrl: '/src/assets/images/thumb_streamverse_1798457495586.jpg',
    imageAlt: 'StreamVerse cloud-native microservices video platform architecture thumbnail',
    summary:
      'Containerized auth-service (:8081), video-service (:8082), and React + Nginx frontend (:80) with Maven & Docker, pushed v1/v2 images to ECR (ap-south-1), migrated to RDS MySQL 8.4, and mapped the premanand.online edge flow.',
    tags: [
      { label: 'ECS Fargate', tone: 'orange' },
      { label: 'ECR & RDS 8.4', tone: 'gold' },
      { label: 'Nginx & Spring', tone: 'orange' },
      { label: 'WAF & CloudFront', tone: 'gold' },
    ],
    footerNote: 'Microservices • ap-south-1',
    githubUrl: 'https://github.com/premanand-dalvi/main-streambyprem',
    architectureSteps: [
      {
        step: '1. Cloud Edge & Security',
        detail:
          'Architected premanand.online traffic flow across Route 53, AWS WAF, CloudFront, and ALB path-based routing with secrets kept out of source code.',
      },
      {
        step: '2. Frontend & Nginx Proxy',
        detail:
          'React UI served via Nginx reverse proxy on port 80, routing API calls using internal service aliases (auth-service, video-service) without exposing backend ports.',
      },
      {
        step: '3. Spring Boot Microservices',
        detail:
          'Decoupled auth-service (:8081) and video-service (:8082) built with Maven, validated via HikariCP/Actuator health checks, and pushed as v1/v2 images to Amazon ECR.',
      },
      {
        step: '4. Private RDS & Logs',
        detail:
          'Migrated from PostgreSQL to Amazon RDS MySQL 8.4 (TCP 3306) inside a private subnet restricted to compute tasks, with awslogs CloudWatch log mapping.',
      },
    ],
    highlights: [
      'Resolved Maven pom.xml dependency and XML parsing issues to harden repeatable Spring Boot builds.',
      'Validated JDBC/HikariCP pool startup and Spring Boot Actuator health endpoints after PostgreSQL-to-MySQL 8.4 migration.',
      'Verified EC2 Docker execution first before standardizing versioned ECR tags (v1/v2) for ECS Fargate task definitions.',
      'Maintained clean GitHub repo hygiene (main-streambyprem) excluding build artifacts, secrets, and uploads via .gitignore.',
    ],
    implementedScope: [
      'PostgreSQL to Amazon RDS MySQL 8.4 migration',
      'auth-service, video-service & Nginx frontend containerization',
      'ECR v1/v2 image pushes (ap-south-1) & EC2 Docker validation',
      'Clean repo setup with .gitignore hygiene & documentation',
    ],
    targetControls: [
      'AWS WAF managed rule sets & edge throttling',
      'CloudFront distribution caching & origin shield',
      'Automated AWS Secrets Manager credential rotation',
      'CloudWatch metric alarms & anomaly alerting',
    ],
    outcome:
      'Production-patterned microservices video platform with isolated private RDS persistence, zero exposed backend ports, and clean ECR release tags.',
  },
  {
    id: 'vaultpulse',
    title: 'VaultPulse',
    subtitle: 'PG & Building Operations Platform',
    category: 'aws',
    badgeText: 'AWS EKS • Terraform',
    badgeTone: 'gold',
    surfaceTone: 'gold',
    imageUrl: '/src/assets/images/thumb_vaultpulse_1798470597937.jpg',
    imageAlt: 'VaultPulse AWS EKS architecture thumbnail',
    summary:
      'Provisioned VPC, subnets, IAM, and EKS cluster via Terraform & Jenkins with approval gates, SonarQube, Trivy, Helm, Route 53, and stateful PostgreSQL on EBS.',
    tags: [
      { label: 'Terraform', tone: 'gold' },
      { label: 'Amazon EKS', tone: 'orange' },
      { label: 'Helm & Trivy', tone: 'gold' },
    ],
    footerNote: 'Scale-to-Zero Cost Control',
    githubUrl: 'https://github.com/premanand-dalvi',
    architectureSteps: [
      {
        step: '1. IaC Provisioning',
        detail:
          'Terraform modules build VPC, public/private subnets, IAM roles, and Amazon EKS with S3 remote state locking.',
      },
      {
        step: '2. DevSecOps CI',
        detail:
          'Jenkins declarative pipeline runs static code analysis with SonarQube and container vulnerability scanning via Trivy.',
      },
      {
        step: '3. Approval & Helm Deploy',
        detail:
          'Manual approval gates promote verified images to EKS using versioned Helm charts and Route 53 DNS routing.',
      },
      {
        step: '4. Stateful Persistence',
        detail:
          'PostgreSQL runs on gp3 Amazon EBS volumes with scale-to-zero node scheduling to eliminate idle cloud spend.',
      },
    ],
    highlights: [
      'Modular Terraform layout separating networking, IAM, and EKS compute lifecycle.',
      'Automated quality & security gates preventing vulnerable images from reaching production.',
      'Scale-to-zero cost control practices designed for lean AWS environments.',
      'DNS and ingress routing managed cleanly via Route 53 and Kubernetes Services.',
    ],
    outcome:
      'Repeatable, security-gated EKS deployments with controlled AWS billing and persistent PostgreSQL storage.',
  },
  {
    id: 'edgevault',
    title: 'EdgeVault',
    subtitle: 'Temporary File Sharing Platform',
    category: 'aws',
    badgeText: 'Zero-Trust • K8s',
    badgeTone: 'orange',
    surfaceTone: 'orange',
    imageUrl: '/src/assets/images/thumb_edgevault_1798470598363.jpg',
    imageAlt: 'EdgeVault zero-trust file sharing thumbnail',
    summary:
      'Expiring file sharing on Amazon EKS with Ingress-NGINX, Kubernetes NetworkPolicies, EBS CSI driver, and multi-stage Docker builds shrunk from 600MB+ to <25MB.',
    tags: [
      { label: 'Docker <25MB', tone: 'orange' },
      { label: 'NetworkPolicies', tone: 'gold' },
      { label: 'EBS CSI', tone: 'orange' },
    ],
    footerNote: 'Zero-Trust Pod Isolation',
    githubUrl: 'https://github.com/premanand-dalvi',
    architectureSteps: [
      {
        step: '1. Minimal Container',
        detail:
          'Multi-stage Docker builds strip build-time toolchains, cutting image footprint from 600MB+ down to under 25MB.',
      },
      {
        step: '2. Ingress-NGINX Edge',
        detail:
          'Single controlled HTTP/HTTPS entry point routes expiring file upload and download traffic safely.',
      },
      {
        step: '3. Zero-Trust Isolation',
        detail:
          'Kubernetes NetworkPolicies enforce strict east-west pod communication rules with default-deny isolation.',
      },
      {
        step: '4. EBS CSI Storage',
        detail:
          'Dynamic volume provisioning backed by the AWS EBS CSI driver persists temporary encrypted artifacts.',
      },
    ],
    highlights: [
      'Over 95% container size reduction (600MB+ to <25MB) for faster pulls and reduced attack surface.',
      'Strict default-deny NetworkPolicies isolating application workloads across namespaces.',
      'Automated expiration lifecycle for shared files with EBS CSI dynamic volume binding.',
      'Hardened runtime configuration minimizing unnecessary OS packages and privileges.',
    ],
    outcome:
      'Ultra-lean container delivery with zero-trust Kubernetes isolation and fast cold-start times.',
  },
  {
    id: 'codefusionx',
    title: 'CodeFusionX',
    subtitle: 'Real-Time Collaborative IDE (Ligand)',
    category: 'mern',
    badgeText: 'MERN • Socket.io',
    badgeTone: 'gold',
    surfaceTone: 'gold',
    imageUrl: '/src/assets/images/thumb_codefusionx_1798470599056.jpg',
    imageAlt: 'CodeFusionX real-time MERN workspace thumbnail',
    summary:
      'Built live multi-user coding rooms and instant WebSocket state synchronization using React, Node.js, Express.js, MongoDB, and Socket.io during my Ligand internship.',
    tags: [
      { label: 'React', tone: 'gold' },
      { label: 'Node.js', tone: 'orange' },
      { label: 'Socket.io', tone: 'gold' },
    ],
    footerNote: 'Real-Time Sync',
    githubUrl: 'https://github.com/premanand-dalvi',
    architectureSteps: [
      {
        step: '1. React Editor UI',
        detail:
          'Responsive room-based collaborative code editor with instant local updates and room presence indicators.',
      },
      {
        step: '2. Socket.io Channels',
        detail:
          'Bi-directional WebSocket rooms broadcast keystrokes, active participants, and room state changes instantly.',
      },
      {
        step: '3. Express API Layer',
        detail:
          'REST endpoints handle room creation, session routing, and clean middleware error management.',
      },
      {
        step: '4. MongoDB Persistence',
        detail:
          'Document schemas save project rooms, collaborator metadata, and editor snapshots reliably.',
      },
    ],
    highlights: [
      'Low-latency multi-user coding rooms powered by Socket.io event broadcasting.',
      'Clean separation of real-time WebSocket signaling and Express REST persistence APIs.',
      'Delivered as part of the certified MERN Stack internship at Ligand Software Solutions.',
      'Structured React component architecture built for smooth collaborative editing.',
    ],
    outcome:
      'Seamless real-time multi-user code collaboration built end-to-end on the MERN stack.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'aws',
    title: 'AWS Cloud',
    description:
      'ECS Fargate, EC2, EKS, ECR, VPC, Subnets, IAM, Route 53, CloudFront, WAF, S3, EBS gp3, RDS MySQL, Secrets Manager, ALB, CloudWatch.',
    icon: 'cloud',
    accent: 'gold',
    items: [
      'ECS Fargate',
      'EC2',
      'EKS',
      'ECR',
      'VPC',
      'Subnets',
      'IAM',
      'Route 53',
      'CloudFront',
      'AWS WAF',
      'S3',
      'EBS gp3',
      'RDS MySQL 8.4',
      'Secrets Manager',
      'ELB/ALB',
      'CloudWatch',
    ],
  },
  {
    id: 'k8s',
    title: 'Docker & Kubernetes',
    description:
      'Multi-stage Dockerfiles, Compose, Deployments, StatefulSets, PVCs, Helm, Ingress-NGINX, NetworkPolicies, Nginx reverse proxy.',
    icon: 'hub',
    accent: 'orange',
    items: [
      'Multi-stage Dockerfiles',
      'Compose',
      'Deployments',
      'StatefulSets',
      'PVCs',
      'Helm',
      'Ingress-NGINX',
      'NetworkPolicies',
      'Nginx Proxy',
    ],
  },
  {
    id: 'iac',
    title: 'Terraform & Jenkins',
    description:
      'Terraform modules, S3 remote state, state locking, Jenkins declarative pipelines, approval gates, Maven, Spring Boot.',
    icon: 'rocket',
    accent: 'gold',
    items: [
      'Terraform modules',
      'S3 remote state',
      'State locking',
      'Jenkins pipelines',
      'Approval gates',
      'Maven',
      'Spring Boot',
    ],
  },
  {
    id: 'sec',
    title: 'DevSecOps & Linux',
    description:
      'SonarQube, Trivy, Prometheus, Datadog, Linux admin, Bash, SSH, Nginx, Git/GitHub, MERN stack, HikariCP/Actuator.',
    icon: 'shield',
    accent: 'orange',
    items: [
      'SonarQube',
      'Trivy',
      'Prometheus',
      'Datadog',
      'Linux admin',
      'Bash',
      'SSH',
      'Nginx',
      'Git/GitHub',
      'MERN stack',
      'Actuator',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'hisan',
    period: 'Jun 2026 – Dec 2026',
    role: 'Cloud Engineer / Support Intern',
    organization: 'Hisan Labs Pvt Ltd',
    summary:
      'Handled cloud support, operations monitoring, incident triage, and infrastructure troubleshooting in Pune.',
    accent: 'orange',
    highlights: [
      'Triaged live cloud infrastructure incidents and escalated root-cause findings cleanly.',
      'Monitored resource health, Datadog dashboards, logs, and service availability across AWS workloads.',
      'Supported day-to-day Linux, networking, Kubernetes YAML, and deployment troubleshooting.',
    ],
  },
  {
    id: 'ligand',
    period: 'Feb 2026 – Apr 2026',
    role: 'MERN Stack Intern',
    organization: 'Ligand Software Solutions',
    summary:
      'Built real-time features for CodeFusionX using MongoDB, Express.js, React, Node.js, and Socket.io.',
    accent: 'gold',
    highlights: [
      'Engineered live multi-user coding rooms with WebSocket event synchronization.',
      'Developed REST API routes with Express.js and MongoDB document persistence.',
      'Collaborated on responsive React interfaces for smooth developer workflows.',
    ],
  },
  {
    id: 'cloudblitz',
    period: 'Jun 2026 – Dec 2026',
    role: 'Cloud & DevOps Training',
    organization: 'CloudBlitz, Wakad, Pune',
    summary:
      'Practised AWS, Linux, Docker, Kubernetes, Terraform, Jenkins, and debugging broken CI/CD pipelines.',
    accent: 'orange',
    highlights: [
      'Built hands-on AWS infrastructure labs covering VPCs, IAM, EKS, and EBS storage.',
      'Debugged multi-stage Docker builds, Kubernetes manifests, and Jenkins pipeline failures.',
      'Practised DevSecOps scanning workflows with SonarQube and Trivy.',
    ],
  },
  {
    id: 'bca',
    period: 'Sep 2023 – May 2026 • 8.58 CGPA',
    role: 'Bachelor of Computer Applications',
    organization: 'Rani Channamma University (RCUB)',
    summary:
      'VSM College, Nipani. Languages: Hindi, English, Marathi. MS-CIT & DTP certified.',
    accent: 'gold',
    highlights: [
      'BCA in Computer Science with 8.58 CGPA (Sep 2023 – May 2026).',
      'Core foundations in computer networking, Linux OS, DBMS, and web engineering.',
      'MS-CIT & DTP certified (Maharashtra State Board). Languages: Hindi, English, Marathi.',
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-aws-apac',
    kind: 'SIMULATION',
    title: 'AWS APAC — Solutions Architecture',
    issuer: 'Amazon Web Services (Forage)',
    description:
      'Designed scalable, cost-aware AWS hosting architectures and elastic cloud infrastructure solutions.',
    period: 'Verified on LinkedIn',
    icon: 'verified_user',
    accent: 'orange',
  },
  {
    id: 'cert-datacom',
    kind: 'SIMULATION',
    title: 'Introduction to Cloud',
    issuer: 'Datacom (Forage)',
    description:
      'Hands-on cloud fundamentals covering deployment workflows, architecture review, and cloud operations.',
    period: 'Verified on LinkedIn',
    icon: 'award',
    accent: 'gold',
  },
  {
    id: 'cert-deloitte',
    kind: 'SIMULATION',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia (Forage)',
    description:
      'Analyzed operational datasets, surfaced key business insights, and presented structured technical findings.',
    period: 'Verified on LinkedIn',
    icon: 'military_tech',
    accent: 'orange',
  },
  {
    id: 'cert-cloudblitz',
    kind: 'TRAINING',
    title: 'Cloud & DevOps Engineering',
    issuer: 'CloudBlitz, Wakad, Pune',
    description:
      'AWS, Linux, Docker, Kubernetes YAML, Helm Charts, Terraform, Jenkins & CI/CD debugging.',
    period: 'Jun 2026 – Dec 2026',
    icon: 'award',
    accent: 'gold',
  },
  {
    id: 'cert-hisan',
    kind: 'INTERNSHIP',
    title: 'Cloud Support Engineer',
    issuer: 'Hisan Labs Pvt Ltd',
    description:
      '6-month verified internship in cloud operations, Datadog monitoring, and incident triage.',
    period: 'Jun 2026 – Dec 2026',
    icon: 'verified_user',
    accent: 'orange',
  },
  {
    id: 'cert-ligand',
    kind: 'INTERNSHIP',
    title: 'MERN Stack Development',
    issuer: 'Ligand Software Solutions',
    description:
      'Certified full-stack engineering internship building CodeFusionX with Socket.io.',
    period: 'Feb 2026 – Apr 2026',
    icon: 'code_blocks',
    accent: 'gold',
  },
];
