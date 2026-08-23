const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '../src/libs/data.tsx');
let content = fs.readFileSync(dataFile, 'utf8');

// Strip imports and types
content = content.replace(/import .* from ".*";/g, '');
content = content.replace(/import type {[^}]*} from ".*";/g, '');
content = content.replace(/as const;/g, ';');
content = content.replace(/: \w+\[\] =/g, ' =');
content = content.replace(/: readonly string\[\]/g, '');

// Map the image variables to string paths
const imageMap = {
  projectImg1: '"/assets/logistics.png"',
  greenremedies: '"/assets/greenremedies.png"',
  projectImg2: '"/assets/audiophile.png"',
  projectImg3: '"/assets/crappo.png"',
  projectImg4: '"/assets/foodex.png"',
  projectImg5: '"/assets/compressed/sirigurusinghsabha.png"',
  compressedImg1: '"/assets/compressed/logisticsBlur.jpg"',
  compressedImg2: '"/assets/compressed/audiophile.jpg"',
  compressedImg3: '"/assets/compressed/crappo.jpg"',
  compressedImg4: '"/assets/compressed/foodex.jpg"',
  compressedImg5: '"/assets/compressed/sirigurusinghsabha.png"',
  projectImg6: '"/assets/compressed/racnyali.png"',
  projectImg7: '"/assets/compressed/bli.png"'
};

for (const [key, value] of Object.entries(imageMap)) {
  const regex = new RegExp(`(?<=:\\s*)${key}(?=\\s*[,}])`, 'g');
  content = content.replace(regex, value);
}

// Write the transformed content to a temporary JS file
const tempFile = path.join(__dirname, 'temp_data.js');
const scriptContent = `
${content.replace(/export const /g, 'const ')}

module.exports = {
  engineeringProjectsData: typeof engineeringProjectsData !== 'undefined' ? engineeringProjectsData : [],
  cybersecurityProjectsData: typeof cybersecurityProjectsData !== 'undefined' ? cybersecurityProjectsData : [],
  cybersecurityLabsData: typeof cybersecurityLabsData !== 'undefined' ? cybersecurityLabsData : [],
  cybersecurityWriteupsData: typeof cybersecurityWriteupsData !== 'undefined' ? cybersecurityWriteupsData : [],
  ajnetworksCaseStudiesData: typeof ajnetworksCaseStudiesData !== 'undefined' ? ajnetworksCaseStudiesData : [],
  certificationsData: typeof certificationsData !== 'undefined' ? certificationsData : [],
  timelineData: typeof timelineData !== 'undefined' ? timelineData : [],
  educationData: typeof educationData !== 'undefined' ? educationData : [],
  skillsData: typeof skillsData !== 'undefined' ? skillsData : [],
};
`;

fs.writeFileSync(tempFile, scriptContent);

// Require the temp file and write JSONs
try {
  const data = require('./temp_data.js');
  
  const contentDir = path.join(__dirname, '../content');
  if (!fs.existsSync(contentDir)) fs.mkdirSync(contentDir);
  
  fs.writeFileSync(path.join(contentDir, 'engineering.json'), JSON.stringify({
    projects: data.engineeringProjectsData,
    skills: data.skillsData,
    education: data.educationData,
    timeline: data.timelineData
  }, null, 2));

  fs.writeFileSync(path.join(contentDir, 'cybersecurity.json'), JSON.stringify({
    projects: data.cybersecurityProjectsData,
    labs: data.cybersecurityLabsData,
    writeups: data.cybersecurityWriteupsData
  }, null, 2));

  fs.writeFileSync(path.join(contentDir, 'ajnetworks.json'), JSON.stringify({
    caseStudies: data.ajnetworksCaseStudiesData
  }, null, 2));

  fs.writeFileSync(path.join(contentDir, 'certifications.json'), JSON.stringify({
    certifications: data.certificationsData
  }, null, 2));

  console.log("Successfully extracted content to JSON files.");
} catch (e) {
  console.error("Failed to extract:", e);
} finally {
  if (fs.existsSync(tempFile)) {
    fs.unlinkSync(tempFile);
  }
}
