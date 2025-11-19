
// function Navigation() {
//   return (
//     <div className="tw:flex tw:gap-x-4 tw:w-full tw:items-center">
//       <div>text</div>
//       <div className="tw:grow tw:mx-12 tw:gap-x-4 tw:justify-center tw:flex tw:items-center">
//         <div>text</div>
//         <div>text</div>
//         <div>text</div>
//         <div>text</div>
//       </div>
//       <div>text</div>
//     </div>
//   );
// }


import React from 'react';
import MainLogo from "../assets/main-logo.svg";
const Navigation = () => {
  return (
    <div className='container'>
        <nav>
            <div className='tw:flex tw:w-100'>
                <div className='main-logo'>
                    <img src={MainLogo} alt="main-logo-banner" width="105.21" height="20.04"/>
                </div>

                <div >
                    <ul className='tw:flex'>
                        <li className='nav-items'>
                            <a href="features">Features</a>
                        </li>
                        <li className='nav-items'>
                            <a href="pricing">Pricing</a>
                        </li>
                        <li className='nav-items'>
                            <a href="#conatct">Conatct Us</a>
                        </li>
                        <li className='nav-items'>
                            <a href="#about">About US</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <button type="button" className="btn text-capitalize nav-btn-text quote-btn">Log in</button>
                </div>

            </div>
        </nav>
      
    </div>
  );
}

export default Navigation;


// export default Navigation;
