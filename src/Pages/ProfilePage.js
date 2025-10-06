import React, { useState } from 'react';

const ProfilePage = () => {
  const [activeSection, setActiveSection] = useState('profile');

  const renderContent = () => {
    switch (activeSection) {
      case 'orders':
        return (
          <div className="orders-section">
            <h2 className='section-title'>My Orders</h2>

            <div className="order-card">
              <img src="/assets/products/prod02.jpg" alt="Banarasi Silk Saree" />
              <div className="order-details">
                <h4>Royal Banarasi Silk Saree</h4>
                <p><strong>Price:</strong> ₹12,999</p>
                <p><strong>Status:</strong> <span className="delivered">Delivered</span></p>
                <p><strong>Order ID:</strong> #ET998877</p>
                <p><strong>Ordered on:</strong> 20 Aug 2025</p>
                <div className="order-actions">
                  <button>View Details</button>
                  <button className='ms-1'>Track Package</button>
                </div>
              </div>
            </div>

            <div className="order-card">
              <img src="/assets/video/hero04.jpg" alt="Kurta Set" />
              <div className="order-details">
                <h4>Handcrafted Silk Kurta Set</h4>
                <p><strong>Price:</strong> ₹8,499</p>
                <p><strong>Status:</strong> <span className="processing">Processing</span></p>
                <p><strong>Order ID:</strong> #ET112233</p>
                <p><strong>Ordered on:</strong> 28 Aug 2025</p>
                <div className="order-actions">
                  <button>View Details</button>
                </div>
              </div>
            </div>

            <div className="order-card">
              <img src="/assets/products/prod01.jpg" alt="Lehenga" />
              <div className="order-details">
                <h4>Bridal Lehenga Choli</h4>
                <p><strong>Price:</strong> ₹35,999</p>
                <p><strong>Status:</strong> <span className="shipped">Shipped</span></p>
                <p><strong>Order ID:</strong> #ET334455</p>
                <p><strong>Ordered on:</strong> 15 Aug 2025</p>
                <div className="order-actions">
                  <button>View Details</button>
                  <button className='ms-1'>Track Package</button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'address':
        return (
          <div className="address-section">
            <h2 className='section-title'>My Addresses</h2>

            <div className="address-card">
              <div className="address-header">
                <h4>Home</h4>
                <button className="edit-btn px-2 rounded">Edit</button>
              </div>
              <p>Priya Sharma</p>
              <p>201, Heritage Apartments, Rajouri Garden</p>
              <p>Delhi, Delhi - 110027</p>
              <p>Mobile: +91 9876543210</p>
            </div>

            <div className="address-card">
              <div className="address-header">
                <h4>Work</h4>
                <button className="edit-btn px-2 rounded">Edit</button>
              </div>
              <p>Priya Sharma</p>
              <p>12th Floor, Connaught Place</p>
              <p>Delhi, Delhi - 110001</p>
              <p>Mobile: +91 9876543210</p>
            </div>

            <div className="address-card">
              <div className="address-header">
                <h4>Parent's Home</h4>
                <button className="edit-btn px-2 rounded">Edit</button>
              </div>
              <p>Priya Sharma</p>
              <p>45, Green Park Extension</p>
              <p>Delhi, Delhi - 110016</p>
              <p>Mobile: +91 9876543210</p>
            </div>

            <button className="add-address-btn">+ Add New Address</button>
          </div>
        );

      case 'profile':
        return (
          <div className="profile-info">
            <h2 className="section-title">My Profile</h2>
            <div className="profile-header">
              <div className="profile-image-wrapper">
                <img
                  src="/assets/products/prod04.jpg"
                  alt="Profile"
                  className="profile-image"
                />
                <button className="upload-btn">Upload</button>
              </div>
              <div className="profile-details">
                <h3>Priya Sharma</h3>
                <p>Email: priya.sharma@example.com</p>
                <p>Phone: +91 9876543210</p>
                <p>Gender: Female</p>
                <p>Date of Birth: 15 Mar 1992</p>
                <p>Preferred Style: Traditional Ethnic Wear</p>
                <button className="edit-profile-btn">Edit Profile</button>
              </div>
            </div>
            
          </div>
        );

      case 'wishlist':
        return (
          <div className="wishlist-section">
            <h2 className="section-title">My Wishlist</h2>
            <div className="wishlist-grid">
              <div className="wishlist-item">
                <img src="/assets/products/prod03.jpg" alt="Kanjivaram Saree" />
                <h4>Kanjivaram Silk Saree</h4>
                <p>₹18,999</p>
                <button>Move to Cart</button>
              </div>
              <div className="wishlist-item">
                <img src="/assets/products/cat02.jpg" alt="Kurta" />
                <h4>Handblock Print Kurta</h4>
                <p>₹4,999</p>
                <button>Move to Cart</button>
              </div>
            </div>
          </div>
        );

      case 'logout':
        alert('Logging out...');
        return null;
      default:
        return null;
    }
  };

  return (
    <div className="profile-layout">
      <aside className="custom-profile-sidebar">
        <h3>My Account</h3>
        <ul>
          <li onClick={() => setActiveSection('profile')} className={activeSection === 'profile' ? 'active' : ''}>Profile Info</li>
          <li onClick={() => setActiveSection('orders')} className={activeSection === 'orders' ? 'active' : ''}>My Orders</li>
          <li onClick={() => setActiveSection('address')} className={activeSection === 'address' ? 'active' : ''}>Saved Addresses</li>
          <li onClick={() => setActiveSection('wishlist')} className={activeSection === 'wishlist' ? 'active' : ''}>My Wishlist</li>
          <li onClick={() => setActiveSection('logout')} className={activeSection === 'logout' ? 'active' : ''}>Logout</li>
        </ul>
      </aside>
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
};

export default ProfilePage;