import fs from 'fs';
import path from 'path';
import {
  projectsData,
  labsData,
  writeupsData,
  caseStudiesData,
  certificationsData,
  founderTimelineData,
  educationData,
  skillCategories,
  ajnetworksData,
  methodologyData,
  whySecurityFlow,
  securityPracticeData,
  labJournalData
} from '../src/libs/data';

const contentDir = path.join(__dirname, '../content');
if (!fs.existsSync(contentDir)) fs.mkdirSync(contentDir);

fs.writeFileSync(path.join(contentDir, 'engineering.json'), JSON.stringify({
  projects: projectsData,
  skills: skillCategories,
  education: educationData,
  timeline: founderTimelineData
}, null, 2));

fs.writeFileSync(path.join(contentDir, 'cybersecurity.json'), JSON.stringify({
  labs: labsData,
  writeups: writeupsData,
  methodology: methodologyData,
  whySecurity: whySecurityFlow,
  practice: securityPracticeData,
  journal: labJournalData
}, null, 2));

fs.writeFileSync(path.join(contentDir, 'ajnetworks.json'), JSON.stringify({
  caseStudies: caseStudiesData,
  ajnetworksInfo: ajnetworksData
}, null, 2));

fs.writeFileSync(path.join(contentDir, 'certifications.json'), JSON.stringify({
  certifications: certificationsData
}, null, 2));

console.log("Successfully extracted content to JSON files.");
