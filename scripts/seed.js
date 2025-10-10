const fs = require('fs');
const path = require('path');

// Import the portfolio service functions
// Note: This is a Node.js script, so we need to handle the import differently
// We'll create a simple script that uses fetch to call the API endpoints

const PORTFOLIO_DATA_PATH = path.join(__dirname, '../src/data/portfolio.json');

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    // Read the portfolio data
    const portfolioData = JSON.parse(fs.readFileSync(PORTFOLIO_DATA_PATH, 'utf8'));

    // Seed profile
    console.log('Seeding profile...');
    await seedProfile(portfolioData.profile);

    // Seed contact
    console.log('Seeding contact...');
    await seedContact(portfolioData.contact);

    // Seed skills
    console.log('Seeding skills...');
    for (const skill of portfolioData.skills) {
      await seedSkill(skill);
    }

    // Seed education
    console.log('Seeding education...');
    for (const education of portfolioData.education) {
      await seedEducation(education);
    }

    // Seed experiences
    console.log('Seeding experiences...');
    for (const experience of portfolioData.experiences) {
      await seedExperience(experience);
    }

    // Seed projects
    console.log('Seeding projects...');
    for (const project of portfolioData.projects) {
      await seedProject(project);
    }

    console.log('Database seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

async function makeRequest(endpoint, method = 'POST', data = null) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const url = `${baseUrl}/api/portfolio${endpoint}`;

  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

async function seedProfile(profile) {
  const profileData = {
    name: profile.name,
    title: profile.title,
    photo_url: profile.photoUrl,
    about: profile.about,
    location: profile.location,
    email: profile.email
  };

  await makeRequest('/profile', 'PUT', profileData);
}

async function seedContact(contact) {
  const contactData = {
    linkedin: contact.linkedin,
    github: contact.github,
    facebook: contact.facebook,
    instagram: contact.instagram,
    whatsapp: contact.whatsapp,
    email: contact.email
  };

  await makeRequest('/contact', 'PUT', contactData);
}

async function seedSkill(skill) {
  const skillData = {
    name: skill.name,
    category: skill.category,
    level: skill.level
  };

  await makeRequest('/skills', 'POST', skillData);
}

async function seedEducation(education) {
  const educationData = {
    institution: education.institution,
    degree: education.degree,
    field: education.field,
    start_date: education.startDate,
    end_date: education.endDate,
    description: education.description,
    location: education.location
  };

  await makeRequest('/education', 'POST', educationData);
}

async function seedExperience(experience) {
  const experienceData = {
    company: experience.company,
    position: experience.position,
    start_date: experience.startDate,
    end_date: experience.endDate,
    description: experience.description,
    technologies: experience.technologies,
    location: experience.location
  };

  await makeRequest('/experience', 'POST', experienceData);
}

async function seedProject(project) {
  const projectData = {
    title: project.title,
    description: project.description,
    long_description: project.longDescription,
    type: project.type,
    technologies: project.technologies,
    github_url: project.githubUrl,
    live_url: project.liveUrl,
    image_url: project.imageUrl,
    featured: project.featured,
    start_date: project.startDate,
    end_date: project.endDate
  };

  await makeRequest('/projects', 'POST', projectData);
}

// Run the seeding script
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };