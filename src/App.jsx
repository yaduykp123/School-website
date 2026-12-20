import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import api from './services/api';
import { defaultContact } from './data/schoolData';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Infrastructure from './pages/Infrastructure';
import Facilities from './pages/Facilities';
import StudentLife from './pages/StudentLife';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import News from './pages/News';
import ParentCorner from './pages/ParentCorner';
import StudentCorner from './pages/StudentCorner';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import PortalLogin from './pages/PortalLogin';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';


function App() {
  const [contact, setContact] = useState(defaultContact);

  useEffect(() => {
    api
      .get('/contact')
      .then((res) => {
        if (res.data) setContact(res.data);
      })
      .catch(() => {});
  }, []);

  return (
    <BrowserRouter>
        <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={<AdminDashboard onContactUpdated={setContact} />}
        />

        <Route
          path="/"
          element={
            <Layout contact={contact}>
              <Home contact={contact} />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout contact={contact}>
              <About />
            </Layout>
          }
        />
        <Route
          path="/academics"
          element={
            <Layout contact={contact}>
              <Academics />
            </Layout>
          }
        />
        <Route
          path="/admissions"
          element={
            <Layout contact={contact}>
              <Admissions contact={contact} />
            </Layout>
          }
        />
        <Route
          path="/infrastructure"
          element={
            <Layout contact={contact}>
              <Infrastructure />
            </Layout>
          }
        />
        <Route
          path="/facilities"
          element={
            <Layout contact={contact}>
              <Facilities />
            </Layout>
          }
        />
        <Route
          path="/student-life"
          element={
            <Layout contact={contact}>
              <StudentLife />
            </Layout>
          }
        />
        <Route
          path="/events"
          element={
            <Layout contact={contact}>
              <Events />
            </Layout>
          }
        />
        <Route
          path="/gallery"
          element={
            <Layout contact={contact}>
              <Gallery />
            </Layout>
          }
        />
        <Route
          path="/news"
          element={
            <Layout contact={contact}>
              <News />
            </Layout>
          }
        />
        <Route
          path="/parent-corner"
          element={
            <Layout contact={contact}>
              <ParentCorner />
            </Layout>
          }
        />
        <Route
          path="/student-corner"
          element={
            <Layout contact={contact}>
              <StudentCorner />
            </Layout>
          }
        />
        <Route
          path="/careers"
          element={
            <Layout contact={contact}>
              <Careers />
            </Layout>
          }
        />
        <Route
          path="/contact"
          element={
            <Layout contact={contact}>
              <Contact contact={contact} />
            </Layout>
          }
        />
        <Route
          path="/login/parent"
          element={
            <Layout contact={contact}>
              <PortalLogin portalType="Parent" />
            </Layout>
          }
        />
        <Route
          path="/login/student"
          element={
            <Layout contact={contact}>
              <PortalLogin portalType="Student" />
            </Layout>
          }
        />
        <Route
          path="*"
          element={
            <Layout contact={contact}>
              <Home contact={contact} />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
