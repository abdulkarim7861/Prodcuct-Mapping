const categories = [
  { id: 1, name: "Electronics" },
  { id: 2, name: "Fashion" },
  { id: 3, name: "Home Appliances" },
  { id: 4, name: "Beauty" },
];

const Categories = () => {
  return (
    <section className="categories">
      <h2>Shop by Category</h2>
      <div className="category-grid">
        {categories.map((cat) => (
          <div key={cat.id} className="category-card">
            {cat.name}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
