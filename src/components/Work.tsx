import { useState, useCallback } from "react";
import "./styles/Work.css";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Diabetic Retinopathy Detection",
    category: "Healthcare AI / Computer Vision",
    description:
      "Developed a machine learning system to detect diabetic retinopathy from retinal fundus images. Applied image preprocessing, feature extraction, and classification algorithms to identify different stages of the disease, enabling early diagnosis and treatment planning for patients at risk of vision loss.",
    tools: "Python, Scikit-learn, Random Forest, SVM, OpenCV, Image Processing",
  },
  {
    title: "Well Scan",
    category: "Healthcare / Automated Organ Analysis",
    description:
      "Built an automated organ health check system that analyzes medical data to assess organ conditions. Integrated machine learning models with a web-based pipeline to provide quick, reliable health assessments, streamlining the diagnostic workflow for healthcare professionals.",
    tools: "Python, Machine Learning, Flask, Data Analytics, Web Pipeline",
  },
  {
    title: "UPI Fraud Detection",
    category: "FinTech Security / Anomaly Detection",
    description:
      "Created a fraud detection system for UPI transactions using machine learning algorithms to identify suspicious patterns and anomalies in real-time payment data. The model flags potentially fraudulent transactions, helping financial institutions reduce losses and protect users from unauthorized payments.",
    tools: "Python, Scikit-learn, Flask, Microservices, Feature Engineering",
  },
  {
    title: "Road Accident Analysis Dashboard",
    category: "Data Analytics / Business Intelligence",
    description:
      "Built an interactive Power BI dashboard to analyze road accident data and uncover patterns related to accident severity, weather conditions, time trends, and geographic distribution. Performed extensive data cleaning and preprocessing in Python to ensure reliable insights for road safety analysis.",
    tools:
      "Python, Pandas, Power BI, Data Cleaning, Data Visualization, Geospatial Analysis",
  },
  {
    title: "Churn Prediction Model",
    category: "Customer Analytics / Machine Learning",
    description:
      "Developed a predictive machine learning model to identify customers likely to churn by analyzing behavioral and transactional data. The system helps businesses proactively take retention actions and improve customer lifetime value.",
    tools:
      "Python, Pandas, Scikit-learn, Logistic Regression, Random Forest, Feature Engineering",
  },
  {
    title: "Next Word Predictor",
    category: "Natural Language Processing",
    description:
      "Built an NLP-based sequence prediction model that predicts the next word in a sentence using deep learning techniques. Implemented text preprocessing, tokenization, and LSTM networks to capture contextual relationships in language data.",
    tools: "Python, TensorFlow, Keras, NLP, LSTM, Tokenization",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-description">
                      <p>{project.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
