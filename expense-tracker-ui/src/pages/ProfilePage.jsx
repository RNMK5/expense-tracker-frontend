import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { user, logout, updateProfile } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [message, setMessage] = useState("");

  const joinedDate = user?._id
    ? new Date(parseInt(user._id.substring(0, 8), 16) * 1000)
    : new Date();

  const initials = useMemo(() => {
    const sourceName = isEditing ? name : user?.name;

    return sourceName
      ? sourceName
          .split(" ")
          .map((part) => part[0])
          .join("")
          .toUpperCase()
          .slice(0, 2)
      : "U";
  }, [name, user, isEditing]);

  const handleEditClick = () => {
    setMessage("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setMessage("");
    setIsEditing(false);
  };

  const handleSave = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setMessage("Name cannot be empty.");
      return;
    }

    updateProfile({ name: trimmedName });
    setMessage("Profile updated successfully.");
    setIsEditing(false);
  };

  return (
    <section className="profile-page">
      <div className="profile-hero panel">
        <div className="profile-identity">
            <div className="profile-avatar">{initials}</div>

            <div className="profile-head-text">
                <p className="eyebrow">Account overview</p>
                <h1>{user?.name || "User"}</h1>
                <p className="profile-email">{user?.email || "No email available"}</p>
                <p className="profile-joined">
                Joined on {joinedDate.toLocaleDateString("en-IN")}
                </p>
            </div>
            </div>

        <div className="profile-actions">
          {!isEditing ? (
            <button className="secondary-btn" type="button" onClick={handleEditClick}>
              Edit Profile
            </button>
          ) : (
            <>
              <button className="primary-btn" type="button" onClick={handleSave}>
                Save Changes
              </button>
              <button className="secondary-btn" type="button" onClick={handleCancel}>
                Cancel
              </button>
            </>
          )}

          <button className="logout-btn" type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      <div className="profile-grid single-profile-grid">
        <div className="panel">
          <p className="eyebrow">Personal details</p>
          <h3>User information</h3>

          {message && (
            <p
              className={
                message === "Profile updated successfully."
                  ? "success-text profile-message"
                  : "error-text profile-message"
              }
            >
              {message}
            </p>
          )}

          <div className="profile-form-wrap">
            <div className="profile-field">
              <label>Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                />
              ) : (
                <div className="profile-readonly-value">{user?.name || "-"}</div>
              )}
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              <div className="profile-readonly-value">{user?.email || "-"}</div>
            </div>

            <div className="profile-field">
              <label>Member Since</label>
              <div className="profile-readonly-value">
                {joinedDate.toLocaleDateString("en-IN")}
              </div>
            </div>

            <div className="profile-field">
              <label>Account Type</label>
              <div className="profile-readonly-value">Personal User</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;