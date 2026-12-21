
import { ScanEye, ArrowRight } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="/" className="brand">
        <div className="brand-icon">
          <ScanEye size={23} />
        </div>
        <span>
          Vision<span className="brand-highlight">Caption</span>
        </span>
      </a>

      <div className="nav-right">
        <span className="model-status">
          <span className="status-dot" />
          AI Model
        </span>

        <a href="#workspace" className="nav-link">
          Workspace <ArrowRight size={15} />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
