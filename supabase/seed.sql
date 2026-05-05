-- Clear existing data if necessary (optional)
TRUNCATE public.pages, public.departments, public.faculty, public.campus_gallery, public.news_events, public.tenders, public.settings RESTART IDENTITY CASCADE;

-- ==========================================
-- 1. PAGES
-- ==========================================
INSERT INTO public.pages (id, slug, title, body, hero_eyebrow, hero_subtitle, hero_image_url) VALUES
(gen_random_uuid(), 'about', 'About Us', '{"blocks":[{"type":"header","data":{"text":"Founder & Trustee","level":3}},{"type":"paragraph","data":{"text":"Annai J.K.K. Sampoorani Ammal Charitable Trust, founded in 1971 by Shri J.K.K. Munirajah, stands as a symbol of service in education, healthcare, and social welfare."}},{"type":"header","data":{"text":"Chairperson","level":3}},{"type":"paragraph","data":{"text":"With over 45 years of educational excellence, the JKKM Group of Institutions continues its commitment to quality education. Recognizing the growing importance of agriculture, J.K.K.Munirajah College of Agricultural Science was established in 2014."}},{"type":"header","data":{"text":"Secretary","level":3}},{"type":"paragraph","data":{"text":"In a rapidly changing world, education must nurture growth in every dimension. JKKM Group of Institutions stands as a center of learning that promotes self-discipline, self-learning, and confidence in every student."}},{"type":"header","data":{"text":"Principal","level":3}},{"type":"paragraph","data":{"text":"The agricultural sector today faces a critical need for skilled and quality human resources to address growing global challenges. At JKKMCAS, the B.Sc. (Hons.) Agriculture programme is designed to equip students with scientific knowledge, practical skills, and innovative thinking."}}]}'::jsonb, 'About Us', 'Rooted in heritage. Growing the future.', 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80'),
(gen_random_uuid(), 'vision-mission', 'Vision & Mission', '{"blocks":[{"type":"header","data":{"text":"Vision","level":3}},{"type":"paragraph","data":{"text":"JKKMCAS is committed to fostering lifelong learning by promoting intellectual growth, aesthetic appreciation, and strong character development among students."}},{"type":"header","data":{"text":"Mission","level":3}},{"type":"paragraph","data":{"text":"JKKMCAS aims at fostering intellect, attitude, creativity and skill based agricultural professionals to be capable of undertaking agricultural and rural development, academic and research career to serve the farming community."}},{"type":"header","data":{"text":"Goals","level":3}},{"type":"paragraph","data":{"text":"To strengthen human resource development in agriculture in the country. To empower the youth and attract youth towards agriculture for sustainable agriculture growth rate in the nation."}}]}'::jsonb, 'Our Mission', 'Sowing knowledge. Reaping impact.', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80');

-- ==========================================
-- 2. DEPARTMENTS
-- ==========================================
INSERT INTO public.departments (id, name, slug, summary, content, sort_order) VALUES
('93b394c7-0c53-4ed6-b75b-c333a627c208', 'Crop Management', 'crop-management', 'From sowing to harvest, storage and distribution — building farm economies through better land, water and nutrient efficiency.', '{}'::jsonb, 1),
('3a498143-f29d-4513-b2a5-9996bc2ac4e1', 'Crop Improvement', 'crop-improvement', 'Engineering tomorrow''s varieties — combining classical breeding, seed science and modern biotechnology.', '{}'::jsonb, 2),
('002d44ff-1b86-4ee7-928c-26fd19a13102', 'Crop Protection', 'crop-protection', 'Defending yields through entomology, pathology and nematology — a triad of integrated, eco-friendly crop care.', '{}'::jsonb, 3),
('fe995682-155d-4f07-8760-4823aae2e2cd', 'Horticulture', 'horticulture', 'Where science meets art — cultivating, propagating, processing and marketing horticultural crops.', '{}'::jsonb, 4),
('93b39bab-c391-4faa-9874-936cac4a89ca', 'Social Science', 'social-science', 'Society, economics and extension — equipping graduates to translate science into community impact.', '{}'::jsonb, 5);

-- ==========================================
-- 3. FACULTY
-- ==========================================
INSERT INTO public.faculty (id, name, slug, department_id, designation, sort_order) VALUES
(gen_random_uuid(), 'Dr. P. Manickasundaram', 'dr-p-manickasundaram', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Agronomy', 1),
(gen_random_uuid(), 'Mr. V. Mohankumar', 'mr-v-mohankumar', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Agronomy', 2),
(gen_random_uuid(), 'Mr. K. Selvakumar', 'mr-k-selvakumar', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Agronomy', 3),
(gen_random_uuid(), 'Dr. K. Sangeetha', 'dr-k-sangeetha', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Agronomy', 4),
(gen_random_uuid(), 'Dr. S. Gowtham', 'dr-s-gowtham', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Agronomy', 5),
(gen_random_uuid(), 'Dr. V. Manimaran', 'dr-v-manimaran', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Agro-Forestry', 6),
(gen_random_uuid(), 'Dr. P. Parama Sivam', 'dr-p-parama-sivam', '93b39bab-c391-4faa-9874-936cac4a89ca', 'Agrl. Economics', 7),
(gen_random_uuid(), 'Dr. K. Kumaresh', 'dr-k-kumaresh', '93b39bab-c391-4faa-9874-936cac4a89ca', 'Agribusiness Management', 8),
(gen_random_uuid(), 'Dr. T. S. Senthilnathan', 'dr-t-s-senthilnathan', '93b39bab-c391-4faa-9874-936cac4a89ca', 'Agribusiness Management', 9),
(gen_random_uuid(), 'Dr. T. Kumareswaran', 'dr-t-kumareswaran', '93b39bab-c391-4faa-9874-936cac4a89ca', 'Agrl. Economics', 10),
(gen_random_uuid(), 'Dr. S. Muthusamy', 'dr-s-muthusamy', '93b39bab-c391-4faa-9874-936cac4a89ca', 'Agrl. Statistics', 11),
(gen_random_uuid(), 'Mrs. P. Latha', 'mrs-p-latha', '93b39bab-c391-4faa-9874-936cac4a89ca', 'Computer Science', 12),
(gen_random_uuid(), 'Dr. M. Ganapathy Ramu', 'dr-m-ganapathy-ramu', '93b39bab-c391-4faa-9874-936cac4a89ca', 'Agrl. Extension', 13),
(gen_random_uuid(), 'Mr. C. Bhagavathsingh', 'mr-c-bhagavathsingh', '93b39bab-c391-4faa-9874-936cac4a89ca', 'Agrl. Extension', 14),
(gen_random_uuid(), 'Mrs. R. Chitra', 'mrs-r-chitra', '93b39bab-c391-4faa-9874-936cac4a89ca', 'English', 15),
(gen_random_uuid(), 'Dr. S. Anbuthangam', 'dr-s-anbuthangam', '93b39bab-c391-4faa-9874-936cac4a89ca', 'Tamil', 16),
(gen_random_uuid(), 'Dr. K. Gunasekaran', 'dr-k-gunasekaran', '002d44ff-1b86-4ee7-928c-26fd19a13102', 'Entomology', 17),
(gen_random_uuid(), 'Dr. P. Sakthivel', 'dr-p-sakthivel', '002d44ff-1b86-4ee7-928c-26fd19a13102', 'Entomology', 18),
(gen_random_uuid(), 'Dr. R. Gowthami', 'dr-r-gowthami', '002d44ff-1b86-4ee7-928c-26fd19a13102', 'Entomology', 19),
(gen_random_uuid(), 'Dr. T. D. Jayabal', 'dr-t-d-jayabal', '002d44ff-1b86-4ee7-928c-26fd19a13102', 'Nematology', 20),
(gen_random_uuid(), 'Dr. S. Sumathi', 'dr-s-sumathi', '3a498143-f29d-4513-b2a5-9996bc2ac4e1', 'Seed Science and Technology', 21),
(gen_random_uuid(), 'Dr. V. K. I. Sri Subalakhshmi', 'dr-v-k-i-sri-subalakhshmi', '3a498143-f29d-4513-b2a5-9996bc2ac4e1', 'Genetics & Plant Breeding', 22),
(gen_random_uuid(), 'Dr. S. B. Mariyappan', 'dr-s-b-mariyappan', '3a498143-f29d-4513-b2a5-9996bc2ac4e1', 'Genetics & Plant Breeding', 23),
(gen_random_uuid(), 'Dr. V. Sandhiya', 'dr-v-sandhiya', '3a498143-f29d-4513-b2a5-9996bc2ac4e1', 'Genetics & Plant Breeding', 24),
(gen_random_uuid(), 'Dr. P. Gunasekaran', 'dr-p-gunasekaran', 'fe995682-155d-4f07-8760-4823aae2e2cd', 'Horticulture', 25),
(gen_random_uuid(), 'Dr. V. Rajamanickam', 'dr-v-rajamanickam', 'fe995682-155d-4f07-8760-4823aae2e2cd', 'Horticulture', 26),
(gen_random_uuid(), 'Dr. C. Muniyappan', 'dr-c-muniyappan', 'fe995682-155d-4f07-8760-4823aae2e2cd', 'Horticulture', 27),
(gen_random_uuid(), 'Mrs. M. Gowri', 'mrs-m-gowri', 'fe995682-155d-4f07-8760-4823aae2e2cd', 'Horticulture', 28),
(gen_random_uuid(), 'Dr. D. Malathi', 'dr-d-malathi', 'fe995682-155d-4f07-8760-4823aae2e2cd', 'Food Science & Technology', 29),
(gen_random_uuid(), 'Dr. S. Jayabharathi', 'dr-s-jayabharathi', 'fe995682-155d-4f07-8760-4823aae2e2cd', 'Food Science & Technology', 30),
(gen_random_uuid(), 'Dr. A. Lavanya', 'dr-a-lavanya', 'fe995682-155d-4f07-8760-4823aae2e2cd', 'Food Science & Technology', 31),
(gen_random_uuid(), 'Dr. M. Sudhakaran', 'dr-m-sudhakaran', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Environmental Sciences', 32),
(gen_random_uuid(), 'Dr. P. Gunavathi', 'dr-p-gunavathi', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Soil Science & Agrl. Chemistry', 33),
(gen_random_uuid(), 'Mr. C. Dhayanithi', 'mr-c-dhayanithi', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Soil Science & Agrl. Chemistry', 34),
(gen_random_uuid(), 'Mr. M. Manojkumar', 'mr-m-manojkumar', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Soil Science & Agrl. Chemistry', 35),
(gen_random_uuid(), 'Dr. R. Deepa Sankari', 'dr-r-deepa-sankari', '002d44ff-1b86-4ee7-928c-26fd19a13102', 'Plant Pathology', 36),
(gen_random_uuid(), 'Dr. M. Dhivya', 'dr-m-dhivya', '002d44ff-1b86-4ee7-928c-26fd19a13102', 'Plant Pathology', 37),
(gen_random_uuid(), 'Dr. J. Shajith Basha', 'dr-j-shajith-basha', '002d44ff-1b86-4ee7-928c-26fd19a13102', 'Plant Pathology', 38),
(gen_random_uuid(), 'Mrs. V. Kokulavani', 'mrs-v-kokulavani', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Animal Sciences', 39),
(gen_random_uuid(), 'Dr. G. Vijayakumar', 'dr-g-vijayakumar', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Agrl. Engineering', 40),
(gen_random_uuid(), 'Mr. M. Sarathkumar', 'mr-m-sarathkumar', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Agrl. Management', 41),
(gen_random_uuid(), 'Dr. D. Hamsa', 'dr-d-hamsa', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Biochemistry', 42),
(gen_random_uuid(), 'Mrs. N. Soundharya', 'mrs-n-soundharya', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Crop Physiology', 43),
(gen_random_uuid(), 'Mr. N. Karthikeyan', 'mr-n-karthikeyan', '93b394c7-0c53-4ed6-b75b-c333a627c208', 'Biotechnology', 44);

-- ==========================================
-- 4. OTHER DATA (Gallery, News, Tenders)
-- ==========================================

INSERT INTO public.campus_gallery (id, title, category, image_url, sort_order) VALUES
(gen_random_uuid(), 'Main Building', 'Infrastructure', 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80', 1),
(gen_random_uuid(), 'Central Library', 'Facilities', 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80', 2),
(gen_random_uuid(), 'Agricultural Field', 'Academics', 'https://images.unsplash.com/photo-1592982537447-6f296c02eb96?auto=format&fit=crop&q=80', 3);

INSERT INTO public.news_events (id, title, slug, summary, issue_date, published, vol_label) VALUES
(gen_random_uuid(), 'Annual Agricultural Symposium 2024', 'annual-agri-symposium-2024', 'Join us for our annual symposium discussing modern farming techniques and sustainable agriculture.', '2024-03-15', true, 'Vol 1'),
(gen_random_uuid(), 'ICAR Accreditation Renewed', 'icar-accreditation-renewed', 'JKKMCAS has successfully renewed its ICAR accreditation for another 5 years.', '2024-01-10', true, 'Vol 2');

INSERT INTO public.tenders (id, title, ref_no, status, posted_at, deadline) VALUES
(gen_random_uuid(), 'Supply of Laboratory Equipment for Crop Protection Dept', 'TND/2024/001', 'open', '2024-05-01', '2024-05-30'),
(gen_random_uuid(), 'Campus Wi-Fi Infrastructure Upgrade', 'TND/2024/002', 'closed', '2024-02-01', '2024-02-28');

INSERT INTO public.settings (key, value) VALUES
('site_config', '{"contact_email": "info@jkkmcas.ac.in", "contact_phone": "+91 4256 269 888", "address": "T.N.Palayam, Gobi, Erode - 638 506", "facebook_url": "#", "twitter_url": "#", "instagram_url": "#"}'::jsonb);
