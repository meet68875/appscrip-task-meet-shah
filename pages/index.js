import ProductListingPage from '@/components/ProductListing/ProductListing';
import { fetchProducts, fetchCategories } from '@/pages/api/productFilterAPI';

export default function Home({ initialProducts, categories }) {
  return <ProductListingPage initialProducts={initialProducts} categories={categories} />;
}

export async function getServerSideProps() {
  const [initialProducts, categories] = await Promise.all([
    fetchProducts(),
    fetchCategories(),
  ]);

  return {
    props: {
      initialProducts,
      categories,
    },
  };
}
