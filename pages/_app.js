import Layout from "@/components/Layout/Layout";
import "@/styles/globals.css";
import 'primereact/resources/themes/lara-light-blue/theme.css'; // or any theme
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
export default function App({ Component, pageProps }) {
  return     <Layout>
      <Component {...pageProps} />
    </Layout>

}
