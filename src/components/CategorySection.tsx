
import { useState, useEffect } from "react";
import MovieCarousel from "./MovieCarousel";

interface CategorySectionProps {
  title: string;
  category: string;
}

const CategorySection = ({ title, category }: CategorySectionProps) => {
  const [movies] = useState([
    {
      id: 5,
      title: "Oʻzbekiston Tarixi",
      poster: "https://images.unsplash.com/photo-1489599808200-9e7cf6f20ea4?w=400&h=600&fit=crop",
      rating: 8.1,
      year: 2024
    },
    {
      id: 6,
      title: "Buxoro Qissasi",
      poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
      rating: 7.9,
      year: 2024
    },
    {
      id: 7,
      title: "Fargʻona Vodiysi",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
      rating: 8.3,
      year: 2023
    },
    {
      id: 8,
      title: "Andijon Ertalari",
      poster: "https://images.unsplash.com/photo-1489599808200-9e7cf6f20ea4?w=400&h=600&fit=crop",
      rating: 7.5,
      year: 2023
    }
  ]);

  return <MovieCarousel title={title} movies={movies} />;
};

export default CategorySection;
