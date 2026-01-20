const { evaluateProject } = require('./backend/utils/evaluationService');

console.log('=== TESTING IMPROVED EVALUATION ALGORITHM ===\n');

// Test 1: Simple Beginner Project
console.log('TEST 1: Simple Beginner Project');
const beginnerProject = evaluateProject(
  ['React', 'Node.js'],
  'A simple todo list application that allows users to create, read, update and delete tasks.',
  'Basic CRUD operations. No tests or documentation.'
);
console.log('Result:', beginnerProject);
console.log('Expected: Beginner/40-50%\n');

// Test 2: Intermediate Project
console.log('TEST 2: Intermediate Project');
const intermediateProject = evaluateProject(
  ['React', 'Node.js', 'MongoDB', 'Express', 'Docker'],
  'An e-commerce platform with user authentication, product catalog, shopping cart, and order management. Supports multiple payment gateways.',
  'Includes unit tests with Jest. Well documented with README and API documentation. Error handling implemented with try-catch blocks. Logging using Winston. Input validation with Joi.'
);
console.log('Result:', intermediateProject);
console.log('Expected: Intermediate/45-65%\n');

// Test 3: Advanced Project
console.log('TEST 3: Advanced Project');
const advancedProject = evaluateProject(
  ['React', 'Next.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
  'A distributed microservices-based real-time analytics platform that processes millions of events per day. Includes real-time dashboard, data warehousing, and predictive analytics.',
  'Comprehensive test suite with Jest and E2E tests. Extensive API documentation. Advanced error handling with custom error classes. Centralized logging with ELK stack. Input validation using Zod. Implements caching strategy with Redis. Docker containerized. Kubernetes orchestration. Security-focused with JWT and OAuth2. High availability with failover mechanisms.'
);
console.log('Result:', advancedProject);
console.log('Expected: Advanced/65-85%\n');

// Test 4: Professional Project
console.log('TEST 4: Professional/Enterprise Project');
const professionalProject = evaluateProject(
  ['React', 'Next.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'Redis', 'Elasticsearch', 'Docker', 'Kubernetes', 'GraphQL', 'Microservices', 'AI/ML'],
  'An enterprise-grade SaaS platform for AI-powered business intelligence. Processes petabyte-scale data with real-time streaming, ML-based predictions, and advanced visualization. Multi-tenant architecture with complete isolation.',
  'Full test coverage with Jest, Cypress, and performance tests. Comprehensive documentation including API specs, architecture docs, and deployment guides. Advanced error handling with Sentry integration. Sophisticated logging and monitoring with Prometheus and Grafana. Input validation and sanitization. Implemented caching layers at multiple levels. Fully containerized and orchestrated with Kubernetes. SSL/TLS encryption. OAuth2 and SSO integration. Advanced security measures. High availability and disaster recovery setup.'
);
console.log('Result:', professionalProject);
console.log('Expected: Professional/85-100%\n');

// Test 5: No Tech Stack
console.log('TEST 5: No Tech Stack Specified');
const noTechProject = evaluateProject(
  [],
  'A simple application.',
  'No additional notes.'
);
console.log('Result:', noTechProject);
console.log('Expected: Beginner/<45%\n');
