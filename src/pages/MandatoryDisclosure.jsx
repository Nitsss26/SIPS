import { motion } from "framer-motion";
import { FileText, Download, Eye } from "lucide-react";

const pdfs = [
  { name: "Mandatory Disclosure Details", file: "Mandatory Disclosure Details.pdf" },
  { name: "Trust / Society Details", file: "Trust.pdf" },
  { name: "Recognition Certificate", file: "Recognition.pdf" },
  { name: "Building Safety Certificate", file: "Building Safety.pdf" },
  { name: "Fire Safety Certificate", file: "Fire Safety.pdf" },
  { name: "Water & Sanitation Certificate", file: "Water Sanitation Certificate.pdf" },
  { name: "Fee Structure of the School", file: "FEE_STRUCTURE_OF_THE_SCHOOL.jpeg" },
  { name: "Annual Academic Calendar", file: "ANNUAL_ACADEMIC_CALENDER.pdf" },
  { name: "List of School Management Committee (SMC)", file: "LIST_OF_SCHOOL_MANAGEMENT_COMMITTEE_SMC.jpeg" },
  { name: "List of Parents Teachers Association (PTA) Members", file: "LIST_OF_PARENTS_TEACHERS_ASSOCIATION_PTA_MEMBERS.pdf" },
];

const MandatoryDisclosure = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      {/* Header Section */}
      <div className="bg-indigo-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Mandatory Public Disclosure
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-indigo-200 max-w-2xl mx-auto text-lg"
          >
            Important documents and certificates relating to Sahodara International Public School
          </motion.p>
        </div>
      </div>

      {/* PDF List Section */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pdfs.map((pdf, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 text-lg">{pdf.name}</h3>
                  <p className="text-slate-500 text-sm">
                    {pdf.file.toLowerCase().endsWith(".pdf") ? "PDF Document" : "Image Document"}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={`/disclosure/${pdf.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  title="View Document"
                >
                  <Eye size={20} />
                </a>
                <a
                  href={`/disclosure/${pdf.file}`}
                  download
                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  title="Download Document"
                >
                  <Download size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MandatoryDisclosure;
