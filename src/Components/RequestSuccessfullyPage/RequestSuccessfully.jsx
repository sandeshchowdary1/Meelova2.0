import '../../Styles/RequestSuccessfullyPage/RequestSuccessfully.css';
import CheckSuccessfully from '../../Images/RequestSuccessfullyPage/CheckSuccessfully.webp';
import { Link } from 'react-router-dom';

function RequestSuccessfully() {
  return (
    <div className="requestsuccess-container">
      <img src={CheckSuccessfully} alt="Success" className="requestsuccess-image" />
      <h1 className="requestsuccess-heading">Request Sent Successfully</h1>
      <p className="requestsuccess-text">
        Your request has been submitted to the vendor. <br />
        You can now track its progress or continue booking.
      </p>
      <div className="requestsuccess-buttons">
        <button className="requestsuccess-booking-btn">
            <Link to="/" className="requestsuccess-booking-link">
            Continue Booking </Link>
            </button>
        <button className="requestsuccess-download-btn">Download PDF</button>
      </div>
    </div>
  );
}

export default RequestSuccessfully;
