/**
 * ============================================================================
 * PORTFOLIO DATA — Chỉnh sửa toàn bộ nội dung website tại duy nhất file này.
 * Mọi con số thống kê (số bài báo, số Q1, số lượt peer review...) sẽ tự động tính.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    shortName: 'Phi Ta',
    fullName: 'Ta Cong Phi',
    monogram: 'PT',
    location: 'Ho Chi Minh City, Vietnam',
    badge: 'M.Sc. Student in Computer Science · AI Researcher',
    // Đặt ảnh chân dung tại assets/images/avatar.jpg (hoặc dán link ảnh công khai)
    avatarPath: 'assets/images/avatar.jpg',
    email: 'kv.phitc@hcmue.edu.vn',
    orcidId: '0009-0006-1642-0298',
    orcidUrl: 'https://orcid.org/0009-0006-1642-0298',
    scholarUrl: 'https://scholar.google.com/citations?user=9GZ8_9EAAAAJ&hl=en',
    links: {
      vitaLab: 'https://vitalab.hcmue.edu.vn/',
      fitHcmue: 'https://fit.hcmue.edu.vn/',
      hcmue: 'https://hcmue.edu.vn/',
      uit: 'https://en.uit.edu.vn/',
      supervisorHien: 'https://scholar.google.com/citations?user=ddyBSkoAAAAJ&hl=en',
      supervisorHung: 'https://fit.hcmue.edu.vn/people/nguyen-viet-hung'
    },
    bscThesisScore: '10/10'
  },

  researchInterests: [
    {
      title: 'AI in Healthcare',
      icon: 'heart-pulse',
      description: 'Domain knowledge-enhanced deep learning and sentiment-contextual models for depression and mental health risk detection on social media.'
    },
    {
      title: 'Affective Computing',
      icon: 'smile',
      description: 'Contrastive representation learning, attention mechanisms for context-aware emotion recognition, and multimodal engagement modeling.'
    },
    {
      title: 'Action Recognition',
      icon: 'activity',
      description: 'Hierarchical multimodal cross-interactive learning, skeleton tracking, and benchmark datasets for early school violence recognition.'
    },
    {
      title: 'Data Mining',
      icon: 'database',
      description: 'Social media text mining, hybrid recommendation systems, risk analysis on large-scale customer datasets, and feature engineering.'
    }
  ],

  publications: [
    {
      id: 'pub-1',
      type: 'journal',
      year: 2026,
      title: 'Hierarchical Multimodal Cross-Interactive Learning for School Violence Detection',
      authors: ['Khanh Ngo', 'Phi Ta', 'Nha Tran', 'Hien D. Nguyen', 'Hung Nguyen'],
      venue: 'Applied Soft Computing, 115657',
      badge: 'Q1 Scopus · SCIE',
      isQ1: true,
      badgeStyle: 'bg-accentSoft text-accent border-blue-200',
      topics: ['Action Recognition']
    },
    {
      id: 'pub-2',
      type: 'journal',
      year: 2026,
      title: 'Contrastive Context-aware Emotion Recognition: A Multimodal Framework for Learning Contextualized Emotional Representations',
      authors: ['Nha Tran', 'Tri Le', 'Phi Ta', 'Hien D. Nguyen', 'Hung Nguyen'],
      venue: 'Neurocomputing, 133237',
      badge: 'Q1 Scopus · SCIE',
      isQ1: true,
      badgeStyle: 'bg-accentSoft text-accent border-blue-200',
      topics: ['Affective Computing']
    },
    {
      id: 'pub-3',
      type: 'journal',
      year: 2026,
      title: 'Attention mechanisms for context-aware emotion recognition',
      authors: ['Hung Nguyen', 'Nha Tran', 'Minh Nguyen', 'Phi Ta', 'Hien D. Nguyen'],
      venue: 'CCF Transactions on Pervasive Computing and Interaction, 1–17',
      badge: 'Q2 Scopus · ESCI',
      isQ1: false,
      badgeStyle: 'bg-subtle text-ink border-line',
      topics: ['Affective Computing']
    },
    {
      id: 'pub-4',
      type: 'journal',
      year: 2025,
      title: 'Hybrid contextual and sentiment-based machine learning model for identifying depression risk in social media',
      authors: ['Nha Tran', 'Phi Ta', 'Hung Nguyen', 'Hien D. Nguyen', 'Anh C. Le'],
      venue: 'Expert Systems with Applications, 291, 128505',
      badge: 'Q1 Scopus · SCIE',
      isQ1: true,
      badgeStyle: 'bg-accentSoft text-accent border-blue-200',
      topics: ['AI in Healthcare', 'Data Mining']
    },
    {
      id: 'pub-5',
      type: 'journal',
      year: 2025,
      title: 'Detecting signs of depression on social media: A machine learning analysis and evaluation',
      authors: ['Phi Ta', 'Nha Tran', 'Hung Nguyen', 'Hien D. Nguyen'],
      venue: 'Sustainable Futures, 100827',
      badge: 'Q1 Scopus · ESCI',
      isQ1: true,
      badgeStyle: 'bg-accentSoft text-accent border-blue-200',
      topics: ['AI in Healthcare', 'Data Mining']
    },
    {
      id: 'pub-6',
      type: 'conference',
      year: 2026,
      title: 'Ordinal-Aware Multimodal Engagement Recognition for Collaborative Learning',
      authors: ['Nha Tran', 'Dat Ly', 'Phi Ta', 'Hung Nguyen', 'Hien D. Nguyen'],
      venue: 'Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV 2026), pp. 2424–2433',
      badge: 'Rank A',
      isQ1: false,
      badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      topics: ['Affective Computing']
    },
    {
      id: 'pub-7',
      type: 'conference',
      year: 2026,
      title: 'UE-E2V: A Dataset Toward Early Violence Recognition in School Environments',
      authors: ['Nha Tran', 'Khanh Ngo', 'Diem Duong', 'Nhan Phung', 'Phi Ta', 'Vinh Ai Quoc Le', 'Vuong T. Pham', 'Tai Huynh', 'Hung Nguyen', 'Hien D. Nguyen'],
      venue: 'Applied Track – IEEE International Conference on Data Mining (IEEE ICDM 2026)',
      badge: 'In Press',
      isQ1: false,
      badgeStyle: 'bg-amber-50 text-amber-800 border-amber-200',
      topics: ['Action Recognition', 'Data Mining']
    },
    {
      id: 'pub-8',
      type: 'conference',
      year: 2026,
      title: 'Mental Health Risk Detection from Vietnamese Social Media Texts',
      authors: ['Phuong Tran', 'Phi Ta', 'Thanh Nguyen', 'Huyen Le', 'Nha Tran', 'Hung Nguyen'],
      venue: 'International Conference on Autonomous Machine Intelligence (AMI 2026)',
      badge: 'In Press',
      isQ1: false,
      badgeStyle: 'bg-amber-50 text-amber-800 border-amber-200',
      topics: ['AI in Healthcare', 'Data Mining']
    }
  ],

  peerReviews: [
    { journal: 'Cluster Computing', count: 1 },
    { journal: 'Discover Artificial Intelligence', count: 2 },
    { journal: 'Discover Computing', count: 1 },
    { journal: 'Scientific Reports', count: 1 },
    { journal: 'Social Network Analysis and Mining', count: 1 }
  ],

  experience: [
    {
      period: 'Jul 2025 – Present',
      isCurrent: true,
      orgHtml: '<a href="https://fit.hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">Faculty of Information Technology</a> &amp; <a href="https://vitalab.hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">VITA Lab</a>',
      subOrgHtml: '<a href="https://hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="hover:text-accent hover:underline">Ho Chi Minh City University of Education (HCMUE)</a>',
      role: 'Senior Research Assistant & Teaching Assistant',
      bulletsHtml: [
        'Conduct deep learning research on emotion recognition, depression risk detection, and human action recognition at <a href="https://vitalab.hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">VITA Lab</a>.',
        'Support undergraduate Computer Science courses at <a href="https://fit.hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">FIT – HCMUE</a> through preparing teaching materials, guiding lab sessions, and mentoring students.'
      ]
    },
    {
      period: 'Sep 2024 – Jun 2025',
      isCurrent: false,
      orgHtml: 'PASTAL Co., Ltd.',
      subOrgHtml: 'Ho Chi Minh City, Vietnam',
      role: 'AI Researcher',
      bulletsHtml: [
        'Researched and evaluated recommendation system models — including collaborative filtering, content-based filtering, and hybrid approaches — to improve user personalization.',
        'Contributed to digital product solutions, aligning applied machine learning workflows with startup business objectives.'
      ]
    },
    {
      period: 'Mar 2024 – Jun 2024',
      isCurrent: false,
      orgHtml: 'BrightChamps',
      subOrgHtml: 'EdTech · Remote / HCMC',
      role: 'Coding Educator',
      bulletsHtml: [
        'Designed and delivered interactive lessons in Python, C++, Scratch, and Generative AI for students aged 7–18 with hands-on projects and real-time debugging.',
        'Authored tailored learning materials and coding exercises supporting individualized student progression.'
      ]
    }
  ],

  education: [
    {
      period: 'Aug 2026 – Present',
      isCurrent: true,
      institutionHtml: '<a href="https://en.uit.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">University of Information Technology (UIT), VNU-HCM</a>',
      subInstitutionHtml: '',
      degree: 'M.Sc. in Computer Science',
      gpa: '',
      thesis: 'Domain Knowledge-Enhanced Deep Learning for Mental Disorder Risk Detection on Social Media.',
      thesisScore: '',
      supervisorsHtml: '<a href="https://scholar.google.com/citations?user=ddyBSkoAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer" class="academic-link ml-1">Assoc. Prof. Nguyen Dinh Hien</a> &amp; <a href="https://fit.hcmue.edu.vn/people/nguyen-viet-hung" target="_blank" rel="noopener noreferrer" class="academic-link">Dr. Nguyen Viet Hung</a>'
    },
    {
      period: 'Sep 2021 – Jun 2025',
      isCurrent: false,
      institutionHtml: '<a href="https://hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">Ho Chi Minh City University of Education (HCMUE)</a>',
      subInstitutionHtml: '<a href="https://fit.hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="hover:text-accent hover:underline">Faculty of Information Technology</a>',
      degree: 'B.Sc. in Computer Science',
      gpa: 'GPA: 3.56 / 4.00',
      thesis: 'School Violence Recognition through Integrated Action and Contextual Analysis',
      thesisScore: 'Score: 10/10',
      supervisorsHtml: ''
    }
  ],

  awards: [
    {
      title: "Master's Admission Merit Scholarship",
      date: 'Oct 2026',
      highlight: true,
      orgHtml: '<a href="https://en.uit.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">UIT, VNU-HCM</a>',
      description: "Awarded for outstanding research achievements upon admission to the Master's program in Computer Science."
    },
    {
      title: 'Incentive Scholarship',
      date: 'May 2025',
      highlight: false,
      orgHtml: '<a href="https://hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">HCMUE</a>',
      description: 'Awarded for outstanding academic performance and active involvement in scientific research.'
    },
    {
      title: '2nd Place · Student Scientific Research Award',
      date: 'May 2024',
      highlight: false,
      orgHtml: '<a href="https://fit.hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">Faculty of Information Technology – HCMUE</a>',
      description: 'Developed a depression detection model combining linguistic features, sentiment analysis, and contextual understanding of social media content.'
    },
    {
      title: 'Selected Finalist · ISODS Competition',
      date: 'Nov 2023',
      highlight: false,
      orgHtml: 'International Society of Data Scientists',
      description: 'Conducted risk analysis on 25,000 labeled customer tweets for CVS Health to identify drivers affecting brand competitiveness.'
    },
    {
      title: '2nd Place · Student Scientific Research Award',
      date: 'May 2023',
      highlight: false,
      orgHtml: '<a href="https://fit.hcmue.edu.vn/" target="_blank" rel="noopener noreferrer" class="academic-link">Faculty of Information Technology – HCMUE</a>',
      description: 'Developed a school violence detection system integrating human skeleton tracking with LSTM-based movement analysis.'
    }
  ],

  skills: {
    corePipeline: [
      'Data Preprocessing',
      'Exploratory Data Analysis (EDA)',
      'Feature Engineering',
      'Deep Learning & ML Modeling',
      'Multimodal Fusion',
      'Recommendation Systems'
    ],
    libraries: [
      { name: 'Python', primary: true },
      { name: 'PyTorch', primary: false },
      { name: 'TensorFlow', primary: false },
      { name: 'Hugging Face', primary: false },
      { name: 'OpenCV', primary: false },
      { name: 'NLTK', primary: false },
      { name: 'Pandas', primary: false },
      { name: 'NumPy', primary: false },
      { name: 'Matplotlib', primary: false },
      { name: 'C++', primary: false }
    ]
  }
};
