import { useState, useEffect } from "react";
import QuizFlow from "@/components/QuizFlow";
import ProductGrid from "@/components/ProductGrid";

const Index = () => {
  const [quizCompleted, setQuizCompleted] = useState(() => {
    return sessionStorage.getItem("quizCompleted") === "true";
  });

  const handleComplete = () => {
    setQuizCompleted(true);
    sessionStorage.setItem("quizCompleted", "true");
  };

  if (!quizCompleted) {
    return <QuizFlow onComplete={handleComplete} />;
  }

  return <ProductGrid />;
};

export default Index;
