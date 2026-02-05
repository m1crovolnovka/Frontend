import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-3 mt-auto" style={{ backgroundColor: '#071224', color: '#aab4c8', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        <div className="row">
          <div className="col-lg-5 col-md-6">
            <h5 className="text-white fw-bold mb-3">PrimeTools</h5>
            <p className="small">The best construction tool store of 2026. We offer only trusted products with high quality.</p>
          </div>
         
          <div className="col-lg-6 col-md-6">
            <h6 className="text-white fw-bold mb-3">Contacts</h6>
            <div className="row">
            <div className='col-lg-6 '>
              <ul className="list-unstyled small">
              <li className="mb-2">Address: Minsk, st. Petrusya Brovki, 6</li>
              <li className="mb-2">Phone: +375 (33) 333-33-33</li>
            </ul>
            </div>
             <div className='col-lg-6 '>
              <ul className="list-unstyled small">
              <li className="mb-2">Email: support@prime-tools.com</li>
              </ul>
            </div>
            </div>
            
          </div>
        </div>
        <hr className="opacity-10" />
        <div className="text-center small">
          © 2026 PrimeTools Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;