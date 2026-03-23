// const FooterComponent = () => {


//     return (
//         <footer>
//             <span className="my-footer">
//                 Phegon Hotel | All Right Reserved &copy; {new Date().getFullYear()}
//             </span>
//         </footer>
//     );
// };

// export default FooterComponent;

const FooterComponent = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Hotel Info */}
                <div className="footer-section">
                    <h3>Phegon Hotel</h3>
                    <p>Luxury stay with comfort and elegance.</p>
                </div>

                {/* Contact */}
                <div className="footer-section">
                    <h4>Contact Us</h4>
                    <p>📍 Sangli, Maharashtra</p>
                    <p>📞 +91 9876543210</p>
                    <p>✉️ support@phegonhotel.com</p>
                </div>

                {/* Quick Links */}
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <p>Home</p>
                    <p>Rooms</p>
                    <p>Bookings</p>
                    <p>Contact</p>
                </div>

                {/* Social Media */}
                <div className="footer-section">
                    <h4>Follow Us</h4>
                    <p>Facebook</p>
                    <p>Instagram</p>
                    <p>Twitter</p>
                </div>
            </div>

            {/* Bottom */}
            <div className="footer-bottom">
                © {new Date().getFullYear()} Phegon Hotel | All Rights Reserved
            </div>
        </footer>
    );
};

export default FooterComponent;