import { Subject } from "@/components/DepartmentLayout";

export interface DepartmentData {
  name: string;
  summary: string;
  overview: string;
  subjects: Subject[];
  cover: string;
}

export const departmentsData: Record<string, DepartmentData> = {
  "crop-management": {
    name: "Department of Crop Management",
    summary: "Sustainable agronomic practices and farm productivity systems.",
    overview: "Crop management begins with sowing of seeds which continues with crop maintenance during growth and development, and ends with crop harvest, storage, and distribution. Crop management techniques enable better farm economy by elevating the utilization of land, water and nutrients with improved efficiency. The department of Crop Management in JKKMCAS involves in the teaching of different crop management strategies to the under graduate students with laboratory analysis and farm management.",
    cover: "/crop.jpg",
    subjects: [
      {
        id: "agronomy",
        title: "Agronomy",
        desc: "Crop management begins with sowing of seeds which continues with crop maintenance during growth and development, and ends with crop harvest, storage, and distribution. Crop management techniques enable better farm economy by elevating the utilization of land, water and nutrients with improved efficiency.",
        courses: [
          { code: "AGR 101", title: "Fundamentals of Agronomy and Agricultural Heritage", credits: "1+1" },
          { code: "AGR 102", title: "Introductory Agro-meteorology & Climate Change", credits: "1+1" },
          { code: "AGR 201", title: "Crop Production Technology – I (Kharif crops)", credits: "1+1" },
          { code: "AGR 204", title: "Farming System & Sustainable Agriculture", credits: "1+1" },
          { code: "AGR 202", title: "Study Tour Non Gradial compulsory", credits: "0+1*" },
          { code: "AGR 203", title: "Crop Production Technology – II (Rabi crops)", credits: "1+1" },
          { code: "AGR 301", title: "Practical Crop Production - I (Kharif crops)", credits: "0+2" },
          { code: "AGR 302", title: "Rainfed Agriculture & Watershed Management", credits: "1+1" },
          { code: "AGR 303", title: "Practical Crop Production - II (Rabi crops)", credits: "0+2" },
          { code: "AGR 304", title: "Principles of Organic Farming", credits: "1+1" },
        ],
      },
      {
        id: "soil-science",
        title: "Soil Science and Agricultural Chemistry",
        quote: "Soils are the heart of the terrestrial ecosystems. An understanding of the soil system is therefore key to the success and environmental harmony of any human endeavor on the land. – Ray R. Weil",
        desc: "“No life on the earth without Soil”. The department caters the urge and needs of soil in perspective of cultivation and conservation in young undergraduate students of JKKMCAS; and it covers area in the spectrum of sciences deals with fundamentals, soil resource inventory, soil fertility, remote sensing and management of problematic soils throughout the course curriculum of B.Sc. (Hons.) Agriculture.",
        courses: [
          { code: "SAC 101", title: "Fundamentals of Soil Science", credits: "2+1" },
          { code: "SAC 201", title: "Soil Resource Inventory", credits: "1+1" },
          { code: "SAC 202", title: "Problematic Soils and Their Management", credits: "2+0" },
          { code: "SCA 301", title: "Manures, Fertilizers and Soil Fertility Management", credits: "2+1" },
        ],
      },
      {
        id: "agricultural-microbiology",
        title: "Agricultural Microbiology",
        desc: "Agricultural Microbiology is a branch of agriculture dealing with plant-associated microbes and plant diseases. Agricultural microbiology is a scientific discipline oriented towards the soil fertility, such as microbial degradation of organic matter and soil nutrient transformations for the exploitation of microbial resources in the main frame of agricultural and agro-industrial processes. The knowledge of microbial pathogens will lead to tools for surveillance and disease prevention. Beneficial microbes may find uses in agriculture as biofertilizers, phytostimulators, bioherbicides, biopesticides, bioremediators etc. Complex interactions among microbes and agricultural systems must be better understood to facilitate the optimal use of beneficial microorganisms and maximal control of pathogens.",
        courses: [
          { code: "AGM 201", title: "Fundamentals of Microbiology", credits: "2+1" },
          { code: "SAC 301", title: "Soil and Applied Microbiology", credits: "1+1" },
        ],
      },
      {
        id: "animal-husbandry",
        title: "Animal Husbandry",
        desc: "Animal Husbandry is a vital component of agriculture and rural economy. It plays a significant role in the livelihood of rural India. Promotion of knowledge on animal husbandry leads to more scientific and integrated farm management to obtain sustainable yield. It is an inseparable component of agro-forestry and agriculture to ensure the food security of the nation. Incorporating animal husbandry with agriculture further has its scope in reducing the cost of investment and together they yield greater productivity. It also assures creation of employment to the rural women, which greatly contributes towards the women empowerment.",
        courses: [
          { code: "AMP 201", title: "Livestock and Poultry Management", credits: "2+1" },
        ],
      },
      {
        id: "crop-physiology",
        title: "Crop Physiology",
        desc: "Crop Physiology is the basic and also applied Science. It includes the study of all the internal activities of plants those chemical and physical processes associated with life of plants. Physio means functions and logy means, study of all the functions of a living plant. Fundamental process such as photosynthesis, respiration, plant nutrition, plant hormone functions, tropisms, nastic movements, Photoperiodism, photomorphogenesis, environmental stress physiology, seed germination, dormancy and stomata function and transpiration, both parts of plants water relations are studied by crop physiologists.",
        courses: [
          { code: "CRP 101", title: "Fundamentals of Crop Physiology", credits: "2+1" },
        ],
      },
      {
        id: "environmental-sciences",
        title: "Environmental Sciences",
        desc: "Environmental science is a field that deals with the study of interaction between human systems and natural systems. Nowadays, environmental and sustainability issues are of great importance. The study of environmental science includes the climate change, natural resources, energy, pollution, and environmental issues. Scientific research is constantly enriched by new envisioning approaches in agriculture and forestry. Hence the demand for experts in agricultural and environmental sciences is high",
        courses: [
          { code: "ENS 201", title: "Environmental Studies & Disaster Management", credits: "2+1" },
          { code: "ENS 301", title: "Environmental Pollution and Management", credits: "1+1" },
        ],
      },
      {
        id: "biochemistry",
        title: "Biochemistry",
        desc: "In agriculture, biochemistry plays a valuable role in farming, fishery, poultry, sericulture, beekeeping etc., It helps in prevention of disease, an idea for increase the plant growth, enhance the yield and find the adulteration in food material.",
        courses: [
          { code: "BIC 101", title: "Fundamentals of Plant Biochemistry", credits: "2+1" },
        ],
      },
      {
        id: "agricultural-engineering",
        title: "Agricultural Engineering",
        desc: "Agricultural Engineering is the area of engineering concerned with the design, construction and improvement of farming equipment and machinery. Agricultural engineering integrates the technology with farming. Agricultural engineers apply their knowledge of engineering technology and biological science to design agricultural machinery, equipment and structures. Agricultural engineering includes design of agricultural machinery, equipment, and agricultural structures, agricultural resource management, surveying and land profiling, soil management and conservation and food engineering and processing of agricultural products.",
        courses: [
          { code: "SWE 101", title: "Soil and Water Conservation Engineering", credits: "2+1" },
          { code: "ERG 211", title: "Renewable Energy", credits: "1+0" },
          { code: "APE 311", title: "Post-Harvest and Food Engineering", credits: "1+1" },
          { code: "FMP 111", title: "Farm Machinery and Power", credits: "1+1" },
        ],
      },
    ],
  },
  "crop-improvement": {
    name: "Department of Crop Improvement",
    summary: "Plant breeding, genetics and biotechnology.",
    overview: "Crop Improvement refers to the genetic alteration of plants to satisfy human needs. As a result of the ever increasing world population, modern scientific methods of crop improvement became necessary in order to increase productivity as well as maintain quality of food crops. The department of Crop Improvement in JKKMCAS involves in the teaching and research process pertaining to the different scientific and conventional plant breeding techniques and bio-technological inventions.",
    cover: "/crop improve.jpg",
    subjects: [
      {
        id: "plant-breeding",
        title: "Plant Breeding and Genetics",
        desc: "Plant Breeding is the science of changing the traits of plants in order to produce desired characteristics. It has been used to improve the quality of nutrition in products for humans and animals. Plant breeding has been practiced for thousands of years, since near the beginning of human civilization. International development agencies believe that breeding new crops is important for ensuring food security by developing new varieties that are higher yielding, disease resistant, drought tolerant or regionally adapted to different environments and growing conditions. Plant Breeding can be accomplished through many different techniques ranging from simply selecting plants with desirable characteristics for propagation, to methods that make use of knowledge of genetics and chromosomes, to more complex molecular techniques.",
        courses: [
          { code: "PBG 101", title: "Introduction to Agricultural Botany", credits: "1+1" },
          { code: "PBG 201", title: "Fundamentals of Genetics", credits: "2+1" },
          { code: "PBG 301", title: "Fundamentals of Plant Breeding", credits: "2+1" },
          { code: "PBG 302", title: "Crop Improvement", credits: "2+1" },
        ],
      },
      {
        id: "seed-science",
        title: "Seed Science and Technology",
        desc: "Seed Technology is an interdisciplinary science, encompassing a broad range of subjects, and includes seed production, handling, processing, storage, testing, certification, quality control, marketing and distribution. The seed plays a vital role in agriculture and acts as a carrier of the genetic potentialities of improved varieties and hybrids. Conjunctive use of quality seed along with other inputs like water, fertilizer and plant protection chemicals will tap the superior genetic potentiality of high yielding varieties and bring benefits to the farmers.",
        courses: [
          { code: "SST 201", title: "Principles of Seed Technology", credits: "2+1" },
        ],
      },
      {
        id: "biotechnology",
        title: "Agricultural Biotechnology",
        desc: "Plant Biotechnology is the fast emerging science. It complements the plant breeding efforts by increasing the diversity of genes and germplasm available for incorporation into crops and by significantly shortening the time required for the production of new cultivars, varieties and hybrids. Biotechnology is the helpful tool in maintaining crop productivity and production to sustain the food requirements of the people.",
        courses: [
          { code: "ABT 301", title: "Plant Bio-technology", credits: "2+1" },
        ],
      },
    ],
  },
  "crop-protection": {
    name: "Department of Crop Protection",
    summary: "Integrated pest, disease and weed management.",
    overview: "The focus of the agricultural entomology unit is not only insect pests, but also the beneficial arthropods found in the agro-ecosystem that contribute to ecosystem services such as biological control and pollination. The Department of Crop Protection provides comprehensive knowledge about the identification and eco-friendly management of plant diseases and pests to students.",
    cover: "/crop protect.jpg",
    subjects: [
      {
        id: "entomology",
        title: "Agricultural Entomology",
        desc: "The Department of Agricultural Entomology was started in the year 2015. B.Sc.(Agri.) and B.Sc.(Hons.) Agriculture students were offered courses on Agricultural Entomology viz., fundamentals, economic entomology, pest management of field and horticultural crop pests. Sericulture Unit was established during the year 2015 in the SNI Block for offering the Experiential Learning course – Commercial Cocoon Production, and for offering entrepreneurship training. The focus of the agricultural entomology unit is not only insect pests, but also the beneficial arthropods found in the agro-ecosystem that contribute to ecosystem services such as biological control and pollination.",
        courses: [
          { code: "AEN 201", title: "Fundamentals of Entomology", credits: "2+1" },
          { code: "AEN 202", title: "Beneficial Insects and Principles of Insect Pest Management", credits: "2+1" },
          { code: "AEN 301", title: "Pests of Crops and Stored Grain and their Management", credits: "2+1" },
        ],
      },
      {
        id: "pathology",
        title: "Plant Pathology",
        desc: "Plant diseases are the important threat in crop production causing losses up to 40%. Plant pathology is a branch of science that deals with the study of cause and management of plant diseases. In this regard plant pathology has been astoundingly successful in providing the knowledge about the identification and eco-friendly management of plant diseases to students",
        courses: [
          { code: "PAT 101", title: "Fundamentals of Plant Pathology", credits: "2+1" },
          { code: "PAT 201", title: "Principles and Integrated Plant Disease Management", credits: "1+1" },
          { code: "PAT 301", title: "Diseases of Field and Horticultural Crops and their Management-I", credits: "1+1" },
          { code: "PAT 302", title: "Diseases of Field crops and Horticultural Crops and their Management-II", credits: "2+1" },
        ],
      },
      {
        id: "nematology",
        title: "Plant Nematology",
        desc: "Nematology is the scientific study of nematodes. Nematodes are small roundworms that thrive in virtually all environments throughout the world. Plant-parasitic nematodes affect plants in different ways. Hence the subject nematology focuses on such aspects as taxonomy, morphology, phylogeny, as well as biology of nematodes with respect to plants",
        courses: [
          { code: "ANM 201", title: "Introductory Nematology", credits: "1+1" },
        ],
      },
    ],
  },
  "horticulture": {
    name: "Department of Horticulture",
    summary: "Fruits, vegetables, floriculture and post-harvest technology.",
    overview: "Horticulture is the branch of agriculture concerned with intensively cultured plants directly used by man for food, for medicinal purposes, or for esthetic gratification. Horticulture is the science and art involved in the cultivation, propagation, processing and marketing of ornamental plants, flowers, turf, vegetables, fruits, and nuts. It is unique among plant sciences because it not only involves science and technology, but it also incorporates art and principles of design. The department of horticulture in JKKMCAS has been teaching the scientific methodologies and techniques of the cultivation, marketing and value addition of variety of horticultural crops.",
    cover: "/dept-horti.jpg",
    subjects: [
      {
        id: "horticulture-core",
        title: "Horticulture",
        desc: "Horticulture is a science, as well as, an art of production, utilization and improvement of horticultural crops, such as fruits and vegetables, spices and condiments, flowers, ornamental, plantation, medicinal and aromatic plants. Horticulture has gained importance in the recent years as a important component in agriculture in India. The new impetus is given to the horticultural crops mainly for the cultivation of fruits and vegetables which constitute an important segment of Indian Dietary System (IDS).",
        courses: [
          { code: "HOR 111", title: "Fundamentals of Horticulture", credits: "1+1" },
          { code: "HOR 112", title: "Production Technology for Fruit and Plantation Crops", credits: "1+1" },
          { code: "HOR 211", title: "Production Technology for Vegetables and Spices", credits: "1+1" },
          { code: "HOR 212", title: "Production Technology for Ornamental Crops, MAP and Landscaping", credits: "1+1" },
          { code: "HOR 311", title: "Post harvest management and value addition of fruits and vegetable crops", credits: "1+1" },
        ],
      },
      {
        id: "forestry",
        title: "Forestry",
        desc: "Educating forestry has a key importance in present day agriculture. Incorporating forest trees in agricultural fields are reported to support the agriculturist in a myriad of ways to promote sustainable agriculture. It plays a remarkable role in stabilizing the soils and climate, regulation of water flow, providing a habitat for pollinators and natural predators of agricultural pests.",
        courses: [
          { code: "FOR 111", title: "Introduction to Forestry", credits: "1+1" },
        ],
      },
      {
        id: "food-science",
        title: "Food Science and Nutrition",
        quote: "“The main purpose of food science is to keep our food supply safe and to offer options to our consumers that are healthy,” -Fajardo-Lira",
        desc: "Most food materials are of biological origin. Hence food science concerned about the processes including harvesting, processing, distribution, storage and preparation food materials. The commitment of food science and nutrition is to advancing the science of food, ensuring a safe and abundant food supply, and contributing to healthier people everywhere is integral to that evolution.",
        courses: [
          { code: "FSN 111", title: "Principles of Food Science and Nutrition", credits: "1+1" },
        ],
      },
    ],
  },
  "social-science": {
    name: "Department of Social Science",
    summary: "Agricultural economics, extension and rural sociology.",
    overview: "Social science is an academic discipline concerned with society and the relationships among individuals within a society, which often rely primarily on empirical approaches. The department of Social Sciences in JKKMCAS aims to teach the different economics strategies at both farm and national level and different extension methodologies to the under graduate students and extension services to the farmers of this locality.",
    cover: "/dept-social.jpg",
    subjects: [
      {
        id: "economics",
        title: "Agricultural Economics",
        desc: "Agricultural Economics is an applied field of economics concerned with the application of economic theory in optimizing the production and distribution of food and fiber. Agricultural economics is the study of the allocation, distribution, and utilization of the resources used, along with the commodities produced, by farming.",
        courses: [
          { code: "AEC 101", title: "Fundamentals of Agricultural Economics", credits: "1+1" },
          { code: "AEC 201", title: "Farm Management, Production and Resource Economics", credits: "1+1" },
          { code: "AEC 301", title: "Agricultural Marketing Trade & Prices", credits: "2+1" },
          { code: "AEC 302", title: "Agricultural Finance and Co-Operation", credits: "1+1" },
        ],
      },
      {
        id: "extension",
        title: "Agricultural Extension",
        desc: "Agricultural Extension is the application of scientific research and knowledge to agricultural practices through farmer education. Generally, Agricultural Extension can be defined as the “delivery of information inputs to farmers. The role of extension services is invaluable in teaching farmers how to improve their productivity.",
        courses: [
          { code: "AEX 101", title: "Rural Sociology & Educational Psychology", credits: "2+0" },
          { code: "AEX 102", title: "Fundamentals of Agricultural Extension Education", credits: "2+1" },
          { code: "AEX 201", title: "Communication Skills and Personality Development", credits: "1+1" },
          { code: "AEX 301", title: "Entrepreneurship Development and Business Communication", credits: "1+1" },
        ],
      },
      {
        id: "statistics",
        title: "Agricultural Statistics",
        desc: "The importance of statistical science in agriculture is obvious, where the collection, analysis and interpretation of numerical data are concerned. Тhe agricultural researches are mainly based on the application of statistical methods and procedures which are helpful in interpretation of data that are measured in agricultural experiments.",
        courses: [
          { code: "MAT 111", title: "Elementary Mathematics", credits: "1+1" },
          { code: "STA 211", title: "Statistical Methods", credits: "1+1" },
        ],
      },
      {
        id: "management",
        title: "Agricultural and Rural Management",
        desc: "This management and administration in rural and agro-based setup require a dedicated team of qualified and skilled professionals who have expertise in the domain to bring out effective and efficient changes. Agri-business Management and Rural Development course is a specific and extensive academic underpinning which deals with industry-specific knowledge and skills that students should have in order to make a significant contribution the organizations in which they would be working.",
        courses: [
          { code: "ARM 301", title: "Entrepreneurship Development and Business Management", credits: "1+1" },
        ],
      },
      {
        id: "humanities",
        title: "Humanities, Physical Science and Computer Science",
        desc: "In the department of Humanities, Physical Science and Computer Science, language courses are offered in order to develop the interpersonal and communicative skills of the agricultural graduates. Computer courses are offered to teach the basic computer operating skills to the students.",
        courses: [
          { code: "TAM 101", title: "Ilakkiyangalil Vaelanmaiyum Ariviyal Thamizh Payanakkamum", credits: "0+1" },
          { code: "ENG 101", title: "Development Education", credits: "0+1" },
          { code: "ENG 101", title: "Comprehension & Communication Skills in English", credits: "1+1" },
          { code: "NSS/NCC 101", title: "NSS/NCC", credits: "0+1" },
          { code: "PED 101", title: "Physical Education", credits: "0+1" },
          { code: "PED 102", title: "Yoga for Human Excellence", credits: "0+1" },
        ],
      },
    ],
  },
};
