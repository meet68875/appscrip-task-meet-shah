import DiscoverProducts from "../DiscoverProducts";
import Footer from "./Footer";
import Header from "./Header";


export default function Layout({ children }) {
  return (
    <>
      <Header />
      <DiscoverProducts/>

      <main>{children}</main>
      <Footer />
    </>
  );
}
