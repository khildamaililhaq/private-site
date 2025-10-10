-- Portfolio Database Tables for Supabase
-- Run this SQL in your Supabase SQL Editor

-- Enable Row Level Security
ALTER DEFAULT PRIVILEGES REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

-- Create profile table
CREATE TABLE IF NOT EXISTS profile (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  photo_url TEXT,
  about TEXT,
  location TEXT,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contact table
CREATE TABLE IF NOT EXISTS contact (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  linkedin TEXT,
  github TEXT,
  facebook TEXT,
  instagram TEXT,
  whatsapp TEXT,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced', 'Expert')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create education table
CREATE TABLE IF NOT EXISTS education (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  institution TEXT NOT NULL,
  degree TEXT NOT NULL,
  field TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  description TEXT,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create experiences table
CREATE TABLE IF NOT EXISTS experiences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company TEXT NOT NULL,
  position TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  description TEXT NOT NULL,
  technologies TEXT[] DEFAULT '{}',
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  long_description TEXT,
  type TEXT NOT NULL CHECK (type IN ('commercial', 'opensource')),
  technologies TEXT[] DEFAULT '{}',
  github_url TEXT,
  live_url TEXT,
  image_url TEXT,
  featured BOOLEAN DEFAULT FALSE,
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations (for development)
-- In production, you should restrict these based on authentication

CREATE POLICY "Allow all operations on profile" ON profile FOR ALL USING (true);
CREATE POLICY "Allow all operations on contact" ON contact FOR ALL USING (true);
CREATE POLICY "Allow all operations on skills" ON skills FOR ALL USING (true);
CREATE POLICY "Allow all operations on education" ON education FOR ALL USING (true);
CREATE POLICY "Allow all operations on experiences" ON experiences FOR ALL USING (true);
CREATE POLICY "Allow all operations on projects" ON projects FOR ALL USING (true);

-- Insert sample data
INSERT INTO profile (name, title, photo_url, about, location, email) VALUES
('Khilda Maililhaq', 'Full-Stack Developer', '/profile.jpg',
 'As an experienced Full-Stack Developer, I specialize in Ruby on Rails and React Js, with a passion for building scalable web applications. I love creating user-friendly interfaces and solving complex problems through clean, efficient code.',
 'Indonesia', 'khilda@example.com');

INSERT INTO contact (linkedin, github, facebook, instagram, whatsapp, email) VALUES
('https://linkedin.com/in/khildamaililhaq', 'https://github.com/khildamaililhaq',
 'https://facebook.com/khildamaililhaq', 'https://instagram.com/khildamaililhaq',
 '+6281234567890', 'khilda@example.com');

INSERT INTO skills (name, category, level) VALUES
('Ruby on Rails', 'Backend', 'Expert'),
('React Js', 'Frontend', 'Advanced'),
('JavaScript', 'Programming', 'Advanced'),
('TypeScript', 'Programming', 'Intermediate'),
('PostgreSQL', 'Database', 'Advanced'),
('Node.js', 'Backend', 'Intermediate'),
('Git', 'Tools', 'Advanced'),
('Docker', 'DevOps', 'Intermediate');

INSERT INTO education (institution, degree, field, start_date, end_date, description, location) VALUES
('Telkom University', 'Bachelor''s Degree', 'Computer Science', '2012-09-01', '2018-06-30',
 'Focused on software engineering, algorithms, and web development', 'Bandung, Indonesia'),
('SMAN 1 Tegal', 'High School Diploma', 'Science', '2009-07-01', '2012-06-30', NULL, 'Tegal, Indonesia');

INSERT INTO experiences (company, position, start_date, end_date, description, technologies, location) VALUES
('Ekacita Citramadyapada', 'Senior Full-Stack Developer', '2021-11-01', NULL,
 'Leading development of enterprise web applications using Ruby on Rails and React. Mentoring junior developers and implementing best practices.',
 ARRAY['Ruby on Rails', 'React', 'PostgreSQL', 'AWS', 'Docker'], 'Jakarta, Indonesia'),
('Doterb Solution', 'Full-Stack Developer', '2020-03-01', '2021-11-01',
 'Developed and maintained multiple client projects using modern web technologies. Collaborated with design teams to implement responsive user interfaces.',
 ARRAY['JavaScript', 'Node.js', 'React', 'MongoDB', 'Express'], 'Jakarta, Indonesia'),
('Rapitama Intetech Buana', 'Software Developer', '2018-08-01', '2019-11-01',
 'Built web applications and APIs using PHP and JavaScript. Worked on e-commerce platforms and internal management systems.',
 ARRAY['PHP', 'JavaScript', 'MySQL', 'HTML/CSS'], 'Jakarta, Indonesia');

INSERT INTO projects (title, description, long_description, type, technologies, github_url, live_url, image_url, featured, start_date, end_date) VALUES
('E-Commerce Platform', 'A full-stack e-commerce solution with payment integration and admin dashboard',
 'Built a comprehensive e-commerce platform with user authentication, product management, shopping cart, payment processing, and admin dashboard. Features include real-time inventory management, order tracking, and analytics.',
 'commercial', ARRAY['Ruby on Rails', 'React', 'PostgreSQL', 'Stripe', 'AWS'],
 'https://github.com/khildamaililhaq/ecommerce-platform', 'https://example-ecommerce.com', '/projects/ecommerce.jpg',
 true, '2022-01-01', '2022-06-01'),
('Task Management App', 'A collaborative task management tool with real-time updates and team features',
 'Developed a modern task management application with real-time collaboration features, drag-and-drop interface, and team management capabilities.',
 'opensource', ARRAY['React', 'Node.js', 'Socket.io', 'MongoDB', 'Material-UI'],
 'https://github.com/khildamaililhaq/task-manager', 'https://taskmanager-demo.com', '/projects/taskmanager.jpg',
 true, '2021-08-01', '2021-12-01'),
('Weather Dashboard', 'A responsive weather dashboard with location-based forecasts',
 'Created a beautiful weather dashboard that displays current weather conditions and forecasts for multiple locations with an intuitive interface.',
 'opensource', ARRAY['JavaScript', 'HTML/CSS', 'OpenWeather API'],
 'https://github.com/khildamaililhaq/weather-dashboard', 'https://weather-dashboard-demo.com', '/projects/weather.jpg',
 false, '2020-05-01', '2020-06-01');