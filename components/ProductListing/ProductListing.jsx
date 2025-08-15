"use client";

import Head from "next/head";
import { useState, useMemo } from "react";

import TopBar from "./TopBar";
import SearchBar from "./SearchBar";
import ContentArea from "./ContentArea";

export default function ProductListingPage({ initialProducts, categories }) {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    total: initialProducts.length,
    customizable: false,
    idealFor: "All",
    occasion: "All",
    work: "All",
    fabric: "All",
    segment: "All",
    suitableFor: "All",
    rawMaterials: "All",
    pattern: "All",
    category: "All",
    sort: "recommended",
  });

  const toggleSidebar = () => {
    setIsSidebarVisible((prev) => !prev);
  };

  const onFilterChange = (key, val) => {
    setFilters((f) => ({ ...f, [key]: val }));
  };

  const sorted = useMemo(() => {
    let list = [...initialProducts];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }

    if (filters.category && filters.category !== "All") {
      list = list.filter((p) => p.category === filters.category);
    }

    switch (filters.sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        list.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "name-desc":
        list.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }

    return list;
  }, [initialProducts, filters, search]);

  return (
    <>
      <Head>
        <title>Discover Our Products | Kampus Store</title>
        <meta
          name="description"
          content="Shop 3,425+ items across categories. Filter by fabric, occasion, pattern and more. Discover our products today."
        />
      </Head>

      <section className="max-w-[1280px] mx-auto px-4 py-6">
        <TopBar
          count={sorted.length}
          categories={categories}
          filters={filters}
          onFilterChange={onFilterChange}
          toggleSidebar={toggleSidebar}
          isSidebarVisible={isSidebarVisible}
        />

        <ContentArea
          isSidebarVisible={isSidebarVisible}
          filters={filters}
          onFilterChange={onFilterChange}
          search={search}
          setSearch={setSearch}
          products={sorted}
        />
      </section>
    </>
  );
}
