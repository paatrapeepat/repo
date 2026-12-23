export const LING_COURSE_TYPES = {
  core: { label: 'แกน', fullLabel: '[แกน] วิชาแกนหลัก', badgeClass: 'bg-blue-100 text-blue-800' },
  ext:  { label: 'ต่อยอด', fullLabel: '[ต่อยอด] วิชาพื้นฐาน/ต่อยอด', badgeClass: 'bg-teal-100 text-teal-800' },
  elec: { label: 'เลือก', fullLabel: '[เลือก] วิชาเลือกเฉพาะทาง', badgeClass: 'bg-purple-100 text-purple-800' }
};

export const LING_COURSES = [
  { id: 'c01', year: 1, sem: 1, type: 'ext',  th: 'ภาษาศาสตร์เบื้องต้น', en: 'Introduction to Linguistics', credits: 3 },
  { id: 'c02', year: 1, sem: 1, type: 'core', th: 'สัทศาสตร์', en: 'Phonetics', credits: 3 },
  { id: 'c03', year: 1, sem: 1, type: 'ext',  th: 'ตรรกศาสตร์รูปนัยและคณิตศาสตร์เต็มหน่วยสำหรับภาษาศาสตร์', en: 'Formal Logic & Discrete Mathematics', credits: 3 },
  { id: 'c04', year: 1, sem: 2, type: 'core', th: 'สัทวิทยา', en: 'Phonology', credits: 3 },
  { id: 'c05', year: 1, sem: 2, type: 'ext',  th: 'สถิติศาสตร์และการวิเคราะห์ข้อมูลสำหรับภาษาศาสตร์', en: 'Statistics & Quantitative Methods', credits: 3 },
  { id: 'c06', year: 1, sem: 2, type: 'ext',  th: 'การเขียนโปรแกรมและทักษะเชิงคำนวณสำหรับนักภาษาศาสตร์', en: 'Programming & Computational Skills', credits: 3 },
  { id: 'c07', year: 2, sem: 1, type: 'core', th: 'วิทยาหน่วยคำ', en: 'Morphology', credits: 3 },
  { id: 'c08', year: 2, sem: 1, type: 'core', th: 'วากยสัมพันธ์', en: 'Syntax', credits: 3 },
  { id: 'c09', year: 2, sem: 1, type: 'ext',  th: 'ภาษาต่างประเทศต่างโครงสร้างและภาษาโบราณสำหรับนักภาษาศาสตร์', en: 'Typologically Diverse & Classical Languages', credits: 3 },
  { id: 'c10', year: 2, sem: 1, type: 'elec', th: 'ภาษาศาสตร์คลังข้อมูล', en: 'Corpus Linguistics', credits: 3 },
  { id: 'c11', year: 2, sem: 2, type: 'core', th: 'อรรถศาสตร์', en: 'Semantics', credits: 3 },
  { id: 'c12', year: 2, sem: 2, type: 'core', th: 'ภาษาศาสตร์สังคม', en: 'Sociolinguistics', credits: 3 },
  { id: 'c13', year: 2, sem: 2, type: 'ext',  th: 'ภาษาศาสตร์แบบลักษณ์และสากลลักษณ์ทางภาษา', en: 'Linguistic Typology & Language Universals', credits: 3 },
  { id: 'c14', year: 2, sem: 2, type: 'elec', th: 'ภาษาศาสตร์ภาษามือ', en: 'Sign Language Linguistics', credits: 3 },
  { id: 'c15', year: 2, sem: 2, type: 'elec', th: 'พจนานุกรมวิทยาและศัพท์วิทยา', en: 'Lexicography & Lexicology', credits: 3 },
  { id: 'c16', year: 3, sem: 1, type: 'core', th: 'วัจนปฏิบัติศาสตร์', en: 'Pragmatics', credits: 3 },
  { id: 'c17', year: 3, sem: 1, type: 'core', th: 'จิตภาษาศาสตร์', en: 'Psycholinguistics', credits: 3 },
  { id: 'c18', year: 3, sem: 1, type: 'ext',  th: 'ระเบียบวิธีวิจัยและสถิติทางภาษาศาสตร์', en: 'Research Methods & Quantitative Linguistics', credits: 3 },
  { id: 'c19', year: 3, sem: 1, type: 'elec', th: 'ภาษาศาสตร์ปริชาน', en: 'Cognitive Linguistics', credits: 3 },
  { id: 'c20', year: 3, sem: 1, type: 'elec', th: 'ภาษาศาสตร์มานุษยวิทยาและภาษาศาสตร์ชาติพันธุ์', en: 'Anthropological Linguistics & Ethnolinguistics', credits: 3 },
  { id: 'c21', year: 3, sem: 1, type: 'elec', th: 'การรับภาษาแรกและพัฒนาการทางภาษา', en: 'First Language Acquisition', credits: 3 },
  { id: 'c22', year: 3, sem: 2, type: 'core', th: 'ภาษาศาสตร์เชิงประวัติ', en: 'Historical Linguistics', credits: 3 },
  { id: 'c23', year: 3, sem: 2, type: 'core', th: 'ภาษาศาสตร์คอมพิวเตอร์', en: 'Computational Linguistics', credits: 3 },
  { id: 'c24', year: 3, sem: 2, type: 'elec', th: 'การวิเคราะห์ปริจเฉทและภาษาศาสตร์ตัวบท', en: 'Discourse Analysis & Text Linguistics', credits: 3 },
  { id: 'c25', year: 3, sem: 2, type: 'elec', th: 'ประสาทภาษาศาสตร์', en: 'Neurolinguistics', credits: 3 },
  { id: 'c26', year: 3, sem: 2, type: 'elec', th: 'ภาษาศาสตร์ประยุกต์และการรับภาษาที่สอง', en: 'Applied Linguistics & Second Language Acquisition', credits: 3 },
  { id: 'c27', year: 4, sem: 1, type: 'ext',  th: 'ภาษาศาสตร์ภาคสนามและการจัดทำเอกสารภาษา', en: 'Field Linguistics & Language Documentation', credits: 3 },
  { id: 'c28', year: 4, sem: 1, type: 'ext',  th: 'ภาษาศาสตร์เฉพาะภาษาและเฉพาะภูมิภาค', en: 'Language & Area-Specific Linguistics', credits: 3 },
  { id: 'c29', year: 4, sem: 1, type: 'elec', th: 'วัจนลีลาศาสตร์และการแปลศึกษา', en: 'Stylistics & Translation Studies', credits: 3 },
  { id: 'c30', year: 4, sem: 1, type: 'elec', th: 'ภาษาศาสตร์เชิงคลินิก', en: 'Clinical Linguistics', credits: 3 },
  { id: 'c31', year: 4, sem: 2, type: 'ext',  th: 'ประวัติความคิดทางภาษาศาสตร์และปรัชญาภาษา', en: 'History of Linguistics & Philosophy of Language', credits: 3 },
  { id: 'c32', year: 4, sem: 2, type: 'elec', th: 'ภาษาศาสตร์เชิงวิวัฒนาการและชีวภาษาศาสตร์', en: 'Evolutionary Linguistics & Biolinguistics', credits: 3 },
  { id: 'c33', year: 4, sem: 2, type: 'elec', th: 'นิติภาษาศาสตร์', en: 'Forensic Linguistics', credits: 3 }
];

export function getCourseSummary(courses = LING_COURSES) {
  const byType = { core: 0, ext: 0, elec: 0 };
  let totalCredits = 0;
  for (const c of courses) {
    totalCredits += Number(c.credits) || 0;
    if (byType[c.type] !== undefined) byType[c.type] += 1;
  }
  return { totalCourses: courses.length, totalCredits, byType };
}
