import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, PhoneCall, ShieldAlert, ShieldCheck, LogOut, Award, Settings as SettingsIcon, Smile, X } from 'lucide-react';

const FACE_EMOJIS = [
  '😊', '😄', '😁', '😎', '🥳',
  '😇', '🤩', '🥰', '😌', '🤗',
  '🙂', '😉', '🤓', '🧐', '🫡',
  '👩', '👩‍💼', '👩‍💻', '🧕', '👸'
];

/**
 * Profile Page Component
 * Displays user profile details & list of saved Emergency Contacts.
 * 
 * @param {Object} props
 * @param {Object} props.user - User information object
 * @param {Function} props.onUpdateUser - Callback to persist profile updates
 * @param {Function} props.onLogout - Callback to handle logout
 */
function Profile({ user, onUpdateUser, onLogout }) {
  const navigate = useNavigate();
  const [selectedEmoji, setSelectedEmoji] = useState(user?.avatarEmoji || '');
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);

  useEffect(() => {
    setSelectedEmoji(user?.avatarEmoji || '');
  }, [user?.avatarEmoji]);

  const handleSelectEmoji = (emoji) => {
    setSelectedEmoji(emoji);
    setIsEmojiPickerOpen(false);
    if (onUpdateUser && user) {
      onUpdateUser({ ...user, avatarEmoji: emoji });
    }
  };

  const handleRemoveEmoji = () => {
    setSelectedEmoji('');
    setIsEmojiPickerOpen(false);
    if (onUpdateUser && user) {
      onUpdateUser({ ...user, avatarEmoji: '' });
    }
  };

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/login');
  };

  const displayName = user?.name || 'WatchOver Member';
  const displayEmail = user?.email || 'user@watchover.org';
  const displayPhone = user?.phone || '+91 98765 43210';
  const displayAltPhone = user?.altPhone || '+91 98765 01234';

  const emergencyContacts = user?.emergencyContacts || [
    { id: 1, name: 'Primary Guardian', phone: '+91 91234 56789' },
    { id: 2, name: 'Secondary Contact', phone: '+91 98765 00000' }
  ];

  return (
    <div className="profile-page page-section">
      <div className="container">
        <div className="profile-card">
          <div className="profile-header text-center">
            <div className="profile-avatar">
              {selectedEmoji ? (
                <span className="profile-avatar-emoji" role="img" aria-label="Profile face emoji">
                  {selectedEmoji}
                </span>
              ) : (
                <User size={40} />
              )}
            </div>

            <div className="profile-emoji-controls">
              <button
                type="button"
                className="profile-emoji-toggle-btn"
                onClick={() => setIsEmojiPickerOpen((prev) => !prev)}
              >
                <Smile size={15} />
                <span>{selectedEmoji ? 'Change Face Emoji' : 'Add Face Emoji'}</span>
              </button>

              {selectedEmoji && (
                <button
                  type="button"
                  className="profile-emoji-reset-btn"
                  onClick={handleRemoveEmoji}
                  title="Remove face emoji"
                >
                  <X size={14} />
                  <span>Remove</span>
                </button>
              )}
            </div>

            {isEmojiPickerOpen && (
              <div className="profile-emoji-picker" role="region" aria-label="Face emoji selector">
                <p className="profile-emoji-picker-label">Choose a face emoji for your profile</p>
                <div className="profile-emoji-grid">
                  {FACE_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      className={`profile-emoji-option ${selectedEmoji === emoji ? 'active' : ''}`}
                      onClick={() => handleSelectEmoji(emoji)}
                      aria-label={`Select ${emoji}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <h2 className="profile-name">{displayName}</h2>
            <p className="profile-status">
              <ShieldCheck size={16} /> Active Safety Advocate
            </p>
          </div>

          <div className="profile-details">
            <div className="profile-detail-item">
              <div className="detail-icon">
                <User size={18} />
              </div>
              <div>
                <span className="detail-label">Full Name</span>
                <p className="detail-value">{displayName}</p>
              </div>
            </div>

            <div className="profile-detail-item">
              <div className="detail-icon">
                <Mail size={18} />
              </div>
              <div>
                <span className="detail-label">Email Address</span>
                <p className="detail-value">{displayEmail}</p>
              </div>
            </div>

            <div className="profile-detail-item">
              <div className="detail-icon">
                <Phone size={18} />
              </div>
              <div>
                <span className="detail-label">Primary Phone Number</span>
                <p className="detail-value">{displayPhone}</p>
              </div>
            </div>

            <div className="profile-detail-item">
              <div className="detail-icon">
                <PhoneCall size={18} style={{ color: 'var(--primary)' }} />
              </div>
              <div>
                <span className="detail-label">Alternative Phone Number</span>
                <p className="detail-value">{displayAltPhone}</p>
              </div>
            </div>

            <div className="profile-detail-item">
              <div className="detail-icon">
                <Award size={18} />
              </div>
              <div>
                <span className="detail-label">Member Status</span>
                <p className="detail-value">WatchOver CE1 Verified Member</p>
              </div>
            </div>
          </div>

          {/* Emergency Contacts Section */}
          <div className="profile-emergency-section">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <ShieldAlert size={20} style={{ color: 'var(--primary)' }} />
              <h3 style={{ fontSize: '1.15rem', margin: 0 }}>Emergency Contacts ({emergencyContacts.length})</h3>
            </div>

            {emergencyContacts.length > 0 ? (
              <div className="profile-emergency-grid">
                {emergencyContacts.map((contact) => (
                  <div key={contact.id} className="profile-emergency-card">
                    <span className="contact-name">{contact.name}</span>
                    <span className="contact-phone">{contact.phone}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>No emergency contacts saved yet.</p>
            )}
          </div>

          <div className="profile-actions-grid" style={{ marginTop: '24px' }}>
            <Link to="/settings" className="btn-secondary-outline profile-action-btn">
              <SettingsIcon size={18} /> Edit Profile & Settings
            </Link>

            <button onClick={handleLogoutClick} className="btn-primary logout-btn">
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
