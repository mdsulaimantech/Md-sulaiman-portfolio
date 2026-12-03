import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import RootLayout from './components/Layout/RootLayout'
import AdminLayout from './components/Layout/AdminLayout'
import ProtectedRoute from './routes/ProtectedRoute'
import Home from './page/Home'
import About from './page/About'
import Projects from './page/Projects'
import Contact from './page/Contact'
import ProjectDetails from './page/ProjectDetails'
import Login from './page/admin/Login'
import ForgotPassword from './page/admin/ForgotPassword'
import ResetPassword from './page/admin/ResetPassword'
import Dashboard from './page/admin/Dashboard'
import ManageProjects from './page/admin/ManageProjects'
import AddProject from './page/admin/AddProject'
import EditProject from './page/admin/EditProject'
import ManageSkills from './page/admin/ManageSkills'
import ManageExperience from './page/admin/ManageExperience'
import Settings from './page/admin/Settings'
import Messages from './page/admin/Messages'
function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="contact" element={<Contact />} />
          <Route path="projectDetails/:id" element={<ProjectDetails />} />
        </Route>

        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/forgot-password" element={<ForgotPassword />} />
        <Route path="/admin/reset-password" element={<ResetPassword />} />

        <Route path="/admin" element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<ManageProjects />} />
            <Route path="add-project" element={<AddProject />} />
            <Route path="edit-project/:id" element={<EditProject />} />
            <Route path="skills" element={<ManageSkills />} />
            <Route path="experience" element={<ManageExperience />} />
            <Route path="settings" element={<Settings />} />
            <Route path="messages" element={<Messages />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App