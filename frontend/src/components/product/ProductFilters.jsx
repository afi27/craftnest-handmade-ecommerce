export default function ProductFilters({
  search,
  setSearch,
  categoryId,
  setCategoryId,
  sort,
  setSort,
  categories,
}) {
  return (
    <div className="card-soft mb-8 grid gap-4 p-5 md:grid-cols-3">
      <div>
        <label className="mb-2 block text-sm font-bold text-text-dark">
          Search Products
        </label>
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search handmade items..."
          className="input-field"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-text-dark">
          Category
        </label>
        <select
          value={categoryId}
          onChange={(event) => setCategoryId(event.target.value)}
          className="input-field"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-text-dark">
          Sort By
        </label>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="input-field"
        >
          <option value="">Newest First</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="name-a-z">Name: A to Z</option>
        </select>
      </div>
    </div>
  );
}