import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container, Typography } from "@mui/material";
import UrlForm from "./components/UrlForm";
import UrlList from "./components/UrlList";
import StatsPage from "./components/StatsPage";
import RedirectHandler from "./components/RedirectHandler";

export default function App() {
  return (
    <Router>
      <Container maxWidth="md">
        <Typography variant="h4" align="center" gutterBottom>
          URL Shortener
        </Typography>
        <Routes>
          <Route path="/" element={<>
            <UrlForm />
            <UrlList />
          </>} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/:shortcode" element={<RedirectHandler />} />
        </Routes>
      </Container>
    </Router>
  );
}
