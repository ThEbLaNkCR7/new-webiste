import "@fortawesome/fontawesome-free/css/all.min.css";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/layouts/MainLayout/MainLayout";
import SearchProvider from "./contexts/searchContext";
import "./index.css";
import { publicRoutes } from "./routes/publicRoutes";
import "@fontsource/montserrat";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/400-italic.css";
import ScrollToTop from "./components/elements/ScrollToTop/ScrollToTop";
import ProjectDetailsPage from "./containers/Ourprojects/ProjectDetails";
import ProjectListPage from "./containers/Ourprojects/ProjectListPage";
import { CategoryProvider } from "./contexts/CategoryContext";
import CompletedSubcategoryPage from "./containers/Ourprojects/CompletedSubcategoryPage";
import SanityServiceDetailPage from "./containers/Services/SanityServiceDetailPage";
import SanityProductDetailPage from "./containers/Products/SanityProductDetailPage"; // ✅ Import product detail page

function App() {
  return (
    <div className="App">
      <SearchProvider>
        <CategoryProvider>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              {publicRoutes.map((route) => (
                <Route key={route.path} path={route.path} element={route.component} />
              ))}

              <Route path="/projects" element={<ProjectListPage />} />
              <Route path="/projects/completed-subcategories" element={<CompletedSubcategoryPage />} />
              <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />

              <Route path="/services" element={<SanityServiceDetailPage />} />
              <Route path="/services/:slug" element={<SanityServiceDetailPage />} />

              {/* ✅ Add product detail route here */}
              <Route path="/products/:slug" element={<SanityProductDetailPage />} />
            </Route>
          </Routes>
          <ScrollToTop />
        </CategoryProvider>
      </SearchProvider>
    </div>
  );
}

export default App;
