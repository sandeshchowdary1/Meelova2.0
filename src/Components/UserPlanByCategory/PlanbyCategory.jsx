// src/components/UserPlanByCategory/PlanbyCategory.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import U_PBcategory_Home from './U_PBcategory_Home';

const PlanbyCategory = () => {
  const location = useLocation();

  const categoryId = location.state?.categoryId || null;
  const categoryName = location.state?.categoryName || 'Category';

  // 🔹 filters coming from Hero (optional)
  const filters = location.state?.filters || null;

  if (!categoryId && !categoryName) {
    return (
      <div className="upc-by-event-wrapper">
        <p style={{ padding: '1rem' }}>
          No category selected. Please go back and choose a category from the home page.
        </p>
      </div>
    );
  }

  return (
    <div className="upc-by-event-wrapper">
      <U_PBcategory_Home
        categoryId={categoryId}
        categoryName={categoryName}
        filters={filters}   // 👈 pass down
      />
    </div>
  );
};

export default PlanbyCategory;
