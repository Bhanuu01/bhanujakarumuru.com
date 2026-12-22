// Single source of truth for all three portfolio prototypes.
// Merged from the SDE and ML resumes. Edit here and every prototype updates.
window.PORTFOLIO = {
  name: 'Bhanuja Karumuru',
  first: 'Bhanuja',
  role: 'GPU kernels · LLM inference · backends',
  short: 'SDE · ML systems · inference',
  location: 'New York, NY',
  status: 'MS Computer Engineering @ NYU · graduating May 2027',
  intro: 'I build fast, reliable systems end to end: serverless backends for agentic AI at Amazon with 1M+ sessions in production, bit-exact Triton kernels that make Mixtral decode up to 3.38× faster, and distributed infrastructure that doesn\'t drop a single job.',
  contact: {
    email: 'bk3170@nyu.edu',
    linkedin: 'https://linkedin.com/in/bhanujakarumuru',
    github: 'https://github.com/Bhanuu01',
    // phone intentionally left off the public site; add it here if you want it shown
  },
  resumes: [
    { label: 'SDE resume', href: 'resume-sde.pdf' },
    { label: 'ML resume', href: 'resume-ml.pdf' }
  ],
  resumePage: 'resume.html', // the readable web version; the PDFs above are the downloads
  stats: [
    { v: '3.38×', l: 'faster MoE decode vs. stock' },
    { v: '10s → 1s', l: 'P95 session-list latency at Amazon' },
    { v: '1M+', l: 'agent sessions managed' },
    { v: '0', l: 'bits differ in 72,640 stress cases' }
  ],

  experience: [
    {
      id: 'amazon', org: 'Amazon', title: 'Software Development Engineer Intern', team: 'ML Infrastructure · BrandHub (Selection Monitoring)',
      where: 'Seattle, USA', when: 'Jun 2026 – Aug 2026', color: '#FF7A2F',
      gist: 'Built the session layer of a production agentic-AI platform from zero: 1M+ sessions, P95 list latency 10s → ~1s.',
      stack: ['Java', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'AWS CDK', 'Step Functions', 'Bedrock AgentCore', 'Strands SDK', 'React', 'TypeScript', 'CloudWatch'],
      metrics: [['1M+', 'session records'], ['10s → ~1s', 'P95 session-list latency'], ['3 GSIs', 'incl. a sparse index']],
      bullets: [
        'Owned the zero-to-one design of a session-management layer for a production LLM-powered agentic AI platform (Amazon Bedrock AgentCore + Strands SDK): persistent session metadata, lifecycle management and multi-agent workflow support across 1M+ session records.',
        'Built a serverless, auto-scaling backend with Java, AWS Lambda, API Gateway, DynamoDB and AWS CDK, with asynchronous persistence kept outside the LLM response path.',
        'Cut P95 session-list latency for heavy users from 10s+ to ~1s with a single-table DynamoDB design, 3 GSIs (including a sparse index) and cursor-based pagination instead of unbounded queries.',
        'Built multi-agent observability and execution controls (token usage, sub-agent activity, per-tool latency, configurable token budgets) across React/TypeScript, AWS Step Functions and CloudWatch, plus owner-scoped session naming, search and notifications for long-running bulk workflows within 30s.'
      ]
    },
    {
      id: 'salesup', org: 'Yellowlake Technologies', title: 'Software Development Engineer', team: 'SalesUp (B2B CRM) · promoted from SWE intern',
      where: 'Kolkata, India', when: 'Jul 2024 – Jul 2025', color: '#FFB547',
      gist: 'LLM email backend and Python microservices for a 50-client CRM: +40% throughput, −25% P99 latency.',
      reads: [['How moving work off the request path cut P99 latency 25%', 'https://bhanuu01.github.io/blog/backend-p99-latency-reduction/']],
      stack: ['Python', 'Flask', 'REST', 'RAG', 'Vector search', 'Docker', 'Jenkins', 'AWS'],
      metrics: [['+40%', 'API throughput'], ['−25%', 'P99 API latency'], ['+25%', 'email engagement'], ['−30%', 'release cycle time']],
      bullets: [
        'Built a production LLM-powered email campaign backend with retrieval-augmented generation, vector search, reranking and caching: +25% user engagement and 40% less manual campaign work, with no rise in per-email inference cost.',
        'Architected Python/Flask microservices and REST APIs for a high-concurrency B2B CRM serving 50+ clients, raising throughput 40% and cutting P99 API latency 25%.',
        'Built a concurrent task-scheduling and workflow-orchestration system with background workers, priority- and domain-aware routing, atomic updates and rate-limit-aware async processing.',
        'Containerized services with Docker and set up AWS-based Jenkins CI/CD with built-in security controls: zero-downtime releases and 30% shorter release cycles.'
      ]
    }
  ],

  research: [
    {
      id: 'arc', org: 'ARC Robotics · Team Ultraviolet (NYU VIP)', title: 'AI/ML Infrastructure & Computer Vision Researcher',
      where: 'New York, USA', when: 'Jan 2026 – Present', color: '#A7A8F0',
      bullets: ['ML infrastructure and computer-vision work for an NYU Tandon team building ground and aerial robots for the DJI RoboMaster competition, running vision-detection models on a ROS-based custom Linux stack.']
    },
    {
      id: 'lind', org: 'Secure Systems Lab, NYU', title: 'Graduate Research Contributor',
      where: 'New York, USA', when: 'Sep 2025 – May 2026', color: '#A7A8F0',
      bullets: ['Engineered kernel-level isolation and hypervisor-level privilege controls for LIND, a Linux security framework, reducing cross-VM attack surfaces in multi-tenant GPU training; implemented namespace confinement and sandboxing primitives in C.']
    }
  ],
  teaching: {
    title: 'Teaching Assistant, New York University', when: 'Sep 2026 – Present',
    short: 'TA for graduate GPU Architecture & Programming, Multicore Processors, OS and two HCI courses.',
    courses: ['GPU Architecture & Programming (CSCI-GA.3033-025)', 'Multicore Processors (CSCI-GA.3033-034)', 'Operating Systems (CSCI-GA.2250)', 'Human-Computer Interaction (CS-GY 6543)', 'Important Developments in HCI (CS-GY 9223)']
  },

  projects: [
    {
      id: 'moe', name: 'MoEHotspot', kind: 'gpu', color: '#FF7A2F',
      tagline: 'Bit-exact Triton MoE kernels for Mixtral-8x7B on H200',
      stack: ['Triton', 'PyTorch', 'CUDA Graphs', 'BF16'],
      metrics: [['1.31–3.38×', 'faster decode per token'], ['12–47%', 'less energy'], ['84–85%', 'of HBM peak'], ['0 / 72,640', 'cases differ in any bit']],
      bullets: [
        'Drop-in, bit-exact Triton replacement for Hugging Face\'s Mixtral MoE layer with a row-count dispatcher: fused per-route kernels (1–2 rows), expert-grouped gate+up+SwiGLU and down+combine kernels on a tile-parallel grid (3–128 rows), and CUDA-graph decode.',
        'Kept every output bit-identical by reproducing stock BF16 and SiLU rounding points and using an order-independent FP32 atomic top-2 combine; swept 1,400+ launch configs (all bitwise equal) and built an analytical H200 cost model to find the Triton-vs-stock crossover.',
        'Profiled per-stage kernel time and replaced an O(n²) all-pairs route sort (11–13% of each call at batch 96–128) with a stable counting sort.',
        'Decode is 1.31–3.38× faster than stock (batch 1–128), streaming expert weights at 84–85% of HBM peak vs. 42–52%; vLLM\'s fused MoE kernel takes 2–8% longer at batch 1–32.'
      ]
    },
    {
      id: 'fla', name: 'FusedLinearAttention', kind: 'gpu', color: '#FF7A2F', link: 'https://github.com/Bhanuu01/Fused-Linear-Attention',
      reads: [['Case study', 'https://bhanuu01.github.io/projects/fused-linear-attention/'], ['Profiling notes on H100', 'https://bhanuu01.github.io/blog/cuda-transformer-inference-notes/']],
      tagline: 'CUDA kernels fusing QKV projection + attention on H100',
      stack: ['CUDA C++', 'WMMA', 'BF16', 'Tensor Cores'],
      metrics: [['1.41×', 'vs. PyTorch SDPA at N=128'], ['1.22×', 'at N=64'], ['−54.6%', 'projected HBM reads']],
      bullets: [
        'Co-designed a three-kernel CUDA implementation fusing QKV projection with attention, tuning thread-block tiling, bank-conflict-free shared-memory layouts (65 KB per block, 2 resident blocks per SM) and SM occupancy.',
        'The best variant (warp-cooperative BF16 hybrid) measured 1.22× at N=64 and 1.41× at N=128 vs. PyTorch SDPA on the cuDNN/FlashAttention path.',
        'Built an analytical HBM-traffic model (up to 54.6% fewer reads for full fusion), a NumPy reference oracle and a WMMA benchmark harness; profiled the fully fused variant and traced its gap to Tensor Core underutilization.'
      ]
    },
    {
      id: 'ct', name: 'ClusterTriage', kind: 'ml', color: '#FFB547', link: 'https://github.com/Bhanuu01/clustertriage',
      tagline: 'Agents that find why GPU jobs failed or slowed, with the evidence to prove it',
      stack: ['Python', 'LLM agents', 'vLLM', 'Qwen2.5-14B', 'Slurm', 'Kubernetes', 'Prometheus', 'Docker', 'Helm'],
      metrics: [['97.8%', 'right cause in top 3'], ['15', 'root-cause categories'], ['0', 'unsafe actions taken'], ['~1¢', 'per incident on one GPU']],
      bullets: [
        'Root-cause analysis for failed and slow GPU training and inference jobs on Slurm and Kubernetes clusters: incidents arrive from Slurm, Kubernetes, Alertmanager or an API.',
        'A supervisor agent plans the investigation and sends log, metrics, configuration and knowledge specialists to gather evidence with 18 read-only tools, then names one of 15 root-cause categories citing the exact log lines and metrics.',
        'A separate verifier re-reads the cited evidence and answers "unknown" instead of guessing, handing the incident to a person.',
        'Proposed fixes are limited to the job in question and run only after a person approves; it runs on a self-served open model with every incident metered for time, tokens, cost and GPU energy.'
      ]
    },
    {
      id: 'flood', name: 'FloodIQ', kind: 'ml', color: '#FFB547', link: 'https://github.com/Bhanuu01/FloodIQ',
      tagline: 'Street-level flood replay and forecasting for New York City, in 3D',
      stack: ['Python', 'NumPy', 'three.js', 'Leaflet', 'USGS lidar', 'NYC Open Data'],
      metrics: [['15-day', 'street-level flood forecasts'], ['0.80', 'AUC vs. NYC flood maps'], ['83%', 'of 311 flood reports caught on the top 10% of streets'], ['4', 'NYC areas in 3D']],
      bullets: [
        'Pick a neighbourhood and a day: FloodIQ pulls the measured or forecast rain and runs a shallow-water flood simulation over USGS lidar terrain and real building footprints, with soil infiltration, sewer drainage, rivers and the harbour.',
        'Plays the storm back in 3D with every building at its real height, aerial imagery, moving water and the real 311 flood reports appearing as they were filed.',
        'A street risk model combines each street\'s 311 history, terrain and simulated depth to rank the blocks most likely to flood, and checks itself against NYC\'s stormwater flood maps and complaints from years it never saw.'
      ]
    },
    {
      id: 'face', name: 'Face Recognition', kind: 'backend', color: '#A7A8F0', link: 'https://github.com/Bhanuu01/Face_Recognition',
      tagline: 'Team project: doorbell-style face recognition, from camera frame to alert',
      stack: ['Python', 'FastAPI', 'Kafka', 'PostgreSQL', 'pgvector', 'Redis', 'MinIO', 'Docker'],
      metrics: [['pgvector', 'identity matching'], ['Kafka', 'queue absorbs bursts'], ['1 alert', 'per visit']],
      bullets: [
        'A camera posts frames to a FastAPI ingestion service that validates them, stores them in S3-compatible storage and queues them on Kafka, so bursts of uploads never block.',
        'A worker detects and embeds faces, matches identities in PostgreSQL with pgvector, and uses Redis voting windows and cooldowns so each visit, even with several people on video, sends one notification.',
        'Built in stages with end-to-end tests and failure drills; the same contracts run locally on Docker and on managed cloud services.'
      ]
    },
    {
      id: 'mlops', name: 'Deadline & Expiry Detection', kind: 'ml', color: '#FFB547', link: 'https://github.com/Bhanuu01/Datanauts-Intelligent-Deadline-Expiry-Detection',
      reads: [['Case study', 'https://bhanuu01.github.io/projects/deadline-detection-system/'], ['Pipeline design write-up', 'https://bhanuu01.github.io/blog/production-mlops-deadline-detection/']],
      tagline: 'MLOps pipeline that finds deadlines in legal documents',
      stack: ['BERT', 'RoBERTa', 'Python', 'MLflow', 'Ray Tune', 'Chameleon Cloud', 'Paperless-ngx'],
      metrics: [['BERT NER', 'temporal expressions'], ['RoBERTa', 'CUAD classifier'], ['autoscaling', 'queue-depth based']],
      bullets: [
        'Fine-tuned BERT NER for temporal-expression extraction and a RoBERTa classifier on CUAD legal documents, served inside Paperless-ngx.',
        'Asynchronous inference queuing with queue-depth-based worker autoscaling, a feedback-driven retraining loop, and observability dashboards for latency, event volume and correction rates in MLflow and Ray Tune.'
      ]
    },
    {
      id: 'lindp', name: 'LIND isolation', kind: 'research', color: '#8f90ff',
      tagline: 'Kernel and hypervisor isolation for multi-tenant GPU training',
      stack: ['C', 'Linux', 'Namespaces', 'Sandboxing'],
      metrics: [['C', 'sandboxing primitives'], ['VM', 'privilege controls']],
      bullets: ['Kernel-level isolation and hypervisor-level privilege controls for LIND (Secure Systems Lab, NYU), reducing cross-VM attack surfaces in multi-tenant GPU training via namespace confinement and sandboxing primitives in C.']
    }
  ],

  skills: [
    { g: 'Languages', items: ['Python', 'C/C++', 'CUDA C++', 'Java', 'TypeScript', 'JavaScript', 'Go', 'SQL', 'Bash', 'MATLAB', 'HTML/CSS'] },
    { g: 'GPU & inference', items: ['CUDA', 'Triton', 'CUDA Graphs', 'Mixture-of-Experts', 'Kernel optimization', 'Tensor Cores (WMMA)', 'BF16/FP16', 'Shared memory', 'Occupancy tuning', 'GPU profiling', 'Model serving'] },
    { g: 'AI/ML & agents', items: ['PyTorch', 'Hugging Face', 'Bedrock AgentCore', 'Strands SDK', 'LLM agents', 'RAG', 'Vector DBs', 'BERT', 'RoBERTa', 'LoRA/QLoRA', 'MLflow', 'Ray Tune'] },
    { g: 'Backend & distributed', items: ['Microservices', 'REST APIs', 'System design', 'Concurrency', 'Task scheduling', 'DynamoDB', 'PostgreSQL', 'Redis', 'Flask', 'FastAPI', 'Express.js', 'React'] },
    { g: 'Cloud & DevOps', items: ['AWS Lambda', 'API Gateway', 'Step Functions', 'CloudWatch', 'S3', 'EC2', 'CDK', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Linux', 'Git', 'pytest'] }
  ],

  // About panel: the route so far, newest stop first (from the "how I got here" story on the old site)
  about: {
    interests: ['LLM inference & serving', 'ML infrastructure', 'Distributed systems', 'Serverless backends'],
    quote: 'I walked away from a comfortable path once to chase a harder one. Turns out that\'s where I do my best work.',
    now: { t: 'Final year at NYU. Next stop: your team?', d: 'Bit-exact Triton MoE kernels on H200 · TA for GPU Architecture & Programming · open to full-time SDE, ML infra and GPU / inference roles from May 2027' },
    route: [
      ['2026', 'Amazon', 'SDE intern in Seattle: serverless backends for agentic AI, P95 session-list latency 10s → 1s.'],
      ['2025–27', 'NYU Tandon', 'MS Computer Engineering (GPA 3.778), to go deeper on the hardware–software boundary: memory hierarchy, kernels and what the profiler really shows.'],
      ['2024–25', 'SalesUp', 'Turned down a consulting offer for a startup: founders, clients, real budgets, and a P99 problem that turned out to be architecture, not code.'],
      ['2020–24', 'NIT Sikkim', 'B.Tech in ECE. A year of speech research with one professor became an IEEE paper and, later, a journal article.']
    ],
    hackathons: [['CogniChip', 'AI-guided RTL optimization'], ['FloodIQ', 'NYC flood-risk forecasting'], ['Mirror', 'Gemini-powered fashion finder']],
    life: [['🍜', 'trying new restaurants'], ['🏸', 'badminton (badly)'], ['🏋️', 'the gym'], ['☕', 'long talks with close friends']]
  },
  education: [
    { school: 'New York University', degree: 'MS in Computer Engineering', gpa: '3.778', where: 'New York, USA', when: 'Expected May 2027', note: 'GPU Architecture & Programming · High-Performance ML · Deep Learning · Efficient AI · Data Center & Cloud Computing · MLOps · Computer Systems & Architecture' },
    { school: 'NIT Sikkim', degree: 'B.Tech in Electronics and Communication Engineering', where: 'Sikkim, India', when: 'Dec 2020 – May 2024' }
  ],
  publicationsIndex: 'https://dblp.org/search?q=Bhanuja%20Karumuru', // every paper, indexed on dblp
  publicationsCode: 'https://github.com/Bhanuu01/Automatic-Speech-Severity-Classification',
  publicationsReads: [['Why dysarthric speech classification is mostly a data problem', 'https://bhanuu01.github.io/blog/dysarthric-speech-classification-notes/']],
  writing: { projects: 'https://bhanuu01.github.io/projects/', blog: 'https://bhanuu01.github.io/blog/' },
  publications: [
    { title: 'Fusion of Data Augmentation for Improved Dysarthria Severity Classification', venue: 'Journal of Signal Processing Systems (Springer)', year: '2026',
      detail: 'Vol. 98, article 28 · published 20 Apr 2026 · open access', authors: ['Paban Sapkota', 'Bhanuja Karumuru', 'Hemant Kumar Kathania', 'Sudarsana Reddy Kadiri'],
      link: 'https://link.springer.com/article/10.1007/s11265-026-01999-6', doi: '10.1007/s11265-026-01999-6',
      summary: ['Public dysarthric speech data is scarce, and recording people with dysarthria is hard. This paper fuses four augmentation methods (speaking rate, pitch, formant and vocal-tract length perturbation) to train better severity classifiers despite that gap.',
                'Starting from a neural-network baseline on MFCC features, we pick a stronger feature set, tune each augmentation on its own, then search for the best combination, in both speaker-dependent and speaker-independent setups. Fusing augmentations helps throughout: 42.86% and 12.22% relative gains on TORGO, and 18.78% and 5.29% on UA-Speech (speaker-dependent / speaker-independent).'] },
    { title: 'In-Domain Data Augmentation to Enhance Severity Level Classification of Dysarthria from Speech', venue: 'IEEE SPCOM 2024 (peer-reviewed international conference)', year: '2024',
      detail: 'International Conference on Signal Processing and Communications · Bangalore, India · pp. 1–5 · Jul 2024', authors: ['Bhanuja Karumuru', 'Paban Sapkota', 'Hemant Kathania'],
      link: 'https://ieeexplore.ieee.org/document/10631597', doi: '10.1109/SPCOM60851.2024.10631597',
      summary: ['A dysarthria severity classifier built for low-resource conditions, where little training audio exists. The baseline blends temporal, prosodic and spectral features with standard MFCCs to capture what makes dysarthric speech distinct.',
                'On top of it we compare four augmentation methods: speaking rate, pitch, formant and vocal-tract length perturbation (VTLP). Each lowers the classification error rate, with VTLP strongest on its own, and combining them gives a 42.86% relative improvement over the baseline.'] }
  ]
};
