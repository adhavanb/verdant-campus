import PageHero from "@/components/PageHero";
import ExperienceSectionContainer from "@/components/ExperienceSection";
import heroImg from "@/assets/page-about.jpg";

const founderContent = {
  name: "Dr. J. K. K. Muthuramu",
  role: "Founder & Trustee",
  message:
    "Since 2013, our mission has been to nurture future agricultural scientists and leaders. We believe that agricultural education is not just about cultivation—it's about cultivating minds that will transform rural India and ensure food security for generations to come.",
};

const chairpersonContent = {
  name: "Dr. S. Kavitha",
  role: "Chairperson",
  message:
    "Education is the most powerful weapon which we can use to change the world. Our institution stands as a beacon of agricultural excellence, combining traditional wisdom with modern scientific approaches to create holistic development for our students.",
};

const secretaryContent = {
  name: "Thiru R. G.opalakrishnan",
  role: "Secretary",
  message:
    "We take pride in our state-of-the-art infrastructure and experienced faculty who are committed to academic excellence. Our NAAC accreditation and ICAR recognition reflect our unwavering commitment to quality agricultural education that prepares students for real-world challenges.",
};

const principalContent = {
  name: "Dr. M. Prem Kumar",
  role: "Principal i/c",
  message:
    "As custodians of agricultural education, we emphasize practical learning, research innovation, and sustainable practices. Our students graduate not just with degrees, but with the knowledge and skills to lead agricultural transformation across Tamil Nadu and beyond.",
};

const About = () => {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Rooted in heritage. Growing the future."
        subtitle="A decade of cultivating excellence in agricultural science, research and rural transformation across Tamil Nadu and beyond."
        image={heroImg}
        quickLinks={[
          { label: "Founder & Trustee", href: "#founder-trustee" },
          { label: "Chairperson Message", href: "#chairperson-message" },
          { label: "Secretary Message", href: "#secretary-message" },
          { label: "Principal Message", href: "#principal-message" },
        ]}
      />

      <ExperienceSectionContainer
        founder={founderContent}
        chairperson={chairpersonContent}
        secretary={secretaryContent}
        principal={principalContent}
      />
    </>
  );
};

export default About;