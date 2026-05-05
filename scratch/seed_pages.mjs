import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// This is a one-time migration script
// Usage: node seed_pages.mjs

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // Need service role to bypass RLS

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  const pages = [
    {
      slug: "about",
      title: "Rooted in heritage. Growing the future.",
      hero_eyebrow: "About Us",
      hero_subtitle: "A decade of cultivating excellence in agricultural science, research and rural transformation across Tamil Nadu and beyond.",
      body: {
        founder: {
          name: "Shri J.K.K.Munirajah",
          role: "Founder & Trustee",
          message: "Annai J.K.K. Sampoorani Ammal Charitable Trust, founded in 1971 by Shri J.K.K. Munirajah, stands as a symbol of service in education, healthcare, and social welfare. With over four decades of industrial and administrative experience, he established institutions ranging from hospitals and paramedical colleges to polytechnic and ITI campuses across Tamil Nadu. The Trust is also widely recognized for its humanitarian initiatives, including free education and care for differently-abled individuals, health camps, and rehabilitation programs."
        },
        chairperson: {
          name: "Mrs.M.Vasanthakumari Munirajah",
          role: "Chairperson",
          message: "With over 45 years of educational excellence, the JKKM Group of Institutions continues its commitment to quality education.Recognizing the growing importance of agriculture, J.K.K.Munirajah College of Agricultural Science was established in 2014 to develop skilled professionals and support farming communities through scientific knowledge and innovation.Set within a serene 250-acre green campus, the college provides an ideal environment for learning and research.With continuous improvements in infrastructure, curriculum, and industry exposure, we strive to shape the future careers of our students. “You don't have to be great to start, but you have to start to be great.”"
        },
        secretary: {
          name: "Mrs.M.Kasthuri Priya Krupakar Murali MBA.,",
          role: "Secretary",
          message: "In a rapidly changing world, education must nurture growth in every dimension. JKKM Group of Institutions stands as a center of learning that promotes self-discipline, self-learning, and confidence in every student. We believe true education goes beyond academics—it is a collective effort of students, faculty, and management working together towards empowering a stronger India. We warmly welcome students to be part of our growing family and build a successful future through knowledge, values, and opportunity."
        },
        principal: {
          name: "Dr.M.Kalyanasundaram, Ph.D.,",
          role: "Principal",
          message: "The agricultural sector today faces a critical need for skilled and quality human resources to address growing global challenges. With increasing food demand, limited natural resources, and climate uncertainties, the role of education in agriculture has become more important than ever. At JKKMCAS, the B.Sc. (Hons.) Agriculture programme is designed to equip students with scientific knowledge, practical skills, and innovative thinking. Our goal is to nurture future professionals who can drive sustainable agricultural growth and emerge as job creators rather than job seekers."
        },
        blocks: []
      }
    },
    {
      slug: "vision-mission",
      title: "Sowing knowledge. Reaping impact.",
      hero_eyebrow: "Our Mission",
      hero_subtitle: "Committed to fostering lifelong learning and intellectual growth in agricultural sciences.",
      body: {
        pillars: [
          {
            title: "Vision",
            text: "JKKMCAS is committed to fostering lifelong learning by promoting intellectual growth, aesthetic appreciation, and strong character development among students. The institution adopts a comprehensive approach, integrating theoretical knowledge with practical field experience across all disciplines of agricultural sciences. It aims to provide quality education that equips students to address economic, social, and environmental challenges, and to contribute effectively to the advancement of the farming community."
          },
          {
            title: "Mission",
            text: "JKKMCAS aims at fostering intellect, attitude, creativity and skill based agricultural professionals to be capable of undertaking agricultural and rural development, academic and research career to serve the farming community."
          },
          {
            title: "Goals",
            text: "To strengthen human resource development in agriculture in the country. To empower the youth and attract youth towards agriculture for sustainable agriculture growth rate in the nation. To churn out competitive agricultural graduates to suit demands from various National, International, Government and Private Sectors in Agriculture. To ensure quality agricultural education on par with top ranking agricultural institutions with an aim of Enter to Learn, drink the nectar of knowledge and fly out to service."
          }
        ]
      }
    },
    {
      slug: "governance",
      title: "Governance",
      hero_eyebrow: "Leadership & Oversight",
      hero_subtitle: "The committees, councils and boards that uphold transparency, accountability and academic excellence at JKKMCAS.",
      body: {
        advisory: [
          { 
            name: "Dr. C. Ramasamy", 
            title: "Former Vice Chancellor, Tamil Nadu Agricultural University", 
            description: "Prof. Dr. C. Ramasamy is a former Vice-Chancellor of Tamil Nadu Agricultural University (TNAU), having served two terms from 2002 to 2008. He is also a former member of the Planning Commission, Government of Tamil Nadu, and has contributed to key educational reforms through high-level committees. He has been associated with prestigious institutions such as IARI, New Delhi, and international collaborations led by Cornell University.He earned his Ph.D. in 1980 and was educated at the University of Minnesota, USA, and TNAU. He served as Director of the Centre for Agricultural and Rural Development Studies at TNAU and coordinated major international agricultural projects. He has authored 73 research papers, 6 books, and 51 book chapters."
          },
          // ... more can be added via Admin
        ]
      }
    }
  ];

  for (const page of pages) {
    const { error } = await supabase.from('pages').upsert(page, { onConflict: 'slug' });
    if (error) console.error(`Error upserting ${page.slug}:`, error.message);
    else console.log(`Upserted ${page.slug}`);
  }
}

seed();
