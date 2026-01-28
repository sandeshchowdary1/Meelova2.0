import Profile from '../../Images/UProfilePage/Profile.webp';
import inputicon from '../../Images/UProfilePage/inputicon.webp';
import '../../Styles/UProfilePage/LPProfile.css';

function LPProfile() {
  return (
    <>
      <div className='U-Profile'>
        <img src={Profile} alt="U-profile" className='U-profileimg' />

        <div className='U-ProfileNames'>
          {/* Username */}
          <div className='U-P-fields'>
            <label className='U-P-namesheadings'>Username</label>
            <div className='U-P-input-wrapper'>
              <input className='U-P-inputblanks' type='text'  />
              <img src={inputicon} alt='edit' className='U-P-input-icon' />
            </div>
          </div>

          {/* Email */}
          <div className='U-P-fields'>
            <label className='U-P-namesheadings'>Email</label>
            <div className='U-P-input-wrapper'>
              <input className='U-P-inputblanks' type='email'  />
              <img src={inputicon} alt='edit' className='U-P-input-icon' />
            </div>
          </div>

          {/* Phone */}
          <div className='U-P-fields'>
            <label className='U-P-namesheadings'>Phone no</label>
            <div className='U-P-input-wrapper'>
              <input className='U-P-inputblanks' type='number'  />
              <img src={inputicon} alt='edit' className='U-P-input-icon' />
            </div>
          </div>
        </div>

        <button className='U-P-changePasswordbutton'>Change Password</button>
        <button className='U-P-logoutbutton'>Logout</button>
      </div>
    </>
  );
}

export default LPProfile;