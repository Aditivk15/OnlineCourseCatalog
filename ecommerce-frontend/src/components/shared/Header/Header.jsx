//import TopBar from "./TopBar";
/*import Logo from "./Logo";
import NavMenu from "./NavMenu";
import AuthActions from "./AuthActions";

const Header = () => {
  return (
    <header className="w-full">
      <TopBar />

      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Logo />
          <NavMenu />
          <AuthActions />
        </div>
      </div>
    </header>
  );
};

export default Header;

import Logo from "./Logo";
import NavMenu from "./NavMenu";
import AuthActions from "./AuthActions";

const Header = () => {
  return (
    <header className="bg-white shadow">
        <TopBar />
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Logo />
        <NavMenu />
        <AuthActions />
      </div>
    </header>
  );
};

export default Header;
*/

import TopBar from "./TopBar";
import Logo from "./Logo";
import NavMenu from "./NavMenu";
import AuthActions from "./AuthActions";

const Header = () => {
  return (
    <header className="w-full sticky top-0 z-50">
      
      <TopBar />

     
      <div className="bg-white border-b pt-4">
        
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 pb-4">
          <Logo />
          <NavMenu />
          <AuthActions />
        </div>
      </div>
    </header>
  );
};

export default Header;
