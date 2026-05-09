import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowLeft, ExternalLink, FileText, Share2, Info } from "lucide-react";
import { API_BASE_URL, getFullUrl } from "@/config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NewsDetail() {
  const { id } = useParams();
  const [news, setNews] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/home_api.php`)
      .then(res => res.json())
      .then(data => {
        const item = data.news.find((n: any) => n.id.toString() === id);
        setNews(item);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!news) return <div className="min-h-screen flex items-center justify-center">News not found</div>;

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      
      {/* Premium Header - No Image */}
      <section className="relative pt-32 pb-16 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-600 mb-8 transition-colors text-sm font-bold">
            <ArrowLeft className="w-4 h-4" /> BACK TO ALL NEWS
          </Link>
          
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-3 py-1 rounded-lg bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-100"
            >
              {news.type || "Official Update"}
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6 leading-tight"
            >
              {news.title}
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-6 text-slate-400 text-sm"
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-500" />
                {news.date}
              </div>
              <div className="h-4 w-[1px] bg-slate-200" />
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Official Announcement
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section - Focused Layout */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-100 shadow-sm">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="prose prose-lg max-w-none text-slate-600 leading-relaxed mb-12"
              >
                {news.content ? (
                  <div className="whitespace-pre-wrap">{news.content}</div>
                ) : (
                  <p className="text-xl text-slate-500 italic">{news.summary}</p>
                )}
              </motion.div>

              {/* Attachments & Links Box */}
              {(news.external_link || news.pdf_url) && (
                <div className="p-8 rounded-2xl bg-slate-50 border border-dashed border-slate-200">
                  <h3 className="font-heading font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Info className="w-5 h-5 text-emerald-500" /> 
                    Related Documents & Links
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {news.external_link && (
                      <a 
                        href={news.external_link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
                      >
                        Visit Official Link <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {news.pdf_url && (
                      <a 
                        href={getFullUrl(news.pdf_url)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-600 border border-emerald-100 rounded-xl font-bold hover:bg-emerald-50 transition-all shadow-sm"
                      >
                        Download PDF Attachment <FileText className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Simple Footer Note */}
            <div className="mt-12 text-center text-slate-400 text-sm">
              <p>For further queries regarding this announcement, please contact the college office.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
