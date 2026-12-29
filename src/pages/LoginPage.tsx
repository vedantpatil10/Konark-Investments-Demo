import CompanyLogo from '../components/CompanyLogo';
import LoginForm from '../components/LoginForm';
export default function LoginPage() {
  return (
    <main className="login-page">
      <section className="login">
        <CompanyLogo/>
        <LoginForm/>
      </section>
      <footer className="login-footer">Developed by TechExcel Solutions Pvt. Ltd (SecurityPatch-1.0.0)</footer>
    </main>
  );
}
