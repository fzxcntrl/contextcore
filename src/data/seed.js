export const generateId = () => Math.random().toString(36).substr(2, 9);

const monthsAgo = (months) => {
  const d = new Date();
  d.setMonth(d.getMonth() - months);
  return d.toISOString();
};

export const scenarios = [
  {
    id: 'scenario-1',
    title: 'Invoice from Supplier XYZ',
    entity: 'Supplier XYZ',
    description: 'Received a ₹2,50,000 invoice. Need to check history before approving.',
    tags: ['invoice', 'quality', 'payment', 'logistics']
  },
  {
    id: 'scenario-2',
    title: 'Customer Support Escalation',
    entity: 'TechCorp Inc.',
    description: 'TechCorp Inc. is facing an integration issue. High priority customer.',
    tags: ['support', 'integration', 'relationship', 'behavioral']
  },
  {
    id: 'scenario-3',
    title: 'Emergency Chest Pain Presentation',
    entity: 'Patient — Rajesh Mehta',
    description: 'Patient ID: RM-4821 · Age 54 · High Risk',
    tags: ['cardiac', 'emergency', 'allergy', 'history']
  }
];

export const seedMemories = [
  // Supplier XYZ
  {
    id: generateId(),
    type: 'quality',
    entity: 'Supplier XYZ',
    content: 'Quality issue — 30% broken products in delivery.',
    timestamp: monthsAgo(4),
    weight: 0.85,
    tags: ['quality', 'defect', 'issue'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'logistics',
    entity: 'Supplier XYZ',
    content: 'Monsoon road damage at warehouse delayed shipping.',
    timestamp: monthsAgo(10),
    weight: 0.5,
    tags: ['logistics', 'delay', 'weather'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'payment',
    entity: 'Supplier XYZ',
    content: 'Payment dispute — claimed non-receipt of transfer.',
    timestamp: monthsAgo(8),
    weight: 0.6,
    tags: ['payment', 'dispute', 'finance'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'behavioral',
    entity: 'Supplier XYZ',
    content: 'Seasonal pattern — quality consistently drops March–May.',
    timestamp: monthsAgo(24),
    weight: 0.9,
    tags: ['quality', 'seasonal', 'pattern'],
    isEvergreen: true
  },
  {
    id: generateId(),
    type: 'payment',
    entity: 'Supplier XYZ',
    content: 'Early payment discount — 2% discount applied if paid within 10 days.',
    timestamp: monthsAgo(15),
    weight: 0.75,
    tags: ['payment', 'discount', 'terms'],
    isEvergreen: true
  },
  {
    id: generateId(),
    type: 'logistics',
    entity: 'Supplier XYZ',
    content: 'Recent good delivery — on-time, full quality.',
    timestamp: monthsAgo(1),
    weight: 0.95,
    tags: ['logistics', 'quality', 'positive'],
    isEvergreen: false
  },

  // TechCorp Inc.
  {
    id: generateId(),
    type: 'relationship',
    entity: 'TechCorp Inc.',
    content: 'Contract renewal — ₹50L renewed, mentioned competitors during negotiation.',
    timestamp: monthsAgo(2),
    weight: 0.9,
    tags: ['contract', 'renewal', 'competitor'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'quality',
    entity: 'TechCorp Inc.',
    content: 'Past integration issue — resolved in 48hrs, customer was frustrated.',
    timestamp: monthsAgo(6),
    weight: 0.7,
    tags: ['integration', 'issue', 'frustration'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'behavioral',
    entity: 'TechCorp Inc.',
    content: 'API usage spike — 300% increase in API calls last quarter.',
    timestamp: monthsAgo(3),
    weight: 0.85,
    tags: ['api', 'usage', 'growth'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'relationship',
    entity: 'TechCorp Inc.',
    content: 'CTO preference — strongly prefers technical deep-dives over marketing pitches.',
    timestamp: monthsAgo(18),
    weight: 0.8,
    tags: ['preference', 'cto', 'technical'],
    isEvergreen: true
  },
  {
    id: generateId(),
    type: 'relationship',
    entity: 'TechCorp Inc.',
    content: 'SLA breach risk — previous near-breach of SLA terms.',
    timestamp: monthsAgo(9),
    weight: 0.55,
    tags: ['sla', 'risk', 'support'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'behavioral',
    entity: 'TechCorp Inc.',
    content: 'Positive feedback — praised our support team for prompt response.',
    timestamp: monthsAgo(3),
    weight: 0.65,
    tags: ['feedback', 'positive', 'support'],
    isEvergreen: false
  },

  // Patient — Rajesh Mehta
  {
    id: generateId(),
    type: 'allergy',
    entity: 'Patient — Rajesh Mehta',
    content: 'Patient has documented severe allergic reaction to Penicillin — anaphylaxis recorded during 2019 hospitalization. Avoid all beta-lactam antibiotics.',
    timestamp: monthsAgo(60),
    weight: 1.0,
    tags: ['allergy', 'medication', 'critical'],
    isEvergreen: true
  },
  {
    id: generateId(),
    type: 'diagnosis',
    entity: 'Patient — Rajesh Mehta',
    content: 'Diagnosed with mild atrial fibrillation in March 2023. Prescribed Metoprolol 25mg daily. Patient reported occasional palpitations but no hospitalizations since.',
    timestamp: monthsAgo(14),
    weight: 0.88,
    tags: ['cardiac', 'arrhythmia', 'medication'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'diagnosis',
    entity: 'Patient — Rajesh Mehta',
    content: 'Type 2 diabetes confirmed since 2020. HbA1c last recorded at 8.1% (February 2025) — poorly controlled. On Metformin 500mg twice daily.',
    timestamp: monthsAgo(3),
    weight: 0.92,
    tags: ['diabetes', 'blood-sugar', 'chronic'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'event',
    entity: 'Patient — Rajesh Mehta',
    content: 'ER visit in September 2024 for chest pain — ruled out MI, diagnosed as GERD-related. Discharged after 6 hours with Pantoprazole prescription. Patient did not follow up with cardiologist as advised.',
    timestamp: monthsAgo(8),
    weight: 0.85,
    tags: ['cardiac', 'chest-pain', 'ER', 'non-compliance'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'lifestyle',
    entity: 'Patient — Rajesh Mehta',
    content: 'Former smoker — 20 pack-year history. Quit in 2021. Elevated cardiovascular risk due to smoking history. Lung function tests showed mild COPD markers in 2022.',
    timestamp: monthsAgo(36),
    weight: 0.78,
    tags: ['lifestyle', 'cardiac-risk', 'COPD'],
    isEvergreen: true
  },
  {
    id: generateId(),
    type: 'diagnosis',
    entity: 'Patient — Rajesh Mehta',
    content: 'Hypertension since 2018. Currently on Amlodipine 5mg. BP consistently recorded above 145/90 in last 3 visits despite medication. Cardiologist follow-up missed twice.',
    timestamp: monthsAgo(2),
    weight: 0.94,
    tags: ['hypertension', 'cardiac-risk', 'non-compliance'],
    isEvergreen: false
  },
  {
    id: generateId(),
    type: 'family-history',
    entity: 'Patient — Rajesh Mehta',
    content: 'Father died of myocardial infarction at age 58. Elder brother underwent bypass surgery at 52. Strong hereditary cardiac risk pattern.',
    timestamp: monthsAgo(72),
    weight: 0.82,
    tags: ['family-history', 'cardiac-risk', 'hereditary'],
    isEvergreen: true
  },
  {
    id: generateId(),
    type: 'lab-result',
    entity: 'Patient — Rajesh Mehta',
    content: 'Blood panel from April 2025 — LDL: 168 mg/dL (high), HDL: 38 mg/dL (low), Triglycerides: 210 mg/dL (borderline high). Troponin not recently tested.',
    timestamp: monthsAgo(1),
    weight: 0.96,
    tags: ['lab', 'cardiac-risk', 'cholesterol'],
    isEvergreen: false
  }
];

export const getAgeInMonths = (timestamp) => {
  const diffTime = Math.abs(new Date() - new Date(timestamp));
  return diffTime / (1000 * 60 * 60 * 24 * 30.44);
};

export const getMemoryStatus = (memory) => {
  const age = getAgeInMonths(memory.timestamp);
  if (age < 3) return 'fresh';
  if (age <= 12) return 'stale';
  return 'archived';
};

export const calculateScore = (memory, scenarioTags) => {
  let recencyScore = 0;
  if (memory.isEvergreen) {
    recencyScore = 1.0;
  } else {
    const age = getAgeInMonths(memory.timestamp);
    if (age < 3) {
      recencyScore = 1.0 - (age / 3) * 0.2; // 0.8 to 1.0
    } else if (age <= 12) {
      recencyScore = 0.8 - ((age - 3) / 9) * 0.4; // 0.4 to 0.8
    } else {
      recencyScore = Math.max(0.1, 0.4 - ((age - 12) / 24) * 0.3); // 0.1 to 0.4
    }
  }

  const relationalScore = memory.weight;

  let semanticTagMatch = 0;
  if (scenarioTags && scenarioTags.length > 0) {
    const matches = memory.tags.filter(t => scenarioTags.includes(t)).length;
    semanticTagMatch = Math.min(1.0, matches / 2); // 2 matches = 1.0
  } else {
      // fallback tag match score
      semanticTagMatch = 0.5;
  }

  const score = (recencyScore * 0.4) + (relationalScore * 0.4) + (semanticTagMatch * 0.2);
  
  return {
    total: score.toFixed(2),
    recency: (recencyScore * 0.4).toFixed(2),
    relational: (relationalScore * 0.4).toFixed(2),
    semantic: (semanticTagMatch * 0.2).toFixed(2),
    recencyRaw: recencyScore,
    relationalRaw: relationalScore,
    semanticRaw: semanticTagMatch
  };
};

export const generateDecision = (scenario, topMemories) => {
  if (topMemories.length === 0) return "No sufficient context available.";
  
  if (scenario.entity === 'Supplier XYZ') {
    const hasQualityIssues = topMemories.some(m => m.content.toLowerCase().includes('quality issue') || m.content.toLowerCase().includes('broken'));
    const hasDiscount = topMemories.some(m => m.content.toLowerCase().includes('discount'));
    
    if (hasQualityIssues) {
      return "Hold invoice for quality inspection due to past defects. Notify procurement team.";
    } else if (hasDiscount) {
      return "Approve invoice immediately to capture 2% early payment discount.";
    }
    return "Approve invoice. Standard processing.";
  } else if (scenario.entity === 'TechCorp Inc.') {
    const prefersTechnical = topMemories.some(m => m.content.toLowerCase().includes('cto preference') || m.content.toLowerCase().includes('technical'));
    const pastIssue = topMemories.some(m => m.content.toLowerCase().includes('frustrated') || m.content.toLowerCase().includes('sla'));
    
    if (prefersTechnical && pastIssue) {
      return "Assign L3 Engineer immediately. Provide a detailed technical RCA to the CTO to rebuild trust.";
    }
    return "Escalate to priority support queue based on contract value and recent API growth.";
  } else if (scenario.entity === 'Patient — Rajesh Mehta') {
    return "High cardiac risk patient. Do NOT administer Penicillin or beta-lactam antibiotics (severe allergy on record). Priority: run ECG and Troponin test immediately given arrhythmia history, uncontrolled hypertension, and strong family cardiac history. Consult cardiology before discharge. Flag poor medication compliance for follow-up.";
  }
  
  return "Proceed with standard business operations.";
};
