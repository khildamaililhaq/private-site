import { supabase, TABLES, handleSupabaseError, handleSupabaseSuccess } from '../lib/supabase';
import { PortfolioData, Profile, Contact, Skill, Education, Experience, Project } from '../types';

// Utility functions for key transformation
function snakeToCamel(str: string): string {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
}

function camelToSnake(str: string): string {
  return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
}

function transformKeys(obj: any, transformFn: (key: string) => string): any {
  if (obj === null || obj === undefined) return obj;
  if (Array.isArray(obj)) return obj.map(item => transformKeys(item, transformFn));
  if (typeof obj !== 'object') return obj;

  const transformed: any = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      transformed[transformFn(key)] = transformKeys(obj[key], transformFn);
    }
  }
  return transformed;
}

function dbToFrontend<T>(data: any): T {
  return transformKeys(data, snakeToCamel) as T;
}

function frontendToDb(data: any): any {
  return transformKeys(data, camelToSnake);
}

// Profile operations
export async function getProfile(): Promise<Profile | null> {
  try {
    const { data, error } = await supabase
      .from(TABLES.PROFILE)
      .select('*')
      .single();

    if (error) {
      console.error('Error fetching profile:', error);
      return null;
    }

    return dbToFrontend<Profile>(data);
  } catch (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
}

export async function updateProfile(profile: Profile): Promise<boolean> {
  try {
    const dbData = frontendToDb(profile);
    const { error } = await supabase
      .from(TABLES.PROFILE)
      .upsert({
        ...dbData,
        updated_at: new Date().toISOString()
      });

    if (error) {
      console.error('Error updating profile:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error updating profile:', error);
    return false;
  }
}

// Contact operations
export async function getContact(): Promise<Contact | null> {
  try {
    const { data, error } = await supabase
      .from(TABLES.CONTACT)
      .select('*')
      .single();

    if (error) {
      console.error('Error fetching contact:', error);
      return null;
    }

    return dbToFrontend<Contact>(data);
  } catch (error) {
    console.error('Error fetching contact:', error);
    return null;
  }
}

export async function updateContact(contact: Contact): Promise<boolean> {
  try {
    const dbData = frontendToDb(contact);
    const { error } = await supabase
      .from(TABLES.CONTACT)
      .upsert({
        ...dbData,
        updated_at: new Date().toISOString()
      });

    if (error) {
      console.error('Error updating contact:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error updating contact:', error);
    return false;
  }
}

// Skills operations
export async function getSkills(): Promise<Skill[]> {
  try {
    const { data, error } = await supabase
      .from(TABLES.SKILLS)
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching skills:', error);
      return [];
    }

    return dbToFrontend<Skill[]>(data || []);
  } catch (error) {
    console.error('Error fetching skills:', error);
    return [];
  }
}

export async function addSkill(skill: Omit<Skill, 'id'>): Promise<Skill | null> {
  try {
    const dbData = frontendToDb(skill);
    const { data, error } = await supabase
      .from(TABLES.SKILLS)
      .insert(dbData)
      .select()
      .single();

    if (error) {
      console.error('Error adding skill:', error);
      return null;
    }

    return dbToFrontend<Skill>(data);
  } catch (error) {
    console.error('Error adding skill:', error);
    return null;
  }
}

export async function updateSkill(skillId: string, skill: Skill): Promise<boolean> {
  try {
    const dbData = frontendToDb(skill);
    const { error } = await supabase
      .from(TABLES.SKILLS)
      .update({
        ...dbData,
        updated_at: new Date().toISOString()
      })
      .eq('id', skillId);

    if (error) {
      console.error('Error updating skill:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error updating skill:', error);
    return false;
  }
}

export async function deleteSkill(skillId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from(TABLES.SKILLS)
      .delete()
      .eq('id', skillId);

    if (error) {
      console.error('Error deleting skill:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting skill:', error);
    return false;
  }
}

// Education operations
export async function getEducation(): Promise<Education[]> {
  try {
    const { data, error } = await supabase
      .from(TABLES.EDUCATION)
      .select('*')
      .order('start_date', { ascending: false });

    if (error) {
      console.error('Error fetching education:', error);
      return [];
    }

    return dbToFrontend<Education[]>(data || []);
  } catch (error) {
    console.error('Error fetching education:', error);
    return [];
  }
}

export async function addEducation(education: Omit<Education, 'id'>): Promise<Education | null> {
  try {
    const dbData = frontendToDb(education);
    const { data, error } = await supabase
      .from(TABLES.EDUCATION)
      .insert(dbData)
      .select()
      .single();

    if (error) {
      console.error('Error adding education:', error);
      return null;
    }

    return dbToFrontend<Education>(data);
  } catch (error) {
    console.error('Error adding education:', error);
    return null;
  }
}

export async function updateEducation(educationId: string, education: Education): Promise<boolean> {
  try {
    const dbData = frontendToDb(education);
    const { error } = await supabase
      .from(TABLES.EDUCATION)
      .update({
        ...dbData,
        updated_at: new Date().toISOString()
      })
      .eq('id', educationId);

    if (error) {
      console.error('Error updating education:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error updating education:', error);
    return false;
  }
}

export async function deleteEducation(educationId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from(TABLES.EDUCATION)
      .delete()
      .eq('id', educationId);

    if (error) {
      console.error('Error deleting education:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting education:', error);
    return false;
  }
}

// Experience operations
export async function getExperiences(): Promise<Experience[]> {
  try {
    const { data, error } = await supabase
      .from(TABLES.EXPERIENCES)
      .select('*')
      .order('start_date', { ascending: false });

    if (error) {
      console.error('Error fetching experiences:', error);
      return [];
    }

    return dbToFrontend<Experience[]>(data || []);
  } catch (error) {
    console.error('Error fetching experiences:', error);
    return [];
  }
}

export async function addExperience(experience: Omit<Experience, 'id'>): Promise<Experience | null> {
  try {
    const dbData = frontendToDb(experience);
    const { data, error } = await supabase
      .from(TABLES.EXPERIENCES)
      .insert(dbData)
      .select()
      .single();

    if (error) {
      console.error('Error adding experience:', error);
      return null;
    }

    return dbToFrontend<Experience>(data);
  } catch (error) {
    console.error('Error adding experience:', error);
    return null;
  }
}

export async function updateExperience(experienceId: string, experience: Experience): Promise<boolean> {
  try {
    const dbData = frontendToDb(experience);
    const { error } = await supabase
      .from(TABLES.EXPERIENCES)
      .update({
        ...dbData,
        updated_at: new Date().toISOString()
      })
      .eq('id', experienceId);

    if (error) {
      console.error('Error updating experience:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error updating experience:', error);
    return false;
  }
}

export async function deleteExperience(experienceId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from(TABLES.EXPERIENCES)
      .delete()
      .eq('id', experienceId);

    if (error) {
      console.error('Error deleting experience:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting experience:', error);
    return false;
  }
}

// Projects operations
export async function getProjects(): Promise<Project[]> {
  try {
    const { data, error } = await supabase
      .from(TABLES.PROJECTS)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching projects:', error);
      return [];
    }

    return dbToFrontend<Project[]>(data || []);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

export async function addProject(project: Omit<Project, 'id'>): Promise<Project | null> {
  try {
    const dbData = frontendToDb(project);
    const { data, error } = await supabase
      .from(TABLES.PROJECTS)
      .insert(dbData)
      .select()
      .single();

    if (error) {
      console.error('Error adding project:', error);
      return null;
    }

    return dbToFrontend<Project>(data);
  } catch (error) {
    console.error('Error adding project:', error);
    return null;
  }
}

export async function updateProject(projectId: string, project: Project): Promise<boolean> {
  try {
    const dbData = frontendToDb(project);
    const { error } = await supabase
      .from(TABLES.PROJECTS)
      .update({
        ...dbData,
        updated_at: new Date().toISOString()
      })
      .eq('id', projectId);

    if (error) {
      console.error('Error updating project:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error updating project:', error);
    return false;
  }
}

export async function deleteProject(projectId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from(TABLES.PROJECTS)
      .delete()
      .eq('id', projectId);

    if (error) {
      console.error('Error deleting project:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting project:', error);
    return false;
  }
}

// Get all data
export async function getAllPortfolioData(): Promise<PortfolioData> {
  try {
    const [profile, contact, skills, education, experiences, projects] = await Promise.all([
      getProfile(),
      getContact(),
      getSkills(),
      getEducation(),
      getExperiences(),
      getProjects()
    ]);

    return {
      profile: profile || {
        id: 'profile-1',
        name: '',
        title: '',
        photoUrl: '',
        about: '',
        location: '',
        email: ''
      },
      contact: contact || {
        id: 'contact-1',
        email: ''
      },
      skills,
      education,
      experiences,
      projects
    };
  } catch (error) {
    console.error('Error fetching all portfolio data:', error);
    return {
      profile: {
        id: 'profile-1',
        name: '',
        title: '',
        photoUrl: '',
        about: '',
        location: '',
        email: ''
      },
      contact: {
        id: 'contact-1',
        email: ''
      },
      skills: [],
      education: [],
      experiences: [],
      projects: []
    };
  }
}