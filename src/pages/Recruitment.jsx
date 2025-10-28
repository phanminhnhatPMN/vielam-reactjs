// src/pages/Recruitment.jsx
import { useState } from "react";
import CareerCard from "../components/CareerCard";
import CareerFilter from "../components/CareerFilter";
import { careers } from "../../public/data/careers";

export default function Recruitment() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [sort, setSort] = useState("none");

  // Lấy danh sách danh mục từ dữ liệu
  const categories = ["Tất cả", ...new Set(careers.map(c => c.category))];

  // Lọc & sắp xếp
  const filtered = careers
    .filter(c =>
      (category === "Tất cả" || c.category === category) &&
      c.title.toLowerCase().includes(query.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "asc") return a.salaryNumber - b.salaryNumber;
      if (sort === "desc") return b.salaryNumber - a.salaryNumber;
      return 0;
    });

  return (
    <div className="container mx-auto p-6">
      <CareerFilter
        query={query}
        onQuery={setQuery}
        categories={categories}
        category={category}
        onCategory={setCategory}
        sort={sort}
        onSort={setSort}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(c => (
          <CareerCard key={c.id} career={c} />
        ))}
      </div>
    </div>
  );
}
