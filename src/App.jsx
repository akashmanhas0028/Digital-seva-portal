import Navbar from "./Components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Services from "./Pages/Services";
import ApplyForm from "./Pages/ApplyForm";
import Preview from "./Pages/Preview";
import Success from "./Pages/Success";
import RecruitmentAlerts from "./Pages/RecruitmentAlerts";
import AdminDashboard from "./Pages/AdminDashboard";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import { FormProvider } from "./utils/FormContext";

const App = () => {
  return (
    <FormProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/apply" element={<ApplyForm />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/success" element={<Success />} />
            <Route path="/recruitment-alerts" element={<RecruitmentAlerts />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </FormProvider>
  );
};

export default App;
