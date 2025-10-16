import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Search, BookOpen, Video, File } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import '../styles/Documentation.css';

const Documentation = () => {
  const { isDarkMode } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Materials', icon: <BookOpen size={20} /> },
    { id: 'gate', name: 'GATE', icon: <FileText size={20} /> },
    { id: 'ese', name: 'ESE', icon: <FileText size={20} /> },
    { id: 'upsc', name: 'UPSC', icon: <FileText size={20} /> },
    { id: 'ssc', name: 'SSC', icon: <FileText size={20} /> },
    { id: 'railway', name: 'RAILWAY', icon: <FileText size={20} /> }
  ];

  const materials = [
    {
      id: 1,
      title: 'Mathematics Formulas Handbook',
      category: 'gate',
      type: 'PDF',
      size: '2.4 MB',
      pages: 45,
      downloads: 1247,
      description: 'Complete formula sheet for GATE Mathematics section'
    },
    {
      id: 2,
      title: 'Physics Concepts Video Series',
      category: 'ese',
      type: 'VIDEO',
      duration: '2h 30m',
      size: '150 MB',
      downloads: 856,
      description: 'Video lectures covering fundamental physics concepts'
    },
    {
      id: 3,
      title: 'Chemistry Reactions Guide',
      category: 'gate',
      type: 'PDF',
      size: '1.8 MB',
      pages: 32,
      downloads: 932,
      description: 'Important chemical reactions and mechanisms'
    },
    {
      id: 4,
      title: 'General Studies Notes',
      category: 'upsc',
      type: 'PDF',
      size: '3.2 MB',
      pages: 68,
      downloads: 2105,
      description: 'Comprehensive GS notes for UPSC preparation'
    },
    {
      id: 5,
      title: 'Quantitative Aptitude',
      category: 'ssc',
      type: 'PDF',
      size: '2.1 MB',
      pages: 52,
      downloads: 1789,
      description: 'Quantitative aptitude practice problems and solutions'
    },
    {
      id: 6,
      title: 'Reasoning Techniques',
      category: 'railway',
      type: 'PDF',
      size: '1.5 MB',
      pages: 28,
      downloads: 1342,
      description: 'Logical reasoning techniques and shortcuts'
    }
  ];

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || material.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (material) => {
    alert(`Downloading: ${material.title}`);
    // In real app, this would trigger actual download
  };

  return (
    <div className={`documentation ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="documentation-container">
        <motion.header 
          className="doc-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Study Documentation</h1>
          <p>Access comprehensive study materials for your exam preparation</p>
        </motion.header>

        {/* Search and Filter Section */}
        <motion.section 
          className="search-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search study materials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.icon}
                {category.name}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Materials Grid */}
        <motion.section 
          className="materials-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {filteredMaterials.map((material, index) => (
            <motion.div
              key={material.id}
              className="material-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="material-header">
                <div className="material-type">
                  {material.type === 'PDF' ? <File size={24} /> : <Video size={24} />}
                  <span className="type-badge">{material.type}</span>
                </div>
                <div className="material-category">
                  {categories.find(cat => cat.id === material.category)?.name}
                </div>
              </div>

              <div className="material-content">
                <h3>{material.title}</h3>
                <p>{material.description}</p>
                
                <div className="material-meta">
                  {material.type === 'PDF' ? (
                    <>
                      <span>{material.pages} pages</span>
                      <span>•</span>
                    </>
                  ) : (
                    <>
                      <span>{material.duration}</span>
                      <span>•</span>
                    </>
                  )}
                  <span>{material.size}</span>
                  <span>•</span>
                  <span>{material.downloads} downloads</span>
                </div>
              </div>

              <div className="material-actions">
                <motion.button 
                  className="download-btn"
                  onClick={() => handleDownload(material)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Download size={18} />
                  Download
                </motion.button>
                <button className="preview-btn">
                  Preview
                </button>
              </div>
            </motion.div>
          ))}
        </motion.section>

        {filteredMaterials.length === 0 && (
          <motion.div 
            className="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <FileText size={48} />
            <h3>No materials found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Documentation;